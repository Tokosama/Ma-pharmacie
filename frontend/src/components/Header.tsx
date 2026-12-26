"use client";

import { MapPinHouse, Search, X } from "lucide-react";
import Image from "next/image";
import { SubmitEvent, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SearchResults } from "./SearchResults";
import { Pharmacie } from "@/types/pharmacie";
type View = "welcome" | "map" | "grid";

// Passage barre pleine ↔ barre de recherche : 0,3 s, départ vif et arrivée douce (ease-smooth)
const barTransition = { duration: 0.3, ease: [0.22, 1, 0.36, 1] } as const;

export const Header = ({
  currentView,
  onCityClick,
  onSearch,
  searchResults,
  searchError,
  onSelectResult,
  onClearSearch,
  onSearchStart,
}: {
  currentView: View;
  onCityClick: () => void;
  onSearch: (nom: string) => void;
  searchResults: Pharmacie[] | null;
  searchError: boolean;
  onSelectResult: (pharmacie: Pharmacie) => void;
  onClearSearch: () => void;
  onSearchStart: () => void;
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Garde les derniers résultats affichés pendant que la liste se replie,
  // sinon elle se viderait d'un coup avant l'animation de fermeture
  const [shownResults, setShownResults] = useState(searchResults);
  const [shownError, setShownError] = useState(searchError);
  if (searchResults !== null && searchResults !== shownResults) {
    setShownResults(searchResults);
    setShownError(false);
  }
  if (searchError && !shownError) setShownError(true);
  const hasResultsPanel = searchResults !== null || searchError;
  const [query, setQuery] = useState<string>("");

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (query.trim().length < 2) return;
    onSearch(query.trim());
  };

  const handleChange = (value: string) => {
    setQuery(value);
    if (value === "") onClearSearch();
  };

  const handleSelect = (pharmacie: Pharmacie) => {
    onSelectResult(pharmacie);
    onClearSearch();
  };

  const cityButton = (
    <button
      // Taille fixe sur mobile dans les deux états : le fond vert peut ainsi apparaître en fondu
      // au lieu de faire sauter le bouton (tap anime déjà la couleur de fond)
      className={`tap group flex items-center justify-center rounded-md hover:opacity-80 w-8 h-8 tablet:w-auto tablet:h-auto ${currentView == "grid" ? "bg-primary-800/30 tablet:px-2 tablet:py-1" : "bg-primary-800/0"}`}
      onClick={() => {
        onCityClick();
      }}
    >
      <MapPinHouse
        className={`text-primary-800 transition-[width,height,translate] duration-300 ease-spring group-hover:-translate-y-0.5 ${currentView === "grid" ? "w-4.5 h-4.5" : "w-7 h-7"} `}
        strokeWidth={currentView == "grid" ? 2 : 2}
      />{" "}
      <span className=" hidden tablet:flex text-2xl ml-2 text-primary-800">
        Ville
      </span>
    </button>
  );

  return (
    <>
      {/* Mobile : recherche repliée derrière la loupe */}
      {/* Une seule barre : son fond change en douceur, et son contenu passe
          de « loupe / logo / ville » à « croix / champ / rechercher » en fondu croisé */}
      <motion.div
        className={`tablet:hidden mt-3 mx-3 rounded-lg shadow-header-mobile ${isSearchOpen ? "backdrop-blur-xs" : "backdrop-blur-[2px]"}`}
        initial={false}
        animate={{
          backgroundColor: isSearchOpen
            ? "rgba(165, 173, 182, 0.3)" // neutral-300/30
            : "rgba(255, 255, 255, 0.3)", // white/30
        }}
        transition={barTransition}
      >
        <div className="relative h-12">
          <AnimatePresence initial={false}>
            {!isSearchOpen ? (
              <motion.div
                key="bar"
                className="absolute inset-0 flex px-4 py-1 justify-between items-center"
              >
                <motion.button
                  className="tap rounded-md hover:scale-110"
                  aria-label="Ouvrir la recherche"
                  onClick={() => {
                    setIsSearchOpen(true);
                    onSearchStart();
                  }}
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={barTransition}
                >
                  <Search
                    className="w-6 h-6 text-primary-800"
                    strokeWidth={2}
                  />
                </motion.button>
                <motion.div
                  className="flex"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={barTransition}
                >
                  <Image
                    src="/mobileLogo.png"
                    alt="Ma Pharmacie"
                    width={186}
                    height={41}
                  />
                </motion.div>
                <motion.div
                  className="flex"
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ ...barTransition, delay: 0.04 }}
                >
                  {cityButton}
                </motion.div>
              </motion.div>
            ) : (
              <motion.form
                key="search"
                onSubmit={handleSubmit}
                className="absolute inset-0 flex py-1.5 justify-between"
              >
                <motion.button
                  type="button"
                  aria-label="Fermer la recherche"
                  className="tap absolute left-3 top-1/2 z-10 -translate-y-1/2 rounded-md hover:rotate-90"
                  onClick={() => {
                    setIsSearchOpen(false);
                    onClearSearch();
                  }}
                  initial={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  animate={{ opacity: 1, rotate: 0, scale: 1 }}
                  exit={{ opacity: 0, rotate: -90, scale: 0.6 }}
                  transition={barTransition}
                >
                  <X className="text-error-400" />
                </motion.button>
                {/* Le champ s'ouvre de gauche à droite, depuis l'endroit où était la loupe */}
                <motion.input
                  className="rounded-lg mx-2  border-primary-800  w-full pl-10 py-2 h-9 focus:border-primary-800 focus:border-2 focus:outline-none"
                  placeholder="Ex: Cité arconville, La madone..."
                  type="text"
                  value={query}
                  onChange={(e) => handleChange(e.target.value)}
                  autoFocus
                  initial={{
                    clipPath: "inset(0% 100% 0% 0% round 8px)",
                    opacity: 0,
                  }}
                  animate={{
                    clipPath: "inset(0% 0% 0% 0% round 8px)",
                    opacity: 1,
                  }}
                  exit={{
                    clipPath: "inset(0% 100% 0% 0% round 8px)",
                    opacity: 0,
                  }}
                  transition={barTransition}
                />
                <motion.button
                  type="submit"
                  aria-label="Rechercher"
                  className="tap bg-secondary-800/80 hover:bg-secondary-800 w-7.5 h-7.5 flex justify-center items-center absolute right-3 top-1/2 -translate-y-1/2 rounded-[5px] "
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  transition={{ ...barTransition, delay: 0.08 }}
                >
                  <Search className=" w-4 h-4 text-white" />
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>

        {/* Les résultats se déplient sous le champ au lieu d'apparaître d'un coup */}
        <AnimatePresence initial={false}>
          {isSearchOpen && hasResultsPanel && (
            <motion.div
              key="results"
              className="overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={barTransition}
            >
              <SearchResults
                results={shownResults}
                error={shownError}
                onSelect={handleSelect}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Tablette et desktop : champ de recherche toujours visible */}
      <div className="hidden tablet:block mx-12 mt-9 rounded-lg  border-primary-800 shadow-header bg-white/30  backdrop-blur-[2px]">
        <div className="flex h-13.5 items-center gap-6 px-16">
          <Image
            src="/mobileLogo.png"
            alt="Ma Pharmacie"
            width={186}
            height={41}
            className="h-auto w-44 shrink-0"
          />
          <form
            onSubmit={handleSubmit}
            className="group/search relative ml-auto w-1/2 max-w-180 mr-12"
          >
            {/* Au clic dans le champ : bordure verte, fond plus clair et léger halo vert, en douceur */}
            <input
              className="h-10 w-full rounded-md border border-neutral-100 bg-neutral-100/50 pl-6 pr-10 text-md text-neutral-700 placeholder:text-neutral-500 transition-[border-color,background-color,box-shadow] duration-300 ease-smooth hover:border-neutral-300 focus:border-primary-700 focus:border-2 focus:bg-white/70 focus:shadow-[0_0_0_4px_rgba(0,163,73,0.15)] focus:outline-none"
              placeholder="Ex: Cité arconville, La madone ..."
              type="text"
              value={query}
              onFocus={onSearchStart}
              onChange={(e) => handleChange(e.target.value)}
            />
            <button
              type="submit"
              aria-label="Rechercher"
              className="tap absolute right-3 top-1/2 -translate-y-1/2 rounded-md hover:scale-110"
            >
              {/* La loupe passe au vert quand on écrit dans le champ */}
              <Search className="h-7 w-7 text-secondary-700 transition-colors duration-300 group-focus-within/search:text-primary-700" />
            </button>
          </form>
          {cityButton}
        </div>
        {/* Les résultats se déplient sous la barre au lieu d'apparaître d'un coup */}
        <AnimatePresence initial={false}>
          {hasResultsPanel && (
            <motion.div
              key="results"
              className="overflow-hidden border-t border-primary-800/15"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={barTransition}
            >
              <SearchResults
                results={shownResults}
                error={shownError}
                onSelect={handleSelect}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};
