import { Pharmacie } from "@/types/pharmacie";
import { Ville } from "@/types/ville";

export const getPharmacies = async (): Promise<Pharmacie[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/pharmacies`);

  if (!res.ok) {
    throw new Error("Impossible de récupérer les pharmacies");
  }

  const json = await res.json();
  return json.data as Pharmacie[];
};

export const getVilles = async (): Promise<Ville[]> => {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/villes`);

  if (!res.ok) {
    throw new Error("Impossible de recuperer les villes");
  }
  const json = await res.json();
  return json.data as Ville[];
};

export const getPharmaciesDeGarde = async (): Promise<Pharmacie[]> => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/pharmacies/garde`,
  );

  if (!res.ok) {
    throw new Error("Impossible de récupérer les pharmacies de garde");
  }

  const json = await res.json();
  return json.data as Pharmacie[];
};

export const getPharmacieByName = async (
  pharmacieName: string,
): Promise<Pharmacie[]> => {
  const params = new URLSearchParams({ nom: pharmacieName.trim() });
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/pharmacies/search?${params}`,
  );
  if (!res.ok) {
    throw new Error("Impossible d'effectuer la recherche");
  }

  const json = await res.json();
  return json.data as Pharmacie[];
};
