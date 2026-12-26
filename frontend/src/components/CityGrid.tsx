import Image from "next/image";
import { motion } from "motion/react";
import { Ville } from "@/types/ville";

// Même photo pour toutes les villes, comme sur la maquette, en attendant une image par ville
const DEFAULT_CITY_IMAGE = "/villes/default.jpg";

const ease = [0.22, 1, 0.36, 1] as const; // ease-smooth

// Ouverture : le titre descend, puis les villes montent en cascade.
// Fermeture (ou choix d'une ville) : toute la grille s'efface en fondu.
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
  exit: { opacity: 0, transition: { duration: 0.25, ease } },
} as const;

const titleVariants = {
  hidden: { opacity: 0, y: -12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
} as const;

const cityVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.96 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    // Décalage plafonné : avec beaucoup de villes, les dernières n'attendent pas trop
    transition: {
      duration: 0.45,
      ease,
      delay: 0.1 + Math.min(index * 0.05, 0.5),
    },
  }),
};

type CityGridProps = {
  villes: Ville[];
  onSelectCity: (ville: Ville) => void;
  onClose: () => void;
};

export const CityGrid = ({ villes, onSelectCity,onClose }: CityGridProps) => {
  return (
    <motion.section
      variants={sectionVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest("button")) onClose();
      }}
      className="absolute inset-x-0 bottom-0 top-16 z-20 overflow-y-auto px-3 pb-8 tablet:px-14"
    >
      <motion.h2
        variants={titleVariants}
        className="mx-auto mt-8 tablet:mt-10 max-w-2xs tablet:max-w-lg  text-center font-barlow text-3xl tablet:text-4xl tablet:font-medium leading-9 text-primary-900 [text-shadow:0_2px_4px_rgba(0,0,0,0.25)] "
      >
        Découvrez Les Pharmacies De Votre Ville
      </motion.h2>

      <ul className="mx-auto mt-8.5 grid max-w-6xl ta grid-cols-2 gap-x-4 gap-y-5 tablet:grid-cols-3 tablet:gap-x-8 tablet:gap-y-10 desktop:grid-cols-5">
        {villes.map((ville, index) => (
          <motion.li
            key={ville.id}
            custom={index}
            variants={cityVariants}
          >
            {/* Survol : la carte se soulève, son ombre grandit, la photo zoome lentement */}
            <button
              type="button"
              onClick={() => onSelectCity(ville)}
              className="tap group relative block aspect-6/5 w-full cursor-pointer overflow-hidden rounded-lg bg-linear-to-br from-primary-300 to-secondary-400 shadow-md tablet:hover:-translate-y-1 tablet:hover:shadow-xl"
            >
              <Image
                src={DEFAULT_CITY_IMAGE}
                alt=""
                fill
                sizes="(min-width: 1440px) 20vw, (min-width: 768px) 33vw, 50vw"
                className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
              />
              <span className="absolute inset-x-0 bottom-0 bg-primary-900/50 backdrop-blur-[2.5px] py-0.5 text-center text-base text-neutral-50 transition-colors duration-300 group-hover:bg-primary-900/70">
                {ville.nom}
              </span>
            </button>
          </motion.li>
        ))}
      </ul>
    </motion.section>
  );
};
