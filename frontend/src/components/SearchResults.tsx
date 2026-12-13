import { Pharmacie } from "@/types/pharmacie";

type SearchResultsProps = {
  results: Pharmacie[] | null;
  error: boolean;
  onSelect: (pharmacie: Pharmacie) => void;
};

export const SearchResults = ({ results, error, onSelect }: SearchResultsProps) => {
  if (error) {
    return (
      <p className="px-4 py-3 text-sm text-error-700">
        La recherche a échoué, réessaie dans un instant.
      </p>
    );
  }
  if (results === null) return null;
  if (results?.length === 0) {
    return (
      <p className="px-4 py-3 text-sm text-neutral-700">
        Aucune pharmacie trouvée
      </p>
    );
  }

  return (
    <ul className="max-h-[50dvh] divide-y  divide-primary-800/15 overflow-y-auto">
      {results?.map((pharmacie) => (
        <li key={pharmacie.id}>
          <button
            type="button"
            onClick={() => onSelect(pharmacie)}
            className="flex w-full cursor-pointer flex-col items-start gap-0.5 px-4 py-2.5 tablet:px-18 text-left hover:bg-primary-800/10"
          >
            <span className="font-medium text-primary-800">Pharmacie {pharmacie.nom}</span>
            <span className="text-sm text-neutral-400">{pharmacie.adresse}</span>
          </button>
        </li>
      ))}
    </ul>
  );
};