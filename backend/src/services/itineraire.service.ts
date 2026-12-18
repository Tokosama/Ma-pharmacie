const orsKey = process.env.ORS_API_KEY;

export type Profile = "driving-car" | "foot-walking";

// Réponse de l'API ORS (GET /v2/directions/{profile}) : du GeoJSON, positions en [longitude, latitude]
interface OrsFeature {
  geometry: { coordinates: [number, number][] };
  properties: { summary: { distance: number; duration: number } };
}

interface OrsDirectionsResponse {
  features: OrsFeature[];
}

// Ce que renvoie notre API : distance en mètres, durée en secondes, positions en [latitude, longitude] (format Leaflet)
export interface Itineraire {
  distance: number;
  duration: number;
  coordinates: [number, number][];
}

const getItineraire = async (
  latDepart: number,
  lonDepart: number,
  latArrivee: number,
  lonArrivee: number,
  profile: Profile,
): Promise<Itineraire> => {
  if (!orsKey) {
    throw new Error("Variable d'environnement ORS_API_KEY manquante");
  }

const url = `https://api.heigit.org/openrouteservice/v2/directions/${profile}?start=${lonDepart},${latDepart}&end=${lonArrivee},${latArrivee}`;  const res = await fetch(url, {
    headers: {
      Authorization: orsKey,
    },
  });

  if (!res.ok) {
    throw new Error(`Erreur ORS: ${res.status}`);
  }

  const data = (await res.json()) as OrsDirectionsResponse;
  const feature = data.features[0];
  if (!feature) {
    throw new Error("Aucun itinéraire trouvé");
  }

  return {
    distance: feature.properties.summary.distance,
    duration: feature.properties.summary.duration,
    coordinates: feature.geometry.coordinates.map(([lon, lat]) => [lat, lon]),
  };
};

export const itineraireService = {
  getItineraire,
};