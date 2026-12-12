export const JOURS = [
  "lundi",
  "mardi",
  "mercredi",
  "jeudi",
  "vendredi",
  "samedi",
  "dimanche",
] as const;

export type JourSemaine = (typeof JOURS)[number];

// Un jour fermé vaut null ou est absent
export type Creneau = { ouverture: string; fermeture: string };
export type Horaires = Partial<Record<JourSemaine, Creneau | null>>;
export interface Pharmacie {
  id: string;
  nom: string;
  adresse: string;
  ville_id: string;
  latitude: string;
  longitude: string;
  telephone: string | null;
  whatsapp: string | null;
  email: string | null;
  horaires: Record<string, unknown> | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}
