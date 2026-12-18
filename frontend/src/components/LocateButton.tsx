import { LocateFixed } from "lucide-react";
type LocateButtonPorps = {
  onLocate: () => void;
};

export const LocateButton = ({ onLocate }: LocateButtonPorps) => {
  return (
    <button
      aria-label="Me localiser"
      className="tap group absolute z-9999 bottom-6 right-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary-700/80 shadow-md hover:-translate-y-0.5 hover:bg-secondary-800 hover:shadow-lg"
      onClick={() => {
        console.log("Bouton cliqué !");
        onLocate();
      }}
    >
      <div className="relative flex h-7 w-7 items-center justify-center">
        {/* La cible fait un quart de tour au survol */}
        <LocateFixed className="h-7 w-7 text-white transition-transform duration-500 ease-smooth group-hover:rotate-90" />
        <div className="absolute h-1.5 w-1.5 rounded-full bg-white" />
      </div>
    </button>
  );
};
