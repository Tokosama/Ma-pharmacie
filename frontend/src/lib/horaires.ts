import { Creneau, Horaires, JourSemaine } from "@/types/pharmacie";

export type StatutOuverture = {
  ouverte: boolean | null; // null = horaires non renseignés
  creneau: Creneau | null; // créneau du jour, null si fermé ce jour-là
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
  date: Date = new Date(),
): StatutOuverture => {
  if (!horaires) return { ouverte: null, creneau: null };

  const { jour, minutes } = maintenantAuBenin(date);
  const creneau = horaires[jour] ?? null;
  if (!creneau) return { ouverte: false, creneau: null };

  const ouverte =
    minutes >= toMinutes(creneau.ouverture) &&
    minutes < toMinutes(creneau.fermeture);
  return { ouverte, creneau };
};