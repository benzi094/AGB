import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight, Clock, Mail, MapPin, PhoneCall } from "lucide-react";
import Logo from "./Logo";
import { FEATURED_PROJECTS } from "@/data/projects";
import { SITE_EMAIL, SITE_PHONE, SOCIAL_LINKS } from "@/lib/site";

type SocialName = (typeof SOCIAL_LINKS)[number]["name"];

const PHONE_DISPLAY = "+224 614 58 56 56";
const ADDRESS = "Concasseur, Commune de Dixinn, Conakry, Guinée";
const HOURS = "Lundi – vendredi : 8h30 – 16h30";
const MAPS_URL = "https://maps.app.goo.gl/7o3p2nPGrarHjega7";

const NAV_LINKS = [
  { label: "Accueil", href: "/#home" },
  { label: "À propos", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/#contact" },
];

const SERVICES = ["BTP & Construction", "Infrastructures", "Fournitures", "Imprimerie", "Import & Export", "Logistique"];

const SOCIAL_ICONS: Record<SocialName, ReactNode> = {
  Facebook: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3z" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  ),
  TikTok: (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z" />
    </svg>
  ),
};

const LINK_CLASS =
  "font-inter text-sm text-white/70 transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent";

function ColumnTitle({ children }: { children: ReactNode }) {
  return (
    <h3 className="mb-4 flex items-center gap-2 font-oswald text-base font-bold uppercase tracking-wider text-white">
      <span aria-hidden="true" className="h-[3px] w-5 rounded-full bg-primary" />
      {children}
    </h3>
  );
}

function CtaBand() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary to-dark-section p-6 ring-1 ring-white/10 sm:p-8">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full border-[6px] border-accent/40 border-b-transparent border-r-transparent"
      />
      <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <p className="font-oswald text-2xl font-bold uppercase leading-tight tracking-wide sm:text-3xl">
          Un projet ? <span className="text-accent">Parlons-en</span>
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href={`tel:${SITE_PHONE}`}
            className="inline-flex items-center gap-2 font-inter text-sm font-semibold text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <PhoneCall aria-hidden="true" className="h-4 w-4 text-accent" />
            {PHONE_DISPLAY}
          </a>
          <Link
            href="/#quote"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 font-inter text-sm font-bold text-white shadow-[0_10px_24px_-10px_rgba(220,1,17,0.8)] transition-colors hover:bg-primary-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-dark-section"
          >
            Parler de votre projet
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function BrandColumn() {
  return (
    <div>
      <div className="w-fit rounded-xl bg-white px-3 py-1.5">
        <Logo className="h-12 w-[116px]" />
      </div>
      <p className="mt-4 max-w-xs font-inter text-sm leading-relaxed text-white/65">
        Entreprise multisectorielle basée à Conakry : BTP, infrastructures, logistique, import-export, imprimerie et
        fournitures.
      </p>
      <ul className="mt-5 flex gap-3">
        {SOCIAL_LINKS.map((social) => (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${social.name} African Global Business`}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/[0.06] text-white/80 ring-1 ring-white/10 transition-colors hover:bg-primary hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {SOCIAL_ICONS[social.name]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ContactList() {
  return (
    <ul className="space-y-3 font-inter text-sm text-white/70">
      <li>
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className={`flex items-start gap-3 ${LINK_CLASS}`}>
          <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
          {ADDRESS}
        </a>
      </li>
      <li>
        <a href={`tel:${SITE_PHONE}`} className={`flex items-center gap-3 ${LINK_CLASS}`}>
          <PhoneCall aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
          {PHONE_DISPLAY}
        </a>
      </li>
      <li>
        <a href={`mailto:${SITE_EMAIL}`} className={`flex items-center gap-3 [overflow-wrap:anywhere] ${LINK_CLASS}`}>
          <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
          {SITE_EMAIL}
        </a>
      </li>
      <li className="flex items-center gap-3">
        <Clock aria-hidden="true" className="h-4 w-4 shrink-0 text-accent" />
        {HOURS}
      </li>
    </ul>
  );
}

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-dark-section text-white">
      {/* Filet rouge et or */}
      <span aria-hidden="true" className="flex h-1.5">
        <span className="w-2/3 bg-primary" />
        <span className="w-1/3 bg-accent" />
      </span>

      <div className="relative mx-auto max-w-7xl px-4 pb-8 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <CtaBand />

        <div className="mt-10 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <BrandColumn />
          </div>

          {/* Navigation : liens compacts sur mobile */}
          <nav aria-label="Navigation du pied de page" className="lg:col-span-2">
            <ColumnTitle>Navigation</ColumnTitle>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:grid-cols-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={LINK_CLASS}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Listes détaillées masquées sur mobile pour alléger le pied de page */}
          <div className="hidden lg:col-span-3 lg:block">
            <ColumnTitle>Nos services</ColumnTitle>
            <ul className="space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service}>
                  <Link href="/#services" className={LINK_CLASS}>
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sm:col-span-1 lg:col-span-3">
            <ColumnTitle>Contact</ColumnTitle>
            <ContactList />
          </div>
        </div>

        <div className="mt-8 hidden border-t border-white/10 pt-6 lg:block">
          <p className="font-inter text-xs font-bold uppercase tracking-widest text-accent">Réalisations à la une</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {FEATURED_PROJECTS.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/realisations?projet=${project.slug}`}
                  className="inline-block rounded-full bg-white/[0.06] px-3 py-1.5 font-inter text-xs text-white/75 ring-1 ring-white/10 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center font-inter text-xs text-white/45 sm:flex-row sm:justify-between sm:text-left">
          <p>© {currentYear} African Global Business. Tous droits réservés.</p>
          <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            <li>
              <a href="#" className="transition-colors hover:text-accent">Politique de confidentialité</a>
            </li>
            <li>
              <a href="#" className="transition-colors hover:text-accent">Conditions d&apos;utilisation</a>
            </li>
            <li>
              <a href="/sitemap.xml" className="transition-colors hover:text-accent">Plan du site</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
