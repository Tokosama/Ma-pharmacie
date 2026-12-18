import { LocateFixed } from "lucide-react";
type LocateButtonPorps = {
  onLocate: () => void;
  isLocating?: boolean;
};

export const LocateButton = ({ onLocate, isLocating = false }: LocateButtonPorps) => {
  return (
    <button
      aria-label="Me localiser"
      aria-busy={isLocating}
      className="tap group absolute z-9999 bottom-6 right-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-700/80 shadow-md hover:-translate-y-0.5 hover:bg-secondary-800 hover:shadow-lg"
      onClick={() => {
        console.log("Bouton cliqué !");
        onLocate();
      }}
    >
      <div className="relative flex h-7 w-7 items-center justify-center">
        {/* La cible fait un quart de tour au survol, et tourne en continu pendant la recherche de position */}
        <LocateFixed
          className={`h-7 w-7 text-white transition-transform duration-500 ease-smooth group-hover:rotate-90 ${isLocating ? "animate-[spin_1.2s_linear_infinite]" : ""}`}
        />
        <div className="absolute h-1.5 w-1.5 rounded-full bg-white" />
      </div>
    </button>
  );
};
