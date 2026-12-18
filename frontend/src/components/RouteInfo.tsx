import { Car, Footprints, LoaderCircle, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Itineraire, Profile } from "@/types/itineraire";

const ease = [0.22, 1, 0.36, 1] as const; // ease-smooth

const messageAnimation = {
  initial: { opacity: 0, y: 4 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -4 },
  transition: { duration: 0.2, ease },
} as const;

export type RouteStatus = "idle" | "loading" | "error" | "no-position";

type RouteInfoProps = {
  destinationName: string;
  route: Itineraire | null;
  status: RouteStatus;
  profile: Profile;
  onChangeProfile: (profile: Profile) => void;
  onClose: () => void;
};

const formatDistance = (meters: number) =>
  meters < 1000
    ? `${Math.round(meters)} m`
    : `${(meters / 1000).toFixed(1).replace(".", ",")} km`;

const formatDuration = (seconds: number) => {
  const minutes = Math.max(1, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`;
};

const profiles: { value: Profile; label: string; Icon: typeof Car }[] = [
  { value: "driving-car", label: "Voiture", Icon: Car },
  { value: "foot-walking", label: "À pied", Icon: Footprints },
];

export const RouteInfo = ({
  destinationName,
  route,
  status,
  profile,
  onChangeProfile,
  onClose,
}: RouteInfoProps) => {
  return (
    // Monte depuis le bas à l'ouverture, redescend à la fermeture
    // (motion anime « transform », qui s'ajoute au -translate-x-1/2 de Tailwind sans le casser)
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 32, transition: { duration: 0.25, ease } }}
      transition={{ type: "spring", stiffness: 320, damping: 28 }}
      className="absolute bottom-4 left-3 right-20 z-20 rounded-xl bg-neutral-50/80 p-4 text-primary-950 shadow-lg backdrop-blur-md tablet:left-1/2 tablet:right-auto tablet:w-md tablet:-translate-x-1/2"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm text-neutral-600">Itinéraire vers</p>
          <p className="text-lg font-medium">{destinationName}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer l'itinéraire"
          className="tap rounded-md text-neutral-700 hover:rotate-90 hover:text-neutral-900"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Chaque message (calcul, erreur, résultat) remplace le précédent en fondu */}
      <div className="mt-2 text-base">
        <AnimatePresence mode="wait" initial={false}>
          {status === "loading" && (
            <motion.p key="loading" {...messageAnimation} className="flex items-center gap-2">
              <LoaderCircle className="h-4 w-4 animate-spin text-secondary-700" />
              Calcul de l’itinéraire…
            </motion.p>
          )}
          {status === "no-position" && (
            <motion.p key="no-position" {...messageAnimation} className="text-error-700">
              Position introuvable : active la localisation pour calculer
              l’itinéraire.
            </motion.p>
          )}
          {status === "error" && (
            <motion.p key="error" {...messageAnimation} className="text-error-700">
              Impossible de calculer l’itinéraire pour le moment.
            </motion.p>
          )}
          {status === "idle" && route && (
            <motion.p key={`route-${profile}`} {...messageAnimation}>
              <span className="font-medium">{formatDuration(route.duration)}</span>
              <span className="text-neutral-600">
                {" "}
                · {formatDistance(route.distance)}
              </span>
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-3 flex gap-2">
        {profiles.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => onChangeProfile(value)}
            className={`tap relative isolate flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm ${
              profile === value
                ? "font-medium text-primary-950"
                : "bg-neutral-200/70 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            {/* Fond vert du mode choisi : il glisse d'un bouton à l'autre */}
            {profile === value && (
              <motion.span
                layoutId="route-profile-highlight"
                className="absolute inset-0 -z-10 rounded-lg bg-primary-500/60"
                transition={{ type: "spring", stiffness: 420, damping: 34 }}
              />
            )}
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
    </motion.div>
  );
};