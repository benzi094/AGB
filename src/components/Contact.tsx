"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Clock, ExternalLink, Mail, MapPin, PhoneCall } from "lucide-react";
import { SITE_EMAIL, SITE_PHONE } from "@/lib/site";

const ADDRESS = "Concasseur, Commune de Dixinn, Conakry, Guinée";
const HOURS = "Lundi – vendredi : 8h30 – 16h30";
const PHONE_DISPLAY = "+224 614 58 56 56";
const MAPS_URL = "https://maps.app.goo.gl/7o3p2nPGrarHjega7";
const MAPS_EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.814093957212!2d-13.649724752701912!3d9.56992745804862!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xf1cd6909302bf57%3A0x6b5f51ab7a241b6b!2sH992%2BR9V%2C%20Unnamed%20Road%2C%20Conakry%2C%20Guin%C3%A9e!5e0!3m2!1sfr!2s!4v1790952663420!5m2!1sfr!2s";

const STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type InfoCardProps = {
  icon: LucideIcon;
  label: string;
  index: number;
  children: ReactNode;
};

function InfoCard({ icon: Icon, label, index, children }: InfoCardProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * STAGGER_S, ease: EASE_OUT }}
      className="group relative flex gap-4 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_40px_-24px_rgba(1,28,52,0.35)] transition-[border-color,box-shadow] duration-300 hover:border-accent/50 hover:shadow-[0_28px_50px_-24px_rgba(1,28,52,0.45)]"
    >
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-[0_10px_24px_-10px_rgba(10,42,71,0.7)] transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105">
        <Icon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6" />
      </span>
      <span aria-hidden="true" className="mt-1 h-10 w-[3px] shrink-0 rounded-full bg-primary" />
      <div className="min-w-0 flex-1">
        <h3 className="font-oswald text-base font-bold uppercase tracking-wide text-dark-section">{label}</h3>
        <div className="mt-1 font-inter text-sm leading-relaxed text-slate-600">{children}</div>
      </div>
    </motion.li>
  );
}

function ProjectBand() {
  return (
    <div className="relative mt-5 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-dark-section to-dark-section p-6 text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)]">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full border-[6px] border-accent/40 border-b-transparent border-r-transparent"
      />
      <p className="relative font-oswald text-2xl font-bold uppercase leading-tight tracking-wide">
        Parlez de votre <span className="text-accent">projet</span>
      </p>
      <p className="relative mt-2 font-inter text-sm leading-relaxed text-white/75">
        Contactez-nous pour échanger sur votre besoin en BTP, infrastructures, logistique, import-export, imprimerie ou
        fournitures.
      </p>
      <Link
        href="/#quote"
        className="relative mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-inter text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(220,1,17,0.8)] transition-[background-color,translate] duration-300 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
      >
        Parler de votre projet
        <ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Link>
    </div>
  );
}

function MapPanel() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
      className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-200 shadow-[0_24px_50px_-24px_rgba(1,28,52,0.6)] lg:min-h-[520px]"
    >
      <iframe
        title="Localisation d'AGB sur Google Maps"
        src={MAPS_EMBED_URL}
        className="absolute inset-0 h-full w-full border-0"
        allowFullScreen
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
      />

      {/* Bandeau marine superposé avec lien vers Google Maps */}
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-dark-section/90 p-4 text-white shadow-lg backdrop-blur-sm transition-colors hover:border-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:inset-x-auto sm:left-5 sm:max-w-sm"
      >
        <span className="min-w-0">
          <span className="block font-inter text-[11px] font-bold uppercase tracking-widest text-accent">Siège AGB</span>
          <span className="mt-0.5 block font-inter text-sm text-white/85">Concasseur, Commune de Dixinn, Conakry</span>
        </span>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary transition-colors group-hover:bg-accent group-hover:text-dark-section">
          <ExternalLink aria-hidden="true" className="h-4 w-4" />
          <span className="sr-only">Ouvrir dans Google Maps (nouvel onglet)</span>
        </span>
      </a>
    </motion.div>
  );
}

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden bg-bg-light py-16 sm:py-20">
      {/* Motif de points discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-32 w-56 opacity-60 [background-image:radial-gradient(rgba(10,42,71,0.12)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.header
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"
        >
          <div>
            <span className="flex items-center gap-3 font-inter text-xs font-bold uppercase tracking-[0.3em] text-primary">
              <span aria-hidden="true" className="flex gap-1">
                <span className="h-[3px] w-8 rounded-full bg-primary sm:w-10" />
                <span className="h-[3px] w-3 rounded-full bg-accent" />
              </span>
              Nous trouver
            </span>
            <h2
              id="contact-title"
              className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-dark-section sm:text-5xl"
            >
              Nous <span className="text-primary">contacter</span>
            </h2>
          </div>
          <p className="max-w-xl font-inter text-base leading-relaxed text-slate-600 lg:max-w-md">
            BTP &amp; Construction, Infrastructures, Fournitures, Imprimerie, Import &amp; Export et Logistique : notre
            équipe vous accueille à Conakry.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <InfoCard icon={MapPin} label="Siège" index={0}>
                <p>{ADDRESS}</p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-1 font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Voir sur Google Maps
                  <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
                </a>
              </InfoCard>
              <InfoCard icon={Clock} label="Horaires" index={1}>
                <p>{HOURS}</p>
              </InfoCard>
              <InfoCard icon={PhoneCall} label="Téléphone" index={2}>
                <a
                  href={`tel:${SITE_PHONE}`}
                  className="font-semibold text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {PHONE_DISPLAY}
                </a>
              </InfoCard>
              <InfoCard icon={Mail} label="E-mail" index={3}>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="break-words text-[13px] font-semibold text-primary sm:text-sm hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {SITE_EMAIL}
                </a>
              </InfoCard>
            </ul>

            <ProjectBand />
          </div>

          <div className="lg:col-span-7">
            <MapPanel />
          </div>
        </div>
      </div>
    </section>
  );
}
