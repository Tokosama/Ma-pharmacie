export interface Ville {
  id: string;
  nom: string;
  region: string | null;
  pays: string;
  latitude: string;
  longitude: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}