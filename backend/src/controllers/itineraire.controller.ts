import { itineraireService } from "../services/itineraire.service.js";
import { sendError, sendSuccess } from "../utils/apiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const toNumber = (value: unknown): number =>
  typeof value === "string" && value.trim() !== "" ? Number(value) : NaN;

const getItineraire = asyncHandler(async (req, res) => {
  const { latDepart, lonDepart, latArrivee, lonArrivee, profile } = req.query;

  const latD = toNumber(latDepart);
  const lonD = toNumber(lonDepart);
  const latA = toNumber(latArrivee);
  const lonA = toNumber(lonArrivee);

  if (![latD, lonD, latA, lonA].every(Number.isFinite)) {
    return sendError(res, "Renseigne des valeurs valides");
  }

  if (profile !== "driving-car" && profile !== "foot-walking") {
    return sendError(res, "Choisissez un moyen de deplacement valide");
  }

  const itineraire = await itineraireService.getItineraire(
    latD,
    lonD,
    latA,
    lonA,
    profile,
  );

  return sendSuccess(res, itineraire);
});

export const itineraireController = {
  getItineraire,
};