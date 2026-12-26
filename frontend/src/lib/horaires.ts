import { Creneau, Horaires, JOURS, JourSemaine } from "@/types/pharmacie";

const SEMAINE: Creneau = { ouverture: "07:00", fermeture: "22:00" };

export const HORAIRES_PAR_DEFAUT: Horaires = {
  lundi: SEMAINE, mardi: SEMAINE, mercredi: SEMAINE, jeudi: SEMAINE,
  vendredi: SEMAINE, samedi: SEMAINE, dimanche: null,
};

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

// Jour et heure au Bénin, quel que soit le fuseau de l'appareil
const maintenantAuBenin = (date: Date) => {
  const parts = new Intl.DateTimeFormat("fr-FR", {
    timeZone: "Africa/Porto-Novo",
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return {
    jour: get("weekday") as JourSemaine,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
};

export const getStatutOuverture = (
  horaires: Horaires | null,
  deGarde = false,
  date: Date = new Date(),
) => {
  const parDefaut = !horaires;
  const semaine = horaires ?? HORAIRES_PAR_DEFAUT;
  const { jour, minutes } = maintenantAuBenin(date);
  const creneau = semaine[jour] ?? null;
  const veille = semaine[JOURS[(JOURS.indexOf(jour) + 6) % 7]!] ?? null;

  // Un créneau « passe minuit » si la fermeture est avant (ou égale à) l'ouverture
  const passeMinuit = (c: Creneau) =>
    toMinutes(c.fermeture) <= toMinutes(c.ouverture);

  const ouvertAujourdhui =
    !!creneau &&
    minutes >= toMinutes(creneau.ouverture) &&
    (passeMinuit(creneau) || minutes < toMinutes(creneau.fermeture));
  const encoreOuvertDepuisHier =
    !!veille && passeMinuit(veille) && minutes < toMinutes(veille.fermeture);

  return {
    ouverte: deGarde || ouvertAujourdhui || encoreOuvertDepuisHier,
    creneau,
    semaine,
    parDefaut,
  };
};