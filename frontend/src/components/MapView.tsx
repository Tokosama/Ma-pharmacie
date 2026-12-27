"use client";
import L from "leaflet";
import icon from "leaflet/dist/images/marker-icon.png";
import icon2x from "leaflet/dist/images/marker-icon-2x.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useId, useRef, useState } from "react";
import { getPharmacies } from "@/lib/api";
import { Pharmacie } from "@/types/pharmacie";
import { Itineraire, Profile } from "@/types/itineraire";
import { LocateButton } from "./LocateButton";
import { getStatutOuverture } from "@/lib/horaires";
import { useNow } from "@/hooks/useNow";

type MarkerType = "normal" | "duty" | "closed";

const iconUrl = typeof icon === "string" ? icon : icon.src;
const iconRetinaUrl = typeof icon2x === "string" ? icon2x : icon2x.src;
const shadowUrl = typeof iconShadow === "string" ? iconShadow : iconShadow.src;
// Position de l'utilisateur : point bleu, avec un halo qui pulse (CSS .user-location dans globals.css)
const userIcon = L.divIcon({
  html: '<img src="/icons/position-utilisateur.svg" width="48" height="48" alt="" />',
  className: "user-location", // remplace le carré blanc par défaut de Leaflet
  iconSize: [48, 48],
  iconAnchor: [24, 24], // le centre de l'icône = la position réelle
  popupAnchor: [0, -24], // la bulle « Vous êtes ici » s'ouvre au-dessus
});
// Icônes des pharmacies : boutique avec enseigne, dessinée en 52×60 et affichée en 40×46.
// La pointe sous la boutique (x 20, y 42 à cette taille) tombe exactement sur l'adresse.
// L'image est dans un conteneur : Leaflet déplace le conteneur, la CSS (.pharmacy-pin) réduit
// l'image autour de sa pointe avec un « transform: scale », fluide et sans recalcul de mise en page.
const createPharmacyIcon = (src: string, type: MarkerType, isPinned = false) =>
  L.divIcon({
    html: `<img class="pharmacy-pin" src="${src}" width="40" height="46" alt="" draggable="false" />`,
    iconSize: [40, 46],
    iconAnchor: [20, 46],
    popupAnchor: [0, -40],
    className: `pharmacy-marker pharmacy-marker--${type}${
      isPinned ? " pharmacy-marker--pinned" : ""
    }`,
  });
// Zoom minimal auquel chaque type reste visible
const MIN_VISIBLE_ZOOM = { closed: 14, normal: 13, duty: 11 };
const MIN_SCALE = 0.3; // 12 px de large : presque un point
const MAX_SCALE = 0.75; // 30 px de large

// 0,3 au zoom 11 et moins, puis +0,075 par niveau jusqu'à 0,75 au zoom 17
const getMarkerScale = (zoom: number) =>
  Math.min(MAX_SCALE, Math.max(MIN_SCALE, MIN_SCALE + (zoom - 11) * 0.075));
// Met à jour la variable CSS --pharmacy-marker-scale (lue par globals.css) :
// - « zoomanim » : dès le début d'un zoom animé, avec le zoom visé, pour que les icônes
//   changent de taille en même temps que la carte (et pas après) ;
// - « zoom » : à chaque étape d'un vol (flyTo) ou d'un pincement, avec le zoom du moment.
const MarkerScaleByZoom = () => {
  const map = useMap();

  useEffect(() => {
    const container = map.getContainer();
    const setScale = (zoom: number) => {
      container.style.setProperty(
        "--pharmacy-marker-scale",
        getMarkerScale(zoom).toFixed(3),
      );
      Object.entries(MIN_VISIBLE_ZOOM).forEach(([type, minZoom]) => {
        container.classList.toggle(`hide-${type}`, zoom < minZoom);
      });
      
    };
    const onZoomAnim = (e: L.ZoomAnimEvent) => setScale(e.zoom);
    const onZoom = () => setScale(map.getZoom());
    onZoom();
    map.on("zoomanim", onZoomAnim);
    map.on("zoom zoomend", onZoom);
    return () => {
      map.off("zoomanim", onZoomAnim);
      map.off("zoom zoomend", onZoom);
    };
  }, [map]);

  return null;
};
const createIconSet = (isPinned: boolean) => ({
  normal: createPharmacyIcon("/icons/pharmacie.svg", "normal", isPinned),
  duty: createPharmacyIcon("/icons/pharmacie-de-garde.svg", "duty", isPinned),
  closed: createPharmacyIcon("/icons/pharmacie-fermee.svg", "closed", isPinned),
});
const pharmacyIcons = createIconSet(false);
const pinnedIcons = createIconSet(true);

const getPharmacyIcon = (
  pharmacie: Pharmacie,
  isOnDuty: boolean,
  now: Date,
  isPinned: boolean,
) => {
  const icons = isPinned ? pinnedIcons : pharmacyIcons;
  if (isOnDuty) return icons.duty;
  return getStatutOuverture(pharmacie.horaires, false, now).ouverte
    ? icons.normal
    : icons.closed;
};
// De garde en priorité ; « fermée » seulement si les horaires disent clairement fermée
// (horaires absents = icône normale). Règle à ajuster quand l'ouverture/fermeture sera définie.


delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
});

// Déplacements de la carte : un peu plus lents et plus doux que ceux de Leaflet par défaut
const FLY_OPTIONS = { duration: 1.1, easeLinearity: 0.2 };
const getUserZoom = () => (window.innerWidth < 768 ? 15 : 16);
// Petit rebond du marqueur cliqué (classe CSS .marker-bounce, retirée à la fin de l'animation)
const bounceMarker = (marker: L.Marker) => {
  const el = marker.getElement();
  if (!el) return;
  el.classList.remove("marker-bounce");
  void el.offsetWidth; // relance l'animation si on reclique pendant le rebond
  el.classList.add("marker-bounce");
  el.addEventListener(
    "animationend",
    () => el.classList.remove("marker-bounce"),
    {
      once: true,
    },
  );
};

export type MapTarget = {
  position: [number, number];
  zoom: number;
};

const InvalidateMapSize = () => {
  const map = useMap();

  useEffect(() => {
    setTimeout(() => {
      map.invalidateSize();
    }, 100);
  }, [map]);

  return null;
};

const LocateControl = ({
  userPosition,
}: {
  userPosition: [number, number] | null;
}) => {
  const map = useMap();
  // Vrai pendant la recherche de position puis le vol de la carte : la cible du bouton tourne
  const [isLocating, setIsLocating] = useState(false);

  const flyToUser = (position: [number, number]) => {
    map.once("moveend", () => setIsLocating(false));
    map.flyTo(position, getUserZoom(), FLY_OPTIONS);
  };

  const handleLocate = () => {
    setIsLocating(true);
    if (userPosition) {
      flyToUser(userPosition);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        flyToUser([latitude, longitude]);
      },
      (error) => {
        setIsLocating(false);
        if (error.code === error.PERMISSION_DENIED) {
          alert(
            "Vous avez bloqué la localisation. Autorisez-la dans les paramètres de votre navigateur pour utiliser cette fonctionnalité.",
          );
        } else {
          console.error("Erreur de géolocalisation :", error.message);
        }
      },
    );
  };

  return (
    <LocateButton
      onLocate={handleLocate}
      isLocating={isLocating}
    />
  );
};

const CenterOnUser = ({
  userPosition,
}: {
  userPosition: [number, number] | null;
}) => {
  const map = useMap();
  // Vrai dès que la carte a été centrée, ou dès que l'utilisateur l'a déplacée lui-même
  const done = useRef(false);

  useEffect(() => {
    const stop = () => {
      done.current = true;
    };
    map.once("dragstart", stop);
    map.once("zoomstart", stop);
    return () => {
      map.off("dragstart", stop);
      map.off("zoomstart", stop);
    };
  }, [map]);

  useEffect(() => {
    if (userPosition && !done.current) {
      done.current = true;
      map.flyTo(userPosition, getUserZoom(), FLY_OPTIONS);
    }
  }, [map, userPosition]);

  return null;
};

const FlyToTarget = ({ target }: { target: MapTarget | null }) => {
  const map = useMap();

  useEffect(() => {
    if (target) {
      map.flyTo(target.position, target.zoom, FLY_OPTIONS);
    }
  }, [map, target]);

  return null;
};

const RouteLayer = ({
  route,
  profile,
}: {
  route: Itineraire | null;
  profile: Profile;
}) => {
  const map = useMap();

  useEffect(() => {
    if (route && route.coordinates.length > 1) {
      // Vol doux pour cadrer tout l'itinéraire (au lieu d'un saut)
      map.flyToBounds(route.coordinates, {
        paddingTopLeft: [40, 140],
        paddingBottomRight: [40, 200],
        ...FLY_OPTIONS,
      });
    }
  }, [map, route]);

  if (!route) return null;
  return (
    <Polyline
      // Nouvelle route = nouveau tracé : l'animation de dessin rejoue
      key={`${route.distance}-${route.duration}`}
      positions={route.coordinates}
      eventHandlers={{
        // pathLength=1 permet à la CSS .route-line de « dessiner » le trait du début à la fin
        // (retiré une fois le dessin fini, pour ne pas fausser d'éventuels pointillés)
        add: (e) => {
          const el = (e.target as L.Path).getElement();
          if (!el) return;
          el.setAttribute("pathLength", "1");
          el.addEventListener(
            "animationend",
            () => el.removeAttribute("pathLength"),
            {
              once: true,
            },
          );
        },
      }}
      pathOptions={{
        className: "route-line",
        color: "#00b894",
        weight: 5,
        opacity: 0.9,
        lineCap: "round",
        lineJoin: "bevel",
        // À pied : trajet en pointillés
        dashArray: profile === "foot-walking" ? "1 10" : undefined,
      }}
    />
  );
};

type MapViewProps = {
  onSelectPharmacie: (pharmacie: Pharmacie) => void;
  mapTarget: MapTarget | null;
  userPosition: [number, number] | null;
  route: Itineraire | null;
  routeProfile: Profile;
  gardeIds: Set<string>;
  destinationId: string | null;
};

const CENTER_RADIUS_PX = 150;
const MIN_LABEL_ZOOM = 14;
const CenterTracker = ({
  pharmacies,
  onChange,
}: {
  pharmacies: Pharmacie[];
  onChange: (id: string | null) => void;
}) => {
  const map = useMap();

  useEffect(() => {
    const update = () => {
      const center = map.getSize().divideBy(2);
      let closestId: string | null = null;
      let minDistance = CENTER_RADIUS_PX;

      if (map.getZoom() >= MIN_LABEL_ZOOM) {
        for (const pharmacy of pharmacies) {
          const point = map.latLngToContainerPoint([
            Number(pharmacy.latitude),
            Number(pharmacy.longitude),
          ]);
          const distance = center.distanceTo(point);
          if (distance < minDistance) {
            closestId = pharmacy.id;
            minDistance = distance;
          }
        }
      }
      onChange(closestId);
    };

    update();
    map.on("moveend", update);
    return () => {
      map.off("moveend", update);
    };
  }, [map, pharmacies, onChange]);

  return null;
};

export const MapView = ({
  onSelectPharmacie,
  mapTarget,
  userPosition,
  route,
  routeProfile,
  gardeIds,
  destinationId,
}: MapViewProps) => {
  const mapId = useId();
  const [pharmacies, setPharmacies] = useState<Pharmacie[]>([]);
  const now = useNow();
  const [centeredId, setCenteredId] = useState<string | null>(null);
  // près des constantes, dans MapView
  const canHover = window.matchMedia("(hover: hover)").matches;
  useEffect(() => {
    const fetchPharmacies = async () => {
      const data = await getPharmacies();
      setPharmacies(data);
    };

    fetchPharmacies();
  }, []);
  console.count("MapView render");

  return (
    <div className="absolute inset-0 z-0 isolate">
      <MapContainer
        key={mapId}
        center={[6.37035, 2.3912]} // coordonnées de Cotonou
        zoom={15}
        zoomControl={false}
        className="h-full w-full"
      >
        <TileLayer
          url={`https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}.png?key=${process.env.NEXT_PUBLIC_CARTO_API_KEY}`}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {userPosition && (
          <Marker
            position={userPosition}
            icon={userIcon}
          >
            <Popup>Vous êtes ici</Popup>
          </Marker>
        )}
        {pharmacies.map((pharmacie) => (
          <Marker
            key={pharmacie.id}
            position={[Number(pharmacie.latitude), Number(pharmacie.longitude)]}
            icon={getPharmacyIcon(
              pharmacie,
              gardeIds.has(pharmacie.id),
              now,
              pharmacie.id === destinationId,
            )}
            eventHandlers={{
              click: (e) => {
                bounceMarker(e.target as L.Marker);
                onSelectPharmacie(pharmacie);
              },
            }}
          >
            {(canHover || pharmacie.id === centeredId) && (
              <Tooltip
                permanent={!canHover}
                direction="top"
                offset={[0, -30]}
                className="pharmacy-tooltip"
              >
                {pharmacie.nom}
              </Tooltip>
            )}
          </Marker>
        ))}
        <InvalidateMapSize />
        <MarkerScaleByZoom />
        <CenterOnUser userPosition={userPosition} />
        {!canHover && (
          <CenterTracker
            pharmacies={pharmacies}
            onChange={setCenteredId}
          />
        )}{" "}
        <FlyToTarget target={mapTarget} />
        <RouteLayer
          route={route}
          profile={routeProfile}
        />
        <LocateControl userPosition={userPosition} />
      </MapContainer>
    </div>
  );
};
