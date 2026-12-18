"use client";

import { MapPinHouse, Search, X } from "lucide-react";
import Image from "next/image";
import {  SubmitEvent, useState } from "react";
import { SearchResults } from "./SearchResults";
import { Pharmacie } from "@/types/pharmacie";
type View = "welcome" | "map" | "grid";

export const Header = ({
  currentView,
  onCityClick,
  onSearch,
  searchResults,
  searchError,
  onSelectResult,
  onClearSearch,
}: {
  currentView: View;
  onCityClick: () => void;
  onSearch:(nom:string) =>void
  searchResults: Pharmacie[] | null;
  searchError: boolean;
  onSelectResult: (pharmacie: Pharmacie) => void;
  onClearSearch: () => void;
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [query,setQuery] = useState<string>("")
 
  const handleSubmit=(e:SubmitEvent<HTMLFormElement>)=>{
    e.preventDefault();
    if(query.trim().length<2) return;
    onSearch(query.trim())
  }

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
      className={` flex ${currentView == "grid" ? "bg-primary-800/30 px-2 py-1 rounded-md  w-8 h-8 tablet:w-auto tablet:h-auto justify-center items-center" : ""}`}
      onClick={() => {
        onCityClick();
      }}
    >
      <MapPinHouse
        className={` text-primary-800 ${currentView === "grid" ? "w-4.5 h-4.5" : "w-7 h-7"} `}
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
      <div className="tablet:hidden ">
        {!isSearchOpen && (
          <div className="flex  h-12 px-4 py-1 mt-3 rounded-lg mx-3  shadow-header-mobile  justify-between items-center bg-white/30 backdrop-blur-[2px] shadow-mobile ">
            <button className="" onClick={() => setIsSearchOpen(true)}>
              <Search className="w-6 h-6 text-primary-800" strokeWidth={2} />
            </button>
            <div className=" flex">
              <Image
                src="/mobileLogo.png"
                alt="Ma Pharmacie"
                width={186}
                height={41}
              />
            </div>
            {cityButton}
          </div>
        )}

        {isSearchOpen && (
          <div className="mt-3 mx-3 rounded-lg bg-neutral-300/30 backdrop-blur-xs shadow-header-mobile">
            <form onSubmit={handleSubmit} className="flex  h-12 relative py-1.5  justify-between ">                  
              <button
                type="button"
                className="absolute left-3 top-1/2 -translate-y-1/2"
                onClick={() => {
                  setIsSearchOpen(false);
                  onClearSearch();
                }}
              >
                <X className="text-error-400" />
              </button>
              <input
                className="rounded-lg mx-2  border-primary-800  w-full pl-10 py-2 h-9 focus:border-primary-800 focus:border-2 focus:outline-none"
                placeholder="Ex: Cité arconville, La madone..."
                type="text"
                value={query}
                onChange={(e)=>handleChange(e.target.value)}
              />
              <button type="submit" aria-label="Rechercher" className=" bg-secondary-800/80  w-7.5 h-7.5 flex justify-center items-center absolute right-3 top-1/2 -translate-y-1/2 rounded-[5px] ">
                <Search className=" w-4 h-4 text-white" />
              </button>
            </form>
            <SearchResults
              results={searchResults}
              error={searchError}
              onSelect={handleSelect}
            />
          </div>
        )}
      </div>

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
          <form onSubmit={handleSubmit} className="relative ml-auto w-1/2 max-w-180 mr-12">
            <input
              className="h-10 w-full rounded-md border border-neutral-100 bg-neutral-100/50 pl-6 pr-10 text-md text-neutral-700 placeholder:text-neutral-500 focus:border-primary-700 focus:shadow-sm focus:border-2 focus:outline-none"
              placeholder="Ex: Cité arconville, La madone ..."
              type="text"
              value={query}
              onChange={(e) => handleChange(e.target.value)}
            />
            <button
              type="submit"
              aria-label="Rechercher"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <Search className="h-7 w-7 text-secondary-700" />
            </button>
          </form>
          {cityButton}
        </div>
        <div className="border-t border-primary-800/15  empty:hidden">
          <SearchResults
            results={searchResults}
            error={searchError}
            onSelect={handleSelect}
          />
        </div>
      </div>
     
    </>
  );
};