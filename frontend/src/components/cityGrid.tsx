import Image from "next/image";
import { Ville } from "@/types/ville";

// Même photo pour toutes les villes, comme sur la maquette, en attendant une image par ville
const DEFAULT_CITY_IMAGE = "/villes/default.jpg";

type CityGridProps = {
  villes: Ville[];
  onSelectCity: (ville: Ville) => void;
};

export const CityGrid = ({ villes, onSelectCity }: CityGridProps) => {
  return (
    <section className="absolute inset-x-0 bottom-0 top-16 z-20 overflow-y-auto px-3 pb-8 tablet:px-14">
      <h2 className="mx-auto mt-8 tablet:mt-10 max-w-2xs tablet:max-w-lg  text-center font-barlow text-3xl tablet:text-4xl tablet:font-medium leading-9 text-primary-900 [text-shadow:0_2px_4px_rgba(0,0,0,0.25)] ">
        Découvrez Les Pharmacies De Votre Ville
      </h2>

      <ul className="mx-auto mt-8.5 grid max-w-6xl ta grid-cols-2 gap-x-4 gap-y-5 tablet:grid-cols-3 tablet:gap-x-8 tablet:gap-y-10 desktop:grid-cols-5">
        {villes.map((ville) => (
          <li key={ville.id}>
            <button
              type="button"
              onClick={() => onSelectCity(ville)}
              className="relative block aspect-6/5 w-full cursor-pointer overflow-hidden rounded-lg bg-linear-to-br from-primary-300 to-secondary-400 shadow-md transition-transform active:scale-95 tablet:hover:scale-[1.03]"
            >
              <Image
                src={DEFAULT_CITY_IMAGE}
                alt=""
                fill
                sizes="(min-width: 1440px) 20vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-x-0 bottom-0 bg-primary-900/50 backdrop-blur-[2.5px] py-0.5 text-center text-base text-neutral-50">
                {ville.nom}
              </span>
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
};