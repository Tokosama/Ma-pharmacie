export type Profile = "driving-car" | "foot-walking";

// distance en mètres, durée en secondes, positions en [latitude, longitude]
export type Itineraire = {
  distance: number;
  duration: number;
  coordinates: [number, number][];
};
