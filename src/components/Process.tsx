"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { MessagesSquare, CalendarDays, Users, HardHat, Search, CircleCheck, type LucideIcon } from "lucide-react";

type ProcessStep = {
  step: string;
  title: string;
  desc: string;
  Icon: LucideIcon;
};

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Écoute & Analyse du besoin",
    desc: "Échange avec le client pour comprendre son projet, ses contraintes et ses objectifs.",
    Icon: MessagesSquare,
  },
  {
    step: "02",
    title: "Étude & Planification",
    desc: "Définition de l'approche, des moyens à mobiliser et du calendrier d'intervention.",
    Icon: CalendarDays,
  },
  {
    step: "03",
    title: "Organisation",
    desc: "Mobilisation des équipes, des matériaux et des fournitures nécessaires à la réalisation du projet.",
    Icon: Users,
  },
  {
    step: "04",
    title: "Exécution",
    desc: "Réalisation des travaux ou des prestations selon ce qui a été défini avec le client.",
    Icon: HardHat,
  },
  {
    step: "05",
    title: "Suivi & Contrôle",
    desc: "Suivi régulier de l'avancement et vérification de la conformité aux attentes du client.",
    Icon: Search,
  },
  {
    step: "06",
    title: "Livraison",
    desc: "Remise du projet ou des prestations et échange final avec le client.",
    Icon: CircleCheck,
  },
];

// Photo réelle d'un chantier AGB (déjà présente dans la bibliothèque du site)
const PROCESS_PHOTO = {
  src: encodeURI("/Visite du ministre Paul Cedy sur le chantier Barry Diawadou de Matam/WhatsApp Image 2026-10-03 at 13.02.49 (1).webp"),
  alt: "Équipe AGB en casques et gilets de sécurité sur le chantier Barry Diawadou à Matam",
  label: "Sur le terrain",
  caption: "Chantier Barry Diawadou · Matam",
};

const STAGGER_S = 0.06;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function StepCard({ step, index }: { step: ProcessStep; index: number }) {
  const reduceMotion = useReducedMotion();
  const { Icon } = step;

  return (
    <motion.li
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: index * STAGGER_S, ease: EASE_OUT }}
      className="group relative flex h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-[translate,background-color,border-color] duration-300 ease-out hover:border-accent/40 hover:bg-white/[0.07] motion-safe:hover:-translate-y-1 sm:p-6"
    >
      {/* Numéro en filigrane */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-3 right-2 select-none font-oswald text-7xl font-bold leading-none text-white/[0.03] transition-colors duration-300 group-hover:text-accent/[0.08]"
      >
        {step.step}
      </span>

      <div className="relative flex w-full gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent text-dark-section shadow-[0_10px_24px_-10px_rgba(243,189,1,0.8)] transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105 sm:h-14 sm:w-14">
          <Icon aria-hidden="true" strokeWidth={1.7} className="h-6 w-6 sm:h-7 sm:w-7" />
        </span>

        <span aria-hidden="true" className="mt-1 hidden h-12 w-[3px] shrink-0 rounded-full bg-primary sm:block" />

        <div className="min-w-0 flex-1">
          <span className="font-oswald text-sm font-bold tracking-[0.2em] text-accent">
            <span className="sr-only">Étape </span>
            {step.step}
          </span>
          <h3 className="mt-0.5 font-oswald text-base font-bold uppercase tracking-wide text-white sm:text-lg">{step.title}</h3>
          <p className="mt-1.5 font-inter text-sm leading-snug text-white/70">{step.desc}</p>
        </div>
      </div>
    </motion.li>
  );
}

function ProcessPhoto() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="group relative h-full min-h-[320px] overflow-hidden rounded-2xl bg-slate-800 shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)] sm:min-h-[380px]"
    >
      <Image
        src={PROCESS_PHOTO.src}
        alt={PROCESS_PHOTO.alt}
        fill
        sizes="(min-width: 1024px) 34vw, 100vw"
        className="object-cover object-center transition-[scale] duration-700 motion-safe:group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-section via-dark-section/20 to-transparent" />

      {/* Bandes rouge et or en coin */}
      <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-36 w-36 overflow-hidden">
        <span className="absolute left-6 top-[-20%] h-[160%] w-4 -rotate-45 bg-primary" />
        <span className="absolute left-12 top-[-20%] h-[160%] w-4 -rotate-45 bg-accent" />
      </div>

      <figcaption className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-dark-section/85 p-4 text-white backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
        <span className="block font-inter text-[11px] font-bold uppercase tracking-widest text-accent">{PROCESS_PHOTO.label}</span>
        <span className="mt-0.5 block font-oswald text-lg font-bold uppercase tracking-wide">{PROCESS_PHOTO.caption}</span>
      </figcaption>
    </motion.figure>
  );
}

export default function Process() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-dark-section py-16 text-white sm:py-20"
    >
      {/* Arc doré et motif de points discrets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full border-[6px] border-accent/30 border-l-transparent border-t-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-0 h-32 w-56 opacity-60 [background-image:radial-gradient(rgba(243,189,1,0.18)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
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
            <span className="flex items-center gap-3 font-inter text-xs font-bold uppercase tracking-[0.3em] text-accent">
              <span aria-hidden="true" className="flex gap-1">
                <span className="h-[3px] w-8 rounded-full bg-primary sm:w-10" />
                <span className="h-[3px] w-3 rounded-full bg-accent" />
              </span>
              Notre méthode
            </span>
            <h2
              id="process-heading"
              className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-white sm:text-5xl"
            >
              Notre <span className="text-accent">démarche</span>
            </h2>
          </div>
          <p className="max-w-xl font-inter text-base leading-relaxed text-white/75 lg:max-w-md">
            Une approche structurée, de la première écoute jusqu&apos;à la livraison, pour transformer vos besoins en
            réalisations concrètes.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <ProcessPhoto />
          </div>
          <ol className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {PROCESS_STEPS.map((step, index) => (
              <StepCard key={step.step} step={step} index={index} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
