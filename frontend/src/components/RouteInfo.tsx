import { Car, Footprints, X } from "lucide-react";
import { Itineraire, Profile } from "@/types/itineraire";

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
    <div className="absolute bottom-4 left-3 right-20 z-20 rounded-xl bg-neutral-50/80 p-4 text-primary-950 shadow-lg backdrop-blur-md tablet:left-1/2 tablet:right-auto tablet:w-md tablet:-translate-x-1/2">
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

      <div className="mt-2 text-base">
        {status === "loading" && <p>Calcul de l’itinéraire…</p>}
        {status === "no-position" && (
          <p className="text-error-700">
            Position introuvable : active la localisation pour calculer
            l’itinéraire.
          </p>
        )}
        {status === "error" && (
          <p className="text-error-700">
            Impossible de calculer l’itinéraire pour le moment.
          </p>
        )}
        {status === "idle" && route && (
          <p>
            <span className="font-medium">{formatDuration(route.duration)}</span>
            <span className="text-neutral-600">
              {" "}
              · {formatDistance(route.distance)}
            </span>
          </p>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        {profiles.map(({ value, label, Icon }) => (
          <button
            key={value}
            type="button"
            onClick={() => onChangeProfile(value)}
            className={`tap flex flex-1 items-center justify-center gap-2 rounded-lg py-2 text-sm ${
              profile === value
                ? "bg-primary-500/60 font-medium text-primary-950"
                : "bg-neutral-200/70 text-neutral-700 hover:bg-neutral-200"
            }`}
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
      </div>
    </div>
  );
};