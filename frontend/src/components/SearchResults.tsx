import { motion } from "motion/react";
import { Pharmacie } from "@/types/pharmacie";
import { parsePharmacyName } from "@/lib/parsePharmacyName";

type SearchResultsProps = {
  results: Pharmacie[] | null;
  error: boolean;
  onSelect: (pharmacie: Pharmacie) => void;
};

const ease = [0.22, 1, 0.36, 1] as const; // ease-smooth

// Message (erreur ou aucun résultat) : simple fondu avec une légère descente
const messageAnimation = {
  initial: { opacity: 0, y: -4 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.25, ease },
};

// Les résultats arrivent en cascade : chaque ligne un peu après la précédente.
// Le décalage est plafonné pour qu'une longue liste n'attende pas trop.
const itemVariants = {
  hidden: { opacity: 0, y: 8 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease, delay: Math.min(index * 0.04, 0.3) },
  }),
};

export const SearchResults = ({ results, error, onSelect }: SearchResultsProps) => {
  if (error) {
    return (
      <motion.p {...messageAnimation} className="px-4 py-3 text-sm text-error-700">
        La recherche a échoué, réessaie dans un instant.
      </motion.p>
    );
  }
  if (results === null) return null;
  if (results?.length === 0) {
    return (
      <motion.p {...messageAnimation} className="px-4 py-3 text-sm text-neutral-700">
        Aucune pharmacie trouvée
      </motion.p>
    );
  }
const {label,name } = parsePharmacyName()
  return (
    <ul
      // Nouvelle recherche = nouvelle liste : la cascade rejoue
      key={results.map((p) => p.id).join(",")}
      className="max-h-[50dvh] divide-y  divide-primary-800/15 overflow-y-auto"
    >
      {results?.map((pharmacie, index) => (
        <motion.li
          key={pharmacie.id}
          custom={index}
          variants={itemVariants}
          initial="hidden"
          animate="visible"
        >
          <button
            type="button"
            onClick={() => onSelect(pharmacie)}
            className="group tap relative flex w-full cursor-pointer flex-col items-start gap-0.5 px-4 py-2.5 tablet:px-18 text-left hover:bg-primary-800/10 active:scale-[0.99]"
          >
            {/* Barre verte qui se déploie à gauche de la ligne survolée */}
            <span
              aria-hidden
              className="absolute inset-y-1.5 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-primary-700 transition-transform duration-300 ease-smooth group-hover:scale-y-100 group-focus-visible:scale-y-100"
            />
            {/* Le texte se décale un peu vers la droite au survol */}
            <span className="font-medium text-primary-800 transition-transform duration-300 ease-smooth group-hover:translate-x-1">
             {parsePharmacyName(pharmacie.nom).label}  {parsePharmacyName(pharmacie.nom).name}
            </span>
            <span className="text-sm text-neutral-400 transition-transform duration-300 ease-smooth group-hover:translate-x-1">
              {pharmacie.adresse}
            </span>
          </button>
        </motion.li>
      ))}
    </ul>
  );
};
