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
  useMap,
} from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useId, useState } from "react";
import { getPharmacies } from "@/lib/api";
import { Pharmacie } from "@/types/pharmacie";
import { Itineraire } from "@/types/itineraire";
import { LocateButton } from "./LocateButton";

const iconUrl = typeof icon === "string" ? icon : icon.src;
const iconRetinaUrl = typeof icon2x === "string" ? icon2x : icon2x.src;
const shadowUrl = typeof iconShadow === "string" ? iconShadow : iconShadow.src;
const userIcon = L.icon({
  iconUrl: "/person-ellipse.svg",
  iconSize: [40, 40],
  iconAnchor: [20, 20], // le centre de l'icône = la position réelle
  popupAnchor: [0, -20], // la bulle « Vous êtes ici » s'ouvre au-dessus
});
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl,
  iconRetinaUrl,
  shadowUrl,
});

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

  const handleLocate = () => {
    if (userPosition) {
      map.flyTo(userPosition, 17);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        map.flyTo([latitude, longitude], 17);
      },
      (error) => {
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

  return <LocateButton onLocate={handleLocate} />;
};

const FlyToTarget = ({ target }: { target: MapTarget | null }) => {
  const map = useMap();

  useEffect(() => {
    if (target) {
      map.flyTo(target.position, target.zoom);
    }
  }, [map, target]);

  return null;
};

const RouteLayer = ({ route }: { route: Itineraire | null }) => {
  const map = useMap();

  useEffect(() => {
    if (route && route.coordinates.length > 1) {
      map.fitBounds(route.coordinates, {
        paddingTopLeft: [40, 140],
        paddingBottomRight: [40, 200],
      });
    }
  }, [map, route]);

  if (!route) return null;
  return (
    <Polyline
      positions={route.coordinates}
      pathOptions={{
        color: "#00b894",
        weight: 5,
        opacity: 0.9,
        lineCap: "round",
        lineJoin: "bevel",
        dashArray: "foot-walkin" === "foot-walking" ? "1 10" : undefined,
      }}
    />
  );
};

type MapViewProps = {
  onSelectPharmacie: (pharmacie: Pharmacie) => void;
  mapTarget: MapTarget | null;
  userPosition: [number, number] | null;
  route: Itineraire | null;
};

export const MapView = ({
  onSelectPharmacie,
  mapTarget,
  userPosition,
  route,
}: MapViewProps) => {
  const mapId = useId();
  const [pharmacies, setPharmacies] = useState<Pharmacie[]>([]);

  useEffect(() => {
    const fetchPharmacies = async () => {
      const data = await getPharmacies();
      setPharmacies(data);
    };

    fetchPharmacies();
  }, []);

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
          <Marker position={userPosition}>
            <Popup>Vous êtes ici</Popup>
          </Marker>
        )}
        {pharmacies.map((pharmacie) => (
          <Marker
            key={pharmacie.id}
            position={[Number(pharmacie.latitude), Number(pharmacie.longitude)]}
            eventHandlers={{
              click: () => {
                onSelectPharmacie(pharmacie);
              },
            }}
          />
        ))}
        <InvalidateMapSize />
        <FlyToTarget target={mapTarget} />
        <RouteLayer route={route} />
        <LocateControl userPosition={userPosition} />
      </MapContainer>
    </div>
  );
};
