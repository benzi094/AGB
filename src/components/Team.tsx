"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Handshake, Layers, Lightbulb, MapPin, ShieldCheck } from "lucide-react";

type Item = {
  name: string;
  desc: string;
  icon: LucideIcon;
};

const VALUES: readonly Item[] = [
  {
    name: "Intégrité",
    desc: "Agir avec honnêteté et transparence envers nos clients et nos partenaires.",
    icon: ShieldCheck,
  },
  {
    name: "Innovation",
    desc: "Rechercher des solutions adaptées et des façons de faire améliorées.",
    icon: Lightbulb,
  },
  {
    name: "Engagement",
    desc: "Mener chaque projet avec sérieux et responsabilité.",
    icon: Handshake,
  },
];

const POSITIONING: readonly Item[] = [
  {
    name: "Multisectoriel",
    desc: "BTP, infrastructures, logistique, import-export, imprimerie et fournitures.",
    icon: Layers,
  },
  {
    name: "Conakry",
    desc: "Siège à Concasseur, Commune de Dixinn, Conakry, Guinée.",
    icon: MapPin,
  },
];

const STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ValueCard({ value, index }: { value: Item; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = value.icon;

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * STAGGER_S, ease: EASE_OUT }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(1,28,52,0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:border-accent/50 hover:shadow-[0_28px_50px_-24px_rgba(1,28,52,0.45)] motion-safe:hover:-translate-y-1 sm:p-7"
    >
      {/* Filet rouge et or en tête de carte */}
      <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1">
        <span className="w-2/3 bg-primary" />
        <span className="w-1/3 bg-accent" />
      </span>

      <Icon
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-6 -right-5 h-36 w-36 text-secondary/[0.05] transition-[scale] duration-500 group-hover:scale-105"
      />

      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-secondary text-white shadow-[0_10px_24px_-10px_rgba(10,42,71,0.7)] transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105">
        <Icon aria-hidden="true" strokeWidth={1.6} className="h-7 w-7" />
      </span>

      <span className="mt-5 font-inter text-[11px] font-bold uppercase tracking-[0.25em] text-primary">Valeur</span>
      <h3 className="mt-1 font-oswald text-2xl font-bold uppercase tracking-wide text-dark-section">{value.name}</h3>
      <p className="relative mt-2 font-inter text-sm leading-relaxed text-slate-600">{value.desc}</p>
    </motion.li>
  );
}

function PositioningBand() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
      className="relative mt-6 overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-dark-section to-dark-section p-6 text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] sm:p-8"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 h-48 w-48 rounded-full border-[6px] border-accent/40 border-b-transparent border-r-transparent"
      />

      <div className="relative grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-3">
          <span className="font-inter text-[11px] font-bold uppercase tracking-[0.25em] text-accent">Notre positionnement</span>
          <p className="mt-1 font-oswald text-2xl font-bold uppercase leading-tight tracking-wide">
            Basée en <span className="text-accent">Guinée</span>
          </p>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
          {POSITIONING.map(({ name, desc, icon: Icon }) => (
            <li key={name} className="flex gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-dark-section">
                <Icon aria-hidden="true" strokeWidth={1.7} className="h-6 w-6" />
              </span>
              <span className="border-l-2 border-primary pl-3">
                <span className="block font-oswald text-lg font-bold uppercase tracking-wide">{name}</span>
                <span className="block font-inter text-sm leading-snug text-white/70">{desc}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="lg:col-span-3 lg:text-right">
          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-inter text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(220,1,17,0.8)] transition-[background-color,translate] duration-300 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
          >
            Nous contacter
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="team" aria-labelledby="team-title" className="relative overflow-hidden bg-bg-light py-16 sm:py-20">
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
              Nos valeurs
            </span>
            <h2
              id="team-title"
              className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-dark-section sm:text-5xl"
            >
              Valeurs &amp; <span className="text-primary">positionnement</span>
            </h2>
          </div>
          <p className="max-w-xl font-inter text-base leading-relaxed text-slate-600 lg:max-w-md">
            Intégrité, innovation et engagement : les valeurs qui guident AGB, entreprise multisectorielle basée à Conakry.
          </p>
        </motion.header>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUES.map((value, index) => (
            <ValueCard key={value.name} value={value} index={index} />
          ))}
        </ul>

        <PositioningBand />
      </div>
    </section>
  );
}
