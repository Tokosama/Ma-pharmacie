"use client";

import { Header } from "@/components/Header";
import { WelcomeCard } from "@/components/WelcomeCard";
import { useEffect, useState } from "react";

import dynamic from "next/dynamic";
import { LocateButton } from "@/components/LocateButton";
import { Ville } from "@/types/ville";
import { getPharmaciesDeGarde, getVilles, getPharmacieByName } from "@/lib/api";
import { CityGrid } from "@/components/CityGrid";
import { PharmacieCard } from "@/components/PharmacieCard";
import { Pharmacie } from "@/types/pharmacie";
import { MapTarget } from "@/components/MapView";

const MapView = dynamic(
  () => import("@/components/MapView").then((mod) => mod.MapView),
  {
    ssr: false,
  },
);

type View = "welcome" | "map" | "grid";

export default function Home() {
  const [currentView, setCurrentView] = useState<View>("welcome");
  const onCityClick = () => {
    if (currentView != "grid") {
      setCurrentView("grid");
    } else {
      setCurrentView("map");
    }
  };
  const onViewPharmacies = () => {
    setCurrentView("map");
  };
  const [villes, setVilles] = useState<Ville[]>([]);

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
  return (
    <main className="relative h-dvh w-full overflow-hidden">
      {/* Header, MapView, WelcomeCard viendront ici */}
      <MapView
        onSelectPharmacie={handleSelectSearchResult}
        mapTarget={mapTarget}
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
        />
      </div>

      {currentView === "welcome" && (
        <>
          <div className="absolute inset-0 z-10 bg-black/25 backdrop-blur-[2px]" />
          <div className="absolute inset-0 z-20 flex  items-center justify-center">
            <WelcomeCard onViewPharmacies={onViewPharmacies} />
          </div>
        </>
      )}
      {currentView === "grid" && (
        <>
          <div className="absolute inset-0 z-10  backdrop-blur-[2px]" />
          <CityGrid
            villes={villes}
            onSelectCity={handleSelectCity}
          />
        </>
      )}
      {selectedPharmacie && (
        <PharmacieCard
          pharmacie={selectedPharmacie}
          isDeGarde={gardeIds.has(selectedPharmacie.id)}
          onClose={() => setSelectedPharmacie(null)}
        />
      )}
    </main>
  );
}
