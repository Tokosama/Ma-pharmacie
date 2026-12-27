"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDown,
  Clock,
  MapPin,
  MapPinned,
  ClipboardClock,
  Phone,
  Route,
  Shield,
  ShieldOff,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { Button } from "./Button";
import { getStatutOuverture } from "@/lib/horaires";
import { JOURS, Pharmacie } from "@/types/pharmacie";
import { useNow } from "@/hooks/useNow";
import { parsePharmacyName } from "@/lib/parsePharmacyName";
import { createPortal } from "react-dom";

// Même image pour toutes les pharmacies, en attendant une image par pharmacie
const DEFAULT_PHARMACIE_IMAGE = "/pharmacies/default.png";

const ease = [0.22, 1, 0.36, 1] as const; // ease-smooth

// Fond sombre : fondu à l'entrée et à la sortie
const backdropVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } },
  exit: { opacity: 0, transition: { duration: 0.25 } },
} as const;

// Fiche : monte depuis le bas avec un léger rebond, puis son contenu arrive en cascade.
// À la fermeture, elle redescend en s'effaçant.
const panelVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 26,
      delayChildren: 0.1,
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    y: 24,
    scale: 0.98,
    transition: { duration: 0.25, ease },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease } },
} as const;

// Horaires de la semaine : se déplient et se replient en douceur
const weekAnimation = {
  initial: { height: 0, opacity: 0 },
  animate: { height: "auto", opacity: 1 },
  exit: { height: 0, opacity: 0 },
  transition: { duration: 0.3, ease },
} as const;

type PharmacieCardProps = {
  pharmacie: Pharmacie;
  isDeGarde: boolean;
  onClose: () => void;
  onShowRoute: () => void;
};

export const PharmacieCard = ({
  pharmacie,
  isDeGarde,
  onClose,
  onShowRoute,
}: PharmacieCardProps) => {
  const [showWeek, setShowWeek] = useState(false);
  const { label, name } = parsePharmacyName(pharmacie.nom);
  const now = useNow();
  const { ouverte, creneau, semaine, parDefaut } = getStatutOuverture(
    pharmacie.horaires,
    isDeGarde,
    now,
  );
  const today = new Intl.DateTimeFormat("fr-FR", {
    weekday: "long",
    timeZone: "Africa/Porto-Novo",
  }).format(now);
  const [anchor, setAnchor] = useState({ top: 0, left: 0, width: 0 });

  const toggleWeek = (event: React.MouseEvent<HTMLElement>) => {
    const { bottom, left, width } = event.currentTarget.getBoundingClientRect();
    setAnchor({ top: bottom + 8, left, width });
    setShowWeek((v) => !v);
  };

  const infos = [
    {
      key: "horaires",
      Icon: ClipboardClock,
      content: isDeGarde ? (
        "De garde : ouverte 24h/24"
      ) : (
        <>
          {creneau
            ? `${creneau.ouverture} à ${creneau.fermeture}`
            : "Pas d'ouverture aujourd'hui"}
          {parDefaut && ""}
        </>
      ),
      onClick: toggleWeek,
      trailing: (
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-300 ease-smooth ${showWeek ? "rotate-180" : ""}`}
        />
      ),
      details: createPortal(
        <>
          {showWeek && (
            <div
              aria-hidden
              className="fixed inset-0 z-999"
              onClick={() => setShowWeek(false)}
            />
          )}
          <AnimatePresence initial={false}>
            {showWeek && (
              <motion.div
                key="week"
                className="fixed z-1000 overflow-hidden rounded-lg bg-neutral-50/95 text-primary-950 shadow-lg backdrop-blur-md"
                style={{
                  left: anchor.left,
                  width: anchor.width,
                  // remonte juste ce qu'il faut si l'écran est trop court
                  top: `min(${anchor.top}px, calc(100dvh - 17rem))`,
                }}
                {...weekAnimation}
              >
                <dl className="mt-3  space-y-0.5 text-sm">
                  {JOURS.map((day) => {
                    const slot = semaine[day];
                    const isToday = day === today;
                    return (
                      <div
                        key={day}
                        className={`flex justify-between gap-4 rounded-md px-3 py-1.5 ${
                          isToday
                            ? "bg-primary-500/20 font-semibold text-primary-900"
                            : "text-neutral-700"
                        }`}
                      >
                        <dt className="capitalize">{day}</dt>
                        <dd
                          className={`tabular-nums whitespace-nowrap ${slot || isDeGarde ? "" : "text-error-700"}`}
                        >
                          {isDeGarde
                            ? "24h/24"
                            : slot
                              ? `${slot.ouverture} – ${slot.fermeture}`
                              : "Fermée"}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                {(isDeGarde || parDefaut) && (
                  <p className="pb-3 px-3 text-xs text-neutral-600">
                    {isDeGarde
                      ? "Horaires de la semaine de garde en cours."
                      : "Horaires indicatifs, à confirmer auprès de la pharmacie."}
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </>,
        document.body,
      ),
    },
    {
      key: "telephone",
      Icon: Phone,
      content: pharmacie.telephone ? (
        <a href={`tel:${pharmacie.telephone}`}>{pharmacie.telephone}</a>
      ) : (
        "Téléphone non renseigné"
      ),
    },
    { key: "adresse", Icon: MapPin, content: pharmacie.adresse },
  ];

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`Pharmacie ${pharmacie.nom}`}
      className="absolute inset-0 z-20 flex items-center justify-center px-3"
      initial="hidden"
      animate="visible"
      exit="exit"
    >
      {/* Fond : un clic dessus ferme la fiche */}
      <motion.div
        variants={backdropVariants}
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <motion.div
        variants={panelVariants}
        className="relative w-full max-w-105 rounded-xl bg-neutral-50/70 text-primary-950 shadow-lg backdrop-blur-md tablet:max-w-140 desktop:max-w-234"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden rounded-xl"
        >
          <Image
            src="/pharmacies/pharmacieCardBg.png"
            alt=""
            fill
            sizes="(min-width: 1440px) 936px, (min-width: 768px) 560px, 420px"
            className="scale-100 object-fill opacity-85 blur-[75px]"
          />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          className="tap absolute right-4 top-5 z-10 rounded-md text-neutral-700 hover:rotate-90 hover:text-neutral-900 tablet:right-4 tablet:top-4"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Titre et statut */}
        <div
          onScroll={() => setShowWeek(false)}
          className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl px-4 py-5 tablet:p-6 desktop:p-12"
        >
          <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-x-6 desktop:gap-x-12 desktop:gap-y-4">
            {/* <header>, image, <ul>, statut de garde, <Button> : tout reste tel quel */}

            <motion.header
              variants={itemVariants}
              className="tablet:col-span-2 desktop:col-span-1 desktop:col-start-1 desktop:row-start-1"
            >
              <p className="text-neutral-600 tablet:text-2xl">{label}</p>
              <div className="flex items-center justify-between gap-2 desktop:flex-col desktop:items-start desktop:gap-4">
                <h2 className="bg-linear-to-r from-secondary-500 to-primary-500 bg-clip-text text-3xl font-medium text-transparent drop-shadow-md tablet:text-4xl desktop:text-5xl desktop:py-2">
                  {name}
                </h2>
                <span
                  className={`shrink-0 rounded px-2 py-1 text-sm desktop:text-base font-medium font-barlow uppercase shadow-md ${
                    ouverte
                      ? "bg-primary-500/60 text-primary-900"
                      : "bg-error-200 text-error-700"
                  }`}
                >
                  {ouverte ? "Ouverte" : "Fermée"}
                </span>
              </div>
            </motion.header>

            {/* Image : zoome très légèrement au survol */}
            <motion.div
              variants={itemVariants}
              className="group relative aspect-4/3 overflow-hidden rounded-sm tablet:col-span-2 tablet:aspect-3/2 desktop:col-span-1 desktop:col-start-2 desktop:row-span-3 desktop:row-start-1 desktop:aspect-auto"
            >
              <Image
                src={DEFAULT_PHARMACIE_IMAGE}
                alt=""
                fill
                sizes="(min-width: 1440px) 400px, (min-width: 768px) 520px, 90vw"
                className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-105"
              />
            </motion.div>

            {/* Horaires, téléphone, adresse */}
            <motion.ul
              variants={itemVariants}
              className="divide-y divide-primary-800/15 rounded-lg border border-neutral-300/60 text-sm tablet:border-0 tablet:text-base desktop:col-start-1 desktop:row-start-2"
            >
              {infos.map(
                ({ key, Icon, content, onClick, trailing, details }) => {
                  const Row = onClick ? "button" : "div";
                  return (
                    <li
                      key={key}
                      className="relative px-4 py-4 tablet:px-2"
                    >
                      <Row
                        {...(onClick
                          ? { type: "button" as const, onClick }
                          : {})}
                        className={`flex w-full items-center gap-4 rounded-md text-left ${
                          onClick
                            ? "tap relative cursor-pointer hover:opacity-75 after:absolute after:-inset-x-2 after:-inset-y-4 after:content-['']"
                            : ""
                        }`}
                      >
                        <Icon
                          className="h-6  text-1 shrink-0 text-neutral-800"
                          strokeWidth={1}
                        />
                        <span className="flex-1 text-neutral-800">
                          {content}
                        </span>
                        {trailing}
                      </Row>
                      {details}
                    </li>
                  );
                },
              )}
            </motion.ul>

            {/* Statut de garde (shield-pulse : le bouclier pulse deux fois à l'ouverture) */}
            <motion.div
              variants={itemVariants}
              className="flex items-center justify-center gap-2 tablet:flex-col tablet:gap-3 desktop:col-start-1 desktop:row-start-3 desktop:flex-row desktop:justify-start desktop:gap-4 desktop:mt-4 "
            >
              <div
                className={` flex  px-3 py-2 gap-2 text-center text-sm shadow-md tablet:px-6 tablet:py-3 tablet:text-xl desktop:py-2  ${
                  isDeGarde
                    ? "bg-secondary-500/20 text-secondary-900"
                    : "bg-neutral-300/50 text-neutral-800"
                }`}
              >
                <div className="flex justify-center items-center">
                  {isDeGarde ? (
                    <Shield className=" h-5 w-5 shrink-0 drop-shadow-shield text-secondary-600 fill-secondary-600 tablet:h-7 tablet:w-7" />
                  ) : (
                    <ShieldOff className="h-5 w-5 shrink-0 text-neutral-700 tablet:h-6  tablet:w-6" />
                  )}
                </div>

                {isDeGarde
                  ? "Votre pharmacie est de garde"
                  : "Votre pharmacie n'est pas de garde"}
              </div>
            </motion.div>

            {/* Le placement dans la grille passe sur l'enveloppe animée ; le bouton garde sa hauteur */}
            <motion.div
              variants={itemVariants}
              className="w-full tablet:col-span-2 desktop:col-span-2 desktop:col-start-1 desktop:row-start-4 desktop:mx-auto desktop:max-w-lg desktop:mt-8"
            >
              <Button
                variant="gradient"
                icon={<MapPinned className="h-4 w-4" />}
                onClick={onShowRoute}
                className="desktop:h-[56px]"
              >
                Voir l’itinéraire
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
