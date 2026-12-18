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
import { Button } from "./Button";
import { getStatutOuverture } from "@/lib/horaires";
import { JOURS, Pharmacie } from "@/types/pharmacie";

// Même image pour toutes les pharmacies, en attendant une image par pharmacie
const DEFAULT_PHARMACIE_IMAGE = "/pharmacies/default.png";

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
  onShowRoute
}: PharmacieCardProps) => {
  const [showWeek, setShowWeek] = useState(false);
  const { ouverte, creneau } = getStatutOuverture(pharmacie.horaires);

  const infos = [
    {
      key: "horaires",
      Icon: ClipboardClock,
      content: creneau ? (
        <>
          De <span className="text-primary-800">{creneau.ouverture}</span> à{" "}
          <span className="text-error-600">{creneau.fermeture}</span>
        </>
      ) : pharmacie.horaires ? (
        "Fermée aujourd'hui"
      ) : (
        "Horaires non renseignés"
      ),
      onClick: pharmacie.horaires ? () => setShowWeek((v) => !v) : undefined,
      trailing: pharmacie.horaires ? (
        <ChevronDown
          className={`h-4 w-4 transition-transform ${showWeek ? "rotate-180" : ""}`}
        />
      ) : null,
      details:
        showWeek && pharmacie.horaires ? (
          <dl className="mt-3 space-y-1 pl-10 text-sm">
            {JOURS.map((jour) => {
              const c = pharmacie.horaires?.[jour];
              return (
                <div
                  key={jour}
                  className="flex justify-between gap-4"
                >
                  <dt className="capitalize">{jour}</dt>
                  <dd>{c ? `${c.ouverture} - ${c.fermeture}` : "Fermée"}</dd>
                </div>
              );
            })}
          </dl>
        ) : null,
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
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Pharmacie ${pharmacie.nom}`}
      className="absolute inset-0 z-20 flex items-center justify-center px-3"
    >
      {/* Fond : un clic dessus ferme la fiche */}
      <div
        className="absolute inset-0 bg-black/25 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative w-full max-w-105 rounded-xl bg-neutral-50/70 text-primary-950 shadow-lg backdrop-blur-md tablet:max-w-140 desktop:max-w-234">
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
        <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-xl px-4 py-5 tablet:p-6 desktop:p-12">
          <div className="grid grid-cols-1 gap-4 tablet:grid-cols-2 tablet:gap-x-6 desktop:gap-x-12 desktop:gap-y-4">
            {/* <header>, image, <ul>, statut de garde, <Button> : tout reste tel quel */}

            <header className="tablet:col-span-2 desktop:col-span-1 desktop:col-start-1 desktop:row-start-1">
              <p className="text-neutral-600 tablet:text-2xl">Pharmacie</p>
              <div className="flex items-center justify-between gap-2 desktop:flex-col desktop:items-start desktop:gap-4">
                <h2 className="bg-linear-to-r from-secondary-500 to-primary-500 bg-clip-text text-3xl font-medium text-transparent drop-shadow-md tablet:text-4xl desktop:text-5xl desktop:py-2">
                  {pharmacie.nom}
                </h2>
                {true && (
                  <span
                    className={`shrink-0 rounded px-2 py-1 text-sm desktop:text-base font-medium font-barlow uppercase shadow-md ${
                      !ouverte
                        ? "bg-primary-500/60 text-primary-900"
                        : "bg-error-200 text-error-700"
                    }`}
                  >
                    {!ouverte ? "Ouverte" : "Fermée"}
                  </span>
                )}
              </div>
            </header>

            {/* Image */}
            <div className="relative aspect-4/3 overflow-hidden rounded-sm tablet:col-span-2 tablet:aspect-3/2 desktop:col-span-1 desktop:col-start-2 desktop:row-span-3 desktop:row-start-1 desktop:aspect-auto">
              <Image
                src={DEFAULT_PHARMACIE_IMAGE}
                alt=""
                fill
                sizes="(min-width: 1440px) 400px, (min-width: 768px) 520px, 90vw"
                className="object-cover"
              />
            </div>

            {/* Horaires, téléphone, adresse */}
            <ul className="divide-y divide-primary-800/15 rounded-lg border border-neutral-300/60 text-sm tablet:border-0 tablet:text-base desktop:col-start-1 desktop:row-start-2">
              {infos.map(
                ({ key, Icon, content, onClick, trailing, details }) => {
                  const Row = onClick ? "button" : "div";
                  return (
                    <li
                      key={key}
                      className="px-4 py-4 tablet:px-2"
                    >
                      <Row
                        {...(onClick
                          ? { type: "button" as const, onClick }
                          : {})}
                        className={`flex w-full items-center gap-4 rounded-md text-left ${onClick ? "tap hover:opacity-75" : ""}`}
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
            </ul>

            {/* Statut de garde */}
            <div className="flex items-center justify-center gap-2 tablet:flex-col tablet:gap-3 desktop:col-start-1 desktop:row-start-3 desktop:flex-row desktop:justify-start desktop:gap-4 desktop:mt-4 ">
              <div className="hidden tablet:block">
                {isDeGarde ? (
                  <Shield className="h-5 w-5 shrink-0 drop-shadow-shield text-secondary-600 fill-secondary-600 tablet:h-14 tablet:w-14 desktop:h-18 desktop:w-18 " />
                ) : (
                  <ShieldOff className="h-5 w-5 shrink-0 text-error-700 tablet:h-14 tablet:w-14" />
                )}
              </div>
              <div
                className={` flex px-3 py-2 gap-2 text-center text-sm shadow-md tablet:px-6 tablet:py-3 tablet:text-xl desktop:py-2 desktop:max-w-[256px] ${
                  isDeGarde
                    ? "bg-secondary-500/20 text-secondary-900"
                    : "bg-error-300 text-error-700"
                }`}
              >
                <div className="tablet:hidden">
                  {isDeGarde ? (
                    <Shield className="h-5 w-5 shrink-0 drop-shadow-shield text-secondary-600 fill-secondary-600 tablet:h-14 tablet:w-14" />
                  ) : (
                    <ShieldOff className="h-5 w-5 shrink-0 text-error-700 tablet:h-14 tablet:w-14" />
                  )}
                </div>

                {isDeGarde
                  ? "Votre pharmacie est de garde"
                  : "Votre pharmacie n'est pas de garde"}
              </div>
            </div>

            <Button
              variant="gradient"
              icon={<MapPinned className="h-4 w-4" />}
              onClick={onShowRoute} 
              className="tablet:col-span-2 desktop:col-span-2 desktop:col-start-1 desktop:row-start-4 desktop:mx-auto desktop:max-w-lg desktop:mt-8 desktop:h-[56px]"
            >
              Voir l’itinéraire
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
