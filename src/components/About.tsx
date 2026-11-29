"use client";

import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, BadgeCheck, Building2, Handshake, MapPin, Quote } from "lucide-react";
import { CATEGORY_LABELS, PROJECTS, STATUS_LABELS, type Project } from "@/data/projects";

type Highlight = {
  title: string;
  desc: string;
  icon: LucideIcon;
  href: string;
  linkLabel: string;
};

// Informations réelles de l'entreprise (cf. Services, Valeurs, Contact) : aucun chiffre inventé.
const HIGHLIGHTS: readonly Highlight[] = [
  {
    title: "6 domaines d'activité",
    desc: "BTP, infrastructures, logistique, import-export, imprimerie et fournitures.",
    icon: Building2,
    href: "/#services",
    linkLabel: "Découvrir nos domaines d'activité",
  },
  {
    title: "Basée à Conakry",
    desc: "Siège à Dixinn, Conakry. Chantiers à Conakry et Kindia.",
    icon: MapPin,
    href: "/#contact",
    linkLabel: "Voir nos coordonnées",
  },
  {
    title: "Nos valeurs",
    desc: "Intégrité, innovation et engagement au quotidien.",
    icon: Handshake,
    href: "/#team",
    linkLabel: "Découvrir nos valeurs",
  },
  {
    title: "Notre engagement",
    desc: "Sérieux et responsabilité sur chaque projet.",
    icon: BadgeCheck,
    href: "/#quote",
    linkLabel: "Parler de votre projet",
  },
];

/** Nombre de réalisations affichées dans le panneau. */
const SHOWCASE_COUNT = 4;

/** Premières réalisations, dans l'ordre exact de la page Réalisations (`PROJECTS` est déjà trié). */
const SHOWCASE: Project[] = PROJECTS.slice(0, SHOWCASE_COUNT);

const BANNER_IMAGE = encodeURI("/Chantier Nongo/WhatsApp Image 2026-11-26 at 10.31.31 (2).webp");

const DIRECTOR = {
  name: "Mamadou Camara",
  role: "Directeur Général AGB",
  photo: "/direction-portrait.webp",
  message:
    "« Le développement durable d’une nation repose sur des actions concrètes et des partenaires de confiance. Chez AGB, nous croyons que chaque projet est une opportunité de bâtir un avenir solide, où infrastructures, logistique et services s’unissent pour transformer la Guinée et l’Afrique. »",
};

const STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

function Eyebrow({ children, isLight = false }: { children: ReactNode; isLight?: boolean }) {
  return (
    <span
      className={`flex items-center gap-3 font-inter text-xs font-bold uppercase tracking-[0.3em] ${isLight ? "text-accent" : "text-secondary"}`}
    >
      <span aria-hidden="true" className="flex gap-1">
        <span className="h-[3px] w-8 rounded-full bg-primary sm:w-10" />
        <span className="h-[3px] w-3 rounded-full bg-accent" />
      </span>
      {children}
    </span>
  );
}

function AboutBanner() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-dark-section pb-24 pt-24 text-white sm:pb-28 md:pt-28">
      {/* Photographie réelle (chantier Nongo) : plein fond sur mobile, moitié droite sur grand écran */}
      <div className="absolute inset-0 lg:left-[40%]">
        <Image
          src={BANNER_IMAGE}
          alt=""
          fill
          sizes="(min-width: 1024px) 60vw, 100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Dégradés bleu marine pour la lisibilité */}
      <div aria-hidden="true" className="absolute inset-0 bg-dark-section/80 lg:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-dark-section from-[40%] via-dark-section/75 via-[55%] to-secondary/30 lg:block"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-section/90 via-transparent to-dark-section/50" />

      {/* Bandes rouge et or en angle */}
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-0 hidden h-full w-72 lg:block">
        <span className="absolute right-28 top-[-10%] h-[130%] w-6 rotate-[28deg] bg-primary/90" />
        <span className="absolute right-16 top-[-10%] h-[130%] w-6 rotate-[28deg] bg-accent/90" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <h2 id="about-title">
            <Eyebrow isLight>À propos d&apos;AGB</Eyebrow>
          </h2>
          <p className="mt-4 max-w-xl font-inter text-base leading-relaxed text-white/85 sm:text-lg">
            African Global Business (AGB) est une entreprise multisectorielle basée à Conakry, qui accompagne ses clients
            dans le BTP, les infrastructures, la logistique, l&apos;import-export, l&apos;imprimerie et les fournitures.
          </p>
        </motion.div>
      </div>

      {/* Vague de transition vers le fond clair */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-10 w-full text-bg-light sm:h-14"
      >
        <path d="M0 120 L0 40 C 480 120, 1000 110, 1440 30 L1440 120 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

function HighlightCard({ item, index }: { item: Highlight; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = item.icon;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * STAGGER_S, ease: EASE_OUT }}
      className="group relative flex h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(1,28,52,0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:border-accent/50 hover:shadow-[0_28px_50px_-24px_rgba(1,28,52,0.45)] motion-safe:hover:-translate-y-1 sm:p-6"
    >
      <Icon
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-5 -right-4 h-28 w-28 text-secondary/[0.05] transition-[scale] duration-500 group-hover:scale-105"
      />

      <div className="relative flex w-full gap-4 sm:gap-5">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary text-white shadow-[0_10px_24px_-10px_rgba(10,42,71,0.7)] transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105 sm:h-14 sm:w-14">
          <Icon aria-hidden="true" strokeWidth={1.6} className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>

        {/* Séparateur rouge */}
        <span aria-hidden="true" className="mt-1 hidden h-12 w-[3px] shrink-0 rounded-full bg-primary sm:block" />

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-oswald text-base font-bold uppercase tracking-wide text-dark-section sm:text-lg">{item.title}</h3>
          <p className="mt-1.5 font-inter text-sm leading-snug text-slate-600">{item.desc}</p>

          <Link
            href={item.href}
            aria-label={item.linkLabel}
            className="mt-auto inline-flex w-fit items-center gap-2.5 rounded-full pt-3 font-inter text-sm font-semibold text-secondary transition-colors hover:text-dark-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
          >
            En savoir plus
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-white transition-[background-color,color,translate] duration-300 group-hover:bg-accent group-hover:text-dark-section motion-safe:group-hover:translate-x-1">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function ShowcaseItem({ project }: { project: Project }) {
  return (
    <li>
      <Link
        href={`/realisations?projet=${project.slug}`}
        className="group flex items-center gap-3 rounded-xl p-1.5 transition-colors hover:bg-white/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <div className="relative h-14 w-20 shrink-0 overflow-hidden rounded-lg bg-slate-800 sm:w-24">
          <Image
            src={project.cover.src}
            alt=""
            fill
            sizes="96px"
            className="object-cover transition-[scale] duration-500 motion-safe:group-hover:scale-110"
          />
          {project.status && (
            <span className="absolute bottom-1 left-1 rounded bg-dark-section/85 px-1.5 py-px font-inter text-[10px] font-semibold leading-tight text-white">
              {STATUS_LABELS[project.status]}
            </span>
          )}
        </div>
        <div className="min-w-0 flex-1 border-l-2 border-accent/70 pl-3">
          <span className="block font-inter text-[11px] font-bold uppercase tracking-widest text-accent">
            {CATEGORY_LABELS[project.category]}
          </span>
          <h4 className="font-oswald text-[15px] font-bold leading-snug text-white transition-colors group-hover:text-accent">
            {project.title}
          </h4>
          {project.description && (
            <p className="mt-0.5 line-clamp-1 font-inter text-xs lg:hidden leading-relaxed text-white/65">{project.description}</p>
          )}
        </div>
      </Link>
    </li>
  );
}

function ShowcasePanel() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.aside
      aria-labelledby="about-realisations-title"
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
      className="relative h-full overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-dark-section to-dark-section p-6 text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] sm:p-6"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -right-20 h-40 w-40 rounded-full border-[6px] border-accent/50 border-b-transparent border-r-transparent"
      />

      <div className="relative">
        <Eyebrow isLight>
          <span id="about-realisations-title">Nos réalisations</span>
        </Eyebrow>

        <ul className="mt-4 grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
          {SHOWCASE.map((project) => (
            <ShowcaseItem key={project.slug} project={project} />
          ))}
        </ul>

        <Link
          href="/realisations"
          className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-inter text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(220,1,17,0.8)] transition-[background-color,translate] duration-300 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
        >
          Découvrir nos réalisations
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </motion.aside>
  );
}

function DirectorMessage() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: EASE_OUT }}
      className="mt-6 grid grid-cols-1 overflow-hidden rounded-2xl bg-dark-section text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] lg:grid-cols-12"
    >
      {/* Photographie du Directeur général (inchangée, simplement cadrée) */}
      <div className="relative aspect-[1350/830] overflow-hidden bg-slate-100 sm:aspect-[2/1] lg:col-span-5 lg:aspect-auto lg:min-h-[300px] lg:[clip-path:polygon(0_0,100%_0,88%_100%,0_100%)]">
        <Image
          src={DIRECTOR.photo}
          alt={`${DIRECTOR.name}, ${DIRECTOR.role}`}
          fill
          sizes="(min-width: 1024px) 42vw, 100vw"
          className="object-cover object-[50%_20%]"
        />
        {/* Bandes rouge et or en coin */}
        <div aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 overflow-hidden">
          <span className="absolute left-6 top-[-20%] h-[160%] w-5 -rotate-45 bg-primary" />
          <span className="absolute left-14 top-[-20%] h-[160%] w-5 -rotate-45 bg-accent" />
        </div>
      </div>

      <figure className="relative flex flex-col justify-center p-6 sm:p-8 lg:col-span-7 lg:py-8 lg:pl-6 lg:pr-10">
        {/* Motif de points discret */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-6 right-6 h-28 w-40 opacity-50 [background-image:radial-gradient(rgba(243,189,1,0.35)_1.5px,transparent_1.5px)] [background-size:14px_14px]"
        />

        <Eyebrow isLight>Message de la direction</Eyebrow>
        <h3 className="mt-3 font-oswald text-2xl font-bold normal-case leading-tight tracking-normal text-white sm:text-3xl">
          Bâtir ensemble un <span className="text-accent">avenir durable</span>
        </h3>

        <div className="relative mt-4">
          <Quote aria-hidden="true" className="absolute left-0 top-0.5 h-5 w-5 text-accent" />
          <blockquote className="relative pl-8 font-inter text-sm leading-relaxed text-white/85 md:text-base">
            {DIRECTOR.message}
          </blockquote>
        </div>

        <figcaption className="relative mt-5 flex items-stretch gap-4">
          <span aria-hidden="true" className="w-[3px] rounded-full bg-accent" />
          <span>
            <span className="block font-oswald text-xl font-bold uppercase tracking-wider text-white">{DIRECTOR.name}</span>
            <span className="font-inter text-xs font-bold uppercase tracking-widest text-accent">{DIRECTOR.role}</span>
          </span>
        </figcaption>
      </figure>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden bg-bg-light pb-16 sm:pb-20">
      <AboutBanner />

      <div className="relative z-10 mx-auto -mt-14 max-w-7xl px-4 sm:-mt-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8 lg:h-full">
            {HIGHLIGHTS.map((item, index) => (
              <HighlightCard key={item.title} item={item} index={index} />
            ))}
          </div>
          <div className="lg:col-span-4">
            <ShowcasePanel />
          </div>
        </div>

        <DirectorMessage />
      </div>
    </section>
  );
}
