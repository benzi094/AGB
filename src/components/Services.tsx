"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Boxes,
  Building2,
  Construction,
  FileText,
  Handshake,
  HardHat,
  Landmark,
  Package,
  Plane,
  Printer,
  Ship,
  Truck,
  Warehouse,
} from "lucide-react";

type Service = {
  title: string;
  desc: string;
  icon: LucideIcon;
  /** Illustration filigrane affichée en bas à droite de la carte. */
  watermark: LucideIcon;
  tone: "navy" | "gold";
};

// Ordre des domaines identique aux autres sections (atouts, pôles d'activité).
const SERVICES: readonly Service[] = [
  {
    title: "BTP & Construction",
    desc: "Réalisation de projets de construction, de réhabilitation et de travaux, au service des besoins de nos clients.",
    icon: HardHat,
    watermark: Building2,
    tone: "navy",
  },
  {
    title: "Infrastructures",
    desc: "Intervention sur des projets d'infrastructures, en complément de nos activités de construction.",
    icon: Construction,
    watermark: Landmark,
    tone: "gold",
  },
  {
    title: "Fournitures",
    desc: "Fourniture de matériels et de consommables adaptés aux besoins professionnels.",
    icon: Package,
    watermark: Boxes,
    tone: "navy",
  },
  {
    title: "Imprimerie",
    desc: "Services d'impression pour répondre aux besoins des professionnels et des organisations.",
    icon: Printer,
    watermark: FileText,
    tone: "gold",
  },
  {
    title: "Import & Export",
    desc: "Accompagnement dans l'approvisionnement et l'échange de produits et d'équipements.",
    icon: Ship,
    watermark: Plane,
    tone: "navy",
  },
  {
    title: "Logistique",
    desc: "Organisation et suivi de l'acheminement de marchandises et de matériels.",
    icon: Warehouse,
    watermark: Truck,
    tone: "gold",
  },
];

const BANNER_IMAGE = encodeURI(
  "/Visite du ministre Paul Cedy sur le chantier Barry Diawadou de Matam/WhatsApp Image 2026-10-03 at 13.02.47.webp"
);

const CARD_STAGGER_S = 0.08;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const ICON_TONES: Record<Service["tone"], string> = {
  navy: "bg-secondary text-white shadow-[0_10px_24px_-10px_rgba(10,42,71,0.7)]",
  gold: "bg-accent text-dark-section shadow-[0_10px_24px_-10px_rgba(243,189,1,0.8)]",
};

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduceMotion = useReducedMotion();
  const Icon = service.icon;
  const Watermark = service.watermark;

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay: index * CARD_STAGGER_S, ease: EASE_OUT }}
      className="group relative flex h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-[0_18px_40px_-24px_rgba(1,28,52,0.35)] transition-[translate,box-shadow,border-color] duration-300 ease-out hover:border-accent/50 hover:shadow-[0_28px_50px_-24px_rgba(1,28,52,0.45)] motion-safe:hover:-translate-y-1.5 sm:p-7"
    >
      {/* Illustration filigrane */}
      <Watermark
        aria-hidden="true"
        strokeWidth={1}
        className="pointer-events-none absolute -bottom-5 -right-4 h-32 w-32 text-secondary/[0.06] transition-[scale,color] duration-500 group-hover:scale-105 group-hover:text-secondary/[0.1]"
      />

      <div className="relative flex w-full gap-4 sm:gap-5">
        <div
          className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl transition-[rotate,scale] duration-300 motion-safe:group-hover:-rotate-3 motion-safe:group-hover:scale-105 sm:h-16 sm:w-16 ${ICON_TONES[service.tone]}`}
        >
          <Icon aria-hidden="true" strokeWidth={1.6} className="h-7 w-7 sm:h-8 sm:w-8" />
        </div>

        {/* Séparateur doré */}
        <span aria-hidden="true" className="mt-1 hidden h-14 w-[3px] shrink-0 rounded-full bg-accent sm:block" />

        <div className="flex min-w-0 flex-1 flex-col">
          <h3 className="font-oswald text-lg font-bold uppercase tracking-wide text-dark-section sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-2 font-inter text-sm leading-relaxed text-slate-600">{service.desc}</p>

          <Link
            href="/#quote"
            aria-label={`En savoir plus sur ${service.title}`}
            className="mt-auto inline-flex w-fit items-center gap-2.5 rounded-full pt-5 font-inter text-sm font-semibold text-secondary transition-colors hover:text-dark-section focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4"
          >
            En savoir plus
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary text-white transition-[background-color,color,translate] duration-300 group-hover:bg-accent group-hover:text-dark-section motion-safe:group-hover:translate-x-1">
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}

function ContactCard() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-dark-section to-dark-section p-7 text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] sm:col-span-2 sm:p-9 lg:col-span-3 lg:px-12"
    >
      {/* Arc doré et silhouette de chantier en filigrane */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -top-16 h-40 w-40 rotate-45 rounded-full border-[6px] border-accent/80 border-b-transparent border-r-transparent"
      />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 flex items-end gap-1 text-white/[0.07]">
        <Building2 strokeWidth={1} className="-mb-2 hidden h-28 w-28 sm:block" />
        <Construction strokeWidth={1} className="-mb-3 h-40 w-40" />
      </div>

      <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:gap-8">
        <div className="flex items-center gap-8">
          <Handshake
            aria-hidden="true"
            strokeWidth={1.4}
            className="h-14 w-14 shrink-0 text-white transition-[scale] duration-500 motion-safe:group-hover:scale-110 sm:h-16 sm:w-16"
          />
          <span aria-hidden="true" className="hidden h-20 w-[3px] rounded-full bg-accent md:block" />
        </div>

        <div className="flex-1">
          <h3 className="font-oswald text-2xl font-bold normal-case leading-tight tracking-wide text-white sm:text-3xl">
            Ensemble, construisons <span className="text-accent">vos ambitions</span>
          </h3>
          <p className="mt-2 max-w-xl font-inter text-sm leading-relaxed text-white/75 sm:text-base">
            AGB, votre partenaire de confiance pour un développement durable.
          </p>
        </div>

        <Link
          href="/#contact"
          className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 font-inter text-sm font-bold text-dark-section shadow-[0_10px_24px_-10px_rgba(243,189,1,0.9)] transition-[background-color,translate] duration-300 hover:bg-[#FFCB1F] motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
        >
          Contactez-nous
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </motion.article>
  );
}

function ServicesBanner() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative overflow-hidden bg-dark-section pb-36 pt-28 text-white sm:pb-40 md:pt-32 lg:pb-48">
      {/* Photographie : plein fond sur mobile, moitié droite sur grand écran */}
      <div className="absolute inset-0 lg:left-[38%]">
        <Image
          src={BANNER_IMAGE}
          alt=""
          fill
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover object-[center_30%]"
        />
      </div>

      {/* Dégradés bleu marine pour la lisibilité */}
      <div aria-hidden="true" className="absolute inset-0 bg-dark-section/80 lg:hidden" />
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-gradient-to-r from-dark-section from-[38%] via-dark-section/80 via-[52%] to-secondary/45 lg:block"
      />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-dark-section/90 via-transparent to-dark-section/50" />

      {/* Courbe dorée décorative */}
      <svg
        aria-hidden="true"
        viewBox="0 0 400 300"
        fill="none"
        className="pointer-events-none absolute -right-10 top-24 hidden h-[340px] w-[420px] lg:block"
      >
        <path d="M30 290 C 140 280, 170 120, 260 110 S 380 40, 400 0" stroke="#F3BD01" strokeWidth="2.5" strokeLinecap="round" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="max-w-2xl"
        >
          <span className="flex items-center gap-4 font-inter text-xs font-bold uppercase tracking-[0.3em] text-accent">
            <span aria-hidden="true" className="h-[3px] w-12 rounded-full bg-accent sm:w-16" />
            Nos domaines
          </span>
          <h2
            id="services-title"
            className="mt-4 font-oswald text-5xl font-bold normal-case leading-[1.05] tracking-normal text-white sm:text-6xl lg:text-7xl"
          >
            Nos <span className="text-accent">Services</span>
          </h2>
          <p className="mt-5 max-w-xl font-inter text-base leading-relaxed text-white/85 sm:text-lg">
            AGB intervient dans plusieurs secteurs d&apos;activité pour répondre aux besoins de ses clients.
          </p>
          <span aria-hidden="true" className="mt-7 block h-[3px] w-24 rounded-full bg-accent" />
        </motion.div>
      </div>

      {/* Vague de transition vers le fond clair */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-16 w-full text-bg-light sm:h-24"
      >
        <path d="M0 120 L0 70 C 360 120, 900 120, 1440 20 L1440 120 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative overflow-hidden bg-bg-light pb-24">
      <ServicesBanner />

      {/* Motif de points discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 left-0 h-32 w-56 opacity-60 [background-image:radial-gradient(rgba(10,42,71,0.12)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
      />

      <div className="relative z-10 mx-auto -mt-24 max-w-7xl px-4 sm:-mt-28 sm:px-6 lg:-mt-32 lg:px-8">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
          <ContactCard />
        </div>
      </div>
    </section>
  );
}
