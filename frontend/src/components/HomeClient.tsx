"use client";
import { Header } from "@/components/Header";
import { WelcomeCard } from "@/components/WelcomeCard";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import { Ville } from "@/types/ville";
import {
  getPharmaciesDeGarde,
  getVilles,
  getPharmacieByName,
  getItineraire,
} from "@/lib/api";
import { CityGrid } from "@/components/CityGrid";
import { PharmacieCard } from "@/components/PharmacieCard";
import { Pharmacie } from "@/types/pharmacie";
import { MapTarget } from "@/components/MapView";
import { useUserPosition } from "@/hooks/useUserPosition";
import { Itineraire, Profile } from "@/types/itineraire";
import { RouteInfo, RouteStatus } from "@/components/RouteInfo";
import { markWelcomeSeen } from "@/lib/welcome";

export type View = "welcome" | "map" | "grid";

const MapView = dynamic(
  () => import("@/components/MapView").then((mod) => mod.MapView),
  {
    ssr: false,
  },
);

export function HomeClient({ initialView }: { initialView: View }) {
  const [currentView, setCurrentView] = useState<View>(initialView);
  const onCityClick = () => {
    if (currentView != "grid") {
      setCurrentView("grid");
    } else {
      setCurrentView("map");
    }
  };
  const onViewPharmacies = () => {
    markWelcomeSeen();
    setCurrentView("map");
  };
  const [villes, setVilles] = useState<Ville[]>([]);
  const userPosition = useUserPosition();
  const [route, setRoute] = useState<Itineraire | null>(null);
  const [routeDestination, setRouteDestination] = useState<Pharmacie | null>(
    null,
  );
  const [routeProfile, setRouteProfile] = useState<Profile>("driving-car");
  const [routeStatus, setRouteStatus] = useState<RouteStatus>("idle");
  const routeRequestId = useRef(0);
  useEffect(() => {
    const fetchVilles = async () => {
      const data = await getVilles();
      setVilles(data);
    };
    fetchVilles();
  }, []);
  const [selectedPharmacie, setSelectedPharmacie] = useState<Pharmacie | null>(
    null,
  );
  const [gardeIds, setGardeIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchGardes = async () => {
      try {
        const data = await getPharmaciesDeGarde();
        setGardeIds(new Set(data.map((p) => p.id)));
      } catch (err) {
        console.error(err);
      }
    };
    fetchGardes();
  }, []);

  const [searchResults, setSearchResults] = useState<Pharmacie[] | null>(null);
  const [searchError, setSearchError] = useState(false);

  const handleSearch = async (nom: string) => {
    try {
      setSearchError(false);
      const data = await getPharmacieByName(nom);
      setSearchResults(data);
      console.log(data); // pour vérifier, à retirer ensuite
    } catch (err) {
      console.error(err);
      setSearchError(true);
    }
  };
  const [mapTarget, setMapTarget] = useState<MapTarget | null>(null);

  const handleSelectSearchResult = (pharmacie: Pharmacie) => {
    // setSelectedPharmacie(pharmacie);
    setMapTarget({
      position: [Number(pharmacie.latitude), Number(pharmacie.longitude)],
      zoom: 17,
    });
    setCurrentView("map");
  };
  const handleSelectCity = (ville: Ville) => {
    setMapTarget({
      position: [Number(ville.latitude), Number(ville.longitude)],
      zoom: 14,
    });
    setCurrentView("map");
  };
  const loadRoute = async (destination: Pharmacie, profile: Profile) => {
    if (!userPosition) {
      setRoute(null);
      setRouteStatus("no-position");
      return;
    }
    const id = ++routeRequestId.current;
    setRouteStatus("loading");
    try {
      const data = await getItineraire(
        userPosition,
        [Number(destination.latitude), Number(destination.longitude)],
        profile,
      );
      if (id !== routeRequestId.current) return; // réponse périmée, on l'ignore
      setRoute(data);
      setRouteStatus("idle");
    } catch (err) {
      if (id !== routeRequestId.current) return;
      console.error(err);
      setRoute(null);
      setRouteStatus("error");
    }
  };

  const handleShowRoute = (pharmacie: Pharmacie) => {
    setSelectedPharmacie(null);
    setRouteDestination(pharmacie);
    loadRoute(pharmacie, routeProfile);
  };

  const handleChangeProfile = (profile: Profile) => {
    setRouteProfile(profile);
    if (routeDestination) loadRoute(routeDestination, profile);
  };

  const handleCloseRoute = () => {
    routeRequestId.current++;
    setRouteDestination(null);
    setRoute(null);
    setRouteStatus("idle");
  };
  // Ne touche à rien si on n'est pas sur la grille
  const closeGrid = () => setCurrentView((v) => (v === "grid" ? "map" : v));

  return (
    <main className="relative h-dvh w-full overflow-hidden">
      {/* Header, MapView, WelcomeCard viendront ici */}
      <MapView
        onSelectPharmacie={setSelectedPharmacie}
        mapTarget={mapTarget}
        userPosition={userPosition}
        route={route}
        routeProfile={routeProfile}
        gardeIds={gardeIds}
        destinationId={routeDestination?.id ?? null}
      />
      <div
        className={`relative ${currentView !== "welcome" && !selectedPharmacie ? "z-30" : ""}`}
      >
        <Header
          currentView={currentView}
          onCityClick={onCityClick}
          onSearch={handleSearch}
          searchResults={searchResults}
          searchError={searchError}
          onSelectResult={handleSelectSearchResult}
          onClearSearch={() => {
            setSearchResults(null);
            setSearchError(false);
          }}
          onSearchStart={closeGrid}
        />
      </div>

      {/* Accueil : le voile sombre arrive et repart en fondu ; la carte gère sa propre animation */}
      <AnimatePresence>
        {currentView === "welcome" && (
          <motion.div
            key="welcome-backdrop"
            className="absolute inset-0 z-10 bg-black/25 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.4 } }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
          />
        )}
        {currentView === "welcome" && (
          <motion.div
            key="welcome-card"
            className="absolute inset-0 z-20 flex  items-center justify-center"
          >
            <WelcomeCard onViewPharmacies={onViewPharmacies} />
          </motion.div>
        )}
      </AnimatePresence>
      {/* Grille des villes : le flou arrive et repart en fondu ; la grille gère sa propre animation */}
      <AnimatePresence>
        {currentView === "grid" && (
          <motion.div
            key="grid-backdrop"
            className="absolute inset-0 z-10  backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.3 } }}
            exit={{ opacity: 0, transition: { duration: 0.25 } }}
          />
        )}
        {currentView === "grid" && (
          <CityGrid
            onClose={closeGrid}
            key="city-grid"
            villes={villes}
            onSelectCity={handleSelectCity}
          />
        )}
      </AnimatePresence>
      {/* Fiche et itinéraire : AnimatePresence les garde le temps de leur animation de sortie */}
      <AnimatePresence>
        {selectedPharmacie && (
          <PharmacieCard
            key={selectedPharmacie.id}
            pharmacie={selectedPharmacie}
            isDeGarde={gardeIds.has(selectedPharmacie.id)}
            onClose={() => {
              setSelectedPharmacie(null);
            }}
            onShowRoute={() => handleShowRoute(selectedPharmacie)}
          />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {routeDestination && (
          <RouteInfo
            key="route-info"
            destinationName={routeDestination.nom}
            route={route}
            status={routeStatus}
            profile={routeProfile}
            onChangeProfile={handleChangeProfile}
            onClose={handleCloseRoute}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
