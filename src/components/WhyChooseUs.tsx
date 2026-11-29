"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, HardHat, Layers, PhoneCall } from "lucide-react";
import { CATEGORY_LABELS, PROJECTS, STATUS_LABELS } from "@/data/projects";
import { SITE_PHONE } from "@/lib/site";

type Reason = {
  title: string;
  desc: string;
  icon: LucideIcon;
  href: string;
  linkText: string;
};

const PHONE_DISPLAY = "+224 614 58 56 56";

// Arguments de choix tirés du contenu réel du site : aucun chiffre ni référence inventés.
const REASONS: readonly Reason[] = [
  {
    title: "Un interlocuteur unique",
    desc: "BTP, infrastructures, logistique, import-export, imprimerie et fournitures réunis au sein d'une même entreprise.",
    icon: Layers,
    href: "/#services",
    linkText: "Nos domaines",
  },
  {
    title: "Une expérience en BTP",
    desc: "Collèges, lycée et chantiers de construction menés pour nos clients en Guinée.",
    icon: HardHat,
    href: "/realisations",
    linkText: "Nos réalisations",
  },
  {
    title: "Des projets menés à terme",
    desc: "Collège Damakania, Lycée Lansana Conté, chantier Lambandji : des travaux livrés et achevés.",
    icon: BadgeCheck,
    href: "/realisations",
    linkText: "Voir les projets",
  },
  {
    title: "Un contact direct",
    desc: `Échangez directement avec notre équipe au ${PHONE_DISPLAY}.`,
    icon: PhoneCall,
    href: `tel:${SITE_PHONE}`,
    linkText: "Nous appeler",
  },
];

/** Photo réelle : chantier Lambandji, réalisation terminée. */
const SHOWCASE_SLUG = "chantier-lambandji";
const SHOWCASE = PROJECTS.find((p) => p.slug === SHOWCASE_SLUG);

const STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function ReasonCard({ reason, index }: { reason: Reason; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = reason.icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * STAGGER_S, ease: EASE_OUT }}
      className="group relative flex h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-[0_18px_40px_-24px_rgba(1,28,52,0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:border-accent/50 hover:shadow-[0_28px_50px_-24px_rgba(1,28,52,0.45)] motion-safe:hover:-translate-y-1 sm:p-6"
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-5 -right-4 h-28 w-28 text-secondary/[0.05] transition-[scale] duration-500 group-hover:scale-105"
      />

      <div className="relative flex w-full gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-[0_10px_24px_-10px_rgba(10,42,71,0.7)] transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105 sm:h-14 sm:w-14">
          <Icon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>

        <span aria-hidden="true" className="mt-1 hidden h-12 w-[3px] shrink-0 rounded-full bg-primary sm:block" />

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-oswald text-base font-bold uppercase tracking-wide text-dark-section sm:text-lg">{reason.title}</h3>
          <p className="mt-1.5 font-inter text-sm leading-snug text-slate-600">{reason.desc}</p>

          <Link
            href={reason.href}
            className="mt-auto inline-flex w-fit items-center gap-2.5 rounded-full pt-3 font-inter text-sm font-semibold text-secondary transition-colors hover:text-dark-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
          >
            {reason.linkText}
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white transition-[background-color,color,translate] duration-300 group-hover:bg-accent group-hover:text-dark-section motion-safe:group-hover:translate-x-1">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function ShowcasePhoto() {
  const reduceMotion = useReducedMotion();
  if (!SHOWCASE) return null;

  return (
    <motion.figure
      initial={reduceMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="group relative h-full min-h-[300px] overflow-hidden rounded-2xl bg-dark-section shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] sm:min-h-[360px]"
    >
      <Image
        src={SHOWCASE.cover.src}
        alt={SHOWCASE.cover.alt}
        fill
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="object-cover transition-[scale] duration-700 motion-safe:group-hover:scale-105"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-section via-dark-section/30 to-transparent" />

      {/* Bandes rouge et or en coin */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 overflow-hidden">
        <span className="absolute right-6 top-[-20%] h-[160%] w-4 rotate-45 bg-primary" />
        <span className="absolute right-12 top-[-20%] h-[160%] w-4 rotate-45 bg-accent" />
      </div>

      {/* Bandeau marine superposé */}
      <figcaption className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-xl border border-white/10 bg-dark-section/85 p-4 text-white backdrop-blur-sm sm:inset-x-5 sm:bottom-5">
        <span className="min-w-0">
          <span className="block font-inter text-[11px] font-bold uppercase tracking-widest text-accent">
            {CATEGORY_LABELS[SHOWCASE.category]}
            {SHOWCASE.status && ` · ${STATUS_LABELS[SHOWCASE.status]}`}
          </span>
          <span className="mt-0.5 block font-oswald text-lg font-bold uppercase tracking-wide">{SHOWCASE.title}</span>
        </span>
        <Link
          href={`/realisations?projet=${SHOWCASE.slug}`}
          aria-label={`Voir le projet ${SHOWCASE.title}`}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-[background-color,color] duration-300 hover:bg-accent hover:text-dark-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
        >
          <ArrowRight aria-hidden="true" className="h-5 w-5" />
        </Link>
      </figcaption>
    </motion.figure>
  );
}

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="why-choose-us" aria-labelledby="why-choose-us-title" className="relative overflow-hidden bg-white py-16 sm:py-20">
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
              Nos atouts
            </span>
            <h2
              id="why-choose-us-title"
              className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-dark-section sm:text-5xl"
            >
              Pourquoi nous <span className="text-primary">choisir</span>
            </h2>
          </div>
          <p className="max-w-xl font-inter lg:max-w-md text-base leading-relaxed text-slate-600">
            Chez AGB, l&apos;intégrité, l&apos;innovation et l&apos;engagement guident chacune de nos interventions, quel que
            soit le secteur concerné.
          </p>
        </motion.header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <ShowcasePhoto />
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-7">
            {REASONS.map((reason, index) => (
              <ReasonCard key={reason.title} reason={reason} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
