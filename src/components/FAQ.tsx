"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, MessagesSquare, PhoneCall, Plus } from "lucide-react";
import { SITE_PHONE } from "@/lib/site";

type FAQItem = {
  question: string;
  answer: string;
};

const FAQS: readonly FAQItem[] = [
  {
    question: "Qui est African Global Business (AGB) ?",
    answer: "African Global Business (AGB) est une entreprise multisectorielle intervenant notamment dans le BTP, les infrastructures, la logistique, l'import-export, l'imprimerie et les fournitures.",
  },
  {
    question: "Dans quels secteurs AGB intervient-elle ?",
    answer: "AGB intervient dans six secteurs : BTP & Construction, Infrastructures, Fournitures, Imprimerie, Import & Export et Logistique.",
  },
  {
    question: "Où se situe AGB ?",
    answer: "AGB est basée à Concasseur, Commune de Dixinn, Conakry, en Guinée.",
  },
  {
    question: "Quelles réalisations AGB présente-t-elle ?",
    answer: "Dans le secteur BTP & Construction, AGB présente notamment le Collège Damakania et la réhabilitation du Collège et Lycée Général Lansana Conté de Kindia. Retrouvez toutes nos réalisations dans la page dédiée.",
  },
  {
    question: "Comment parler de mon projet avec AGB ?",
    answer: "Vous pouvez nous joindre par téléphone au +224 614 58 56 56 ou utiliser la section « Parler de votre projet » de cette page pour décrire votre besoin.",
  },
  {
    question: "Quelles sont les valeurs d'AGB ?",
    answer: "AGB s'appuie sur trois valeurs : l'intégrité, l'innovation et l'engagement.",
  },
];

const PHONE_DISPLAY = "+224 614 58 56 56";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

type AccordionItemProps = {
  item: FAQItem;
  index: number;
  isOpen: boolean;
  onToggle: () => void;
  idPrefix: string;
};

function AccordionItem({ item, index, isOpen, onToggle, idPrefix }: AccordionItemProps) {
  const reduceMotion = useReducedMotion();
  const buttonId = `${idPrefix}-q${index}`;
  const panelId = `${idPrefix}-a${index}`;
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      className={`overflow-hidden rounded-2xl border bg-white shadow-[0_18px_40px_-28px_rgba(1,28,52,0.35)] transition-[border-color,box-shadow] duration-300 ${
        isOpen ? "border-accent/60 shadow-[0_24px_50px_-28px_rgba(1,28,52,0.5)]" : "border-slate-200/80 hover:border-accent/40"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="group flex w-full cursor-pointer items-center gap-4 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent sm:p-5"
        >
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-oswald text-sm font-bold transition-colors duration-300 ${
              isOpen ? "bg-accent text-dark-section" : "bg-secondary text-white"
            }`}
          >
            {number}
          </span>
          <span
            className={`flex-1 font-oswald text-base font-bold tracking-wide transition-colors sm:text-lg ${
              isOpen ? "text-primary" : "text-dark-section group-hover:text-primary"
            }`}
          >
            {item.question}
          </span>
          <span
            aria-hidden="true"
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,rotate] duration-300 ${
              isOpen ? "rotate-45 bg-primary text-white" : "bg-slate-100 text-secondary group-hover:bg-primary group-hover:text-white"
            }`}
          >
            <Plus className="h-4 w-4" />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduceMotion ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
          >
            <p className="border-t border-slate-100 px-4 pb-5 pt-4 font-inter text-sm leading-relaxed text-slate-600 sm:pl-[4.75rem] sm:pr-6 sm:text-base">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

function ContactCard() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary via-dark-section to-dark-section p-6 text-white shadow-[0_24px_50px_-24px_rgba(1,28,52,0.8)] sm:p-7">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-40 w-40 rounded-full border-[6px] border-accent/40 border-b-transparent border-r-transparent"
      />
      <MessagesSquare aria-hidden="true" strokeWidth={1.5} className="relative h-10 w-10 text-accent" />
      <p className="relative mt-4 font-oswald text-2xl font-bold uppercase leading-tight tracking-wide">
        Une autre <span className="text-accent">question</span> ?
      </p>
      <p className="relative mt-2 font-inter text-sm leading-relaxed text-white/75">
        Notre équipe vous répond directement.
      </p>

      <a
        href={`tel:${SITE_PHONE}`}
        className="relative mt-5 flex w-fit items-center gap-3 font-inter text-base font-semibold text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-dark-section">
          <PhoneCall aria-hidden="true" className="h-5 w-5" />
        </span>
        {PHONE_DISPLAY}
      </a>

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

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const reduceMotion = useReducedMotion();
  const idPrefix = useId();

  const toggle = (index: number) => setOpenIndex((prev) => (prev === index ? null : index));

  return (
    <section id="faq" aria-labelledby="faq-title" className="relative overflow-hidden bg-bg-light py-16 sm:py-20">
      {/* Motif de points discret */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 left-0 h-32 w-56 opacity-60 [background-image:radial-gradient(rgba(10,42,71,0.12)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="lg:col-span-4"
        >
          <div className="lg:sticky lg:top-28">
            <span className="flex items-center gap-3 font-inter text-xs font-bold uppercase tracking-[0.3em] text-primary">
              <span aria-hidden="true" className="flex gap-1">
                <span className="h-[3px] w-8 rounded-full bg-primary sm:w-10" />
                <span className="h-[3px] w-3 rounded-full bg-accent" />
              </span>
              Questions
            </span>
            <h2
              id="faq-title"
              className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-dark-section sm:text-5xl"
            >
              Questions <span className="text-primary">fréquentes</span>
            </h2>
            <p className="mt-4 max-w-md font-inter text-base leading-relaxed text-slate-600">
              Les réponses essentielles sur AGB, ses domaines d&apos;activité et la manière de nous confier votre projet.
            </p>

            <div className="mt-8 hidden lg:block">
              <ContactCard />
            </div>
          </div>
        </motion.div>

        <div className="lg:col-span-8">
          <ul className="space-y-3">
            {FAQS.map((item, index) => (
              <AccordionItem
                key={item.question}
                item={item}
                index={index}
                isOpen={openIndex === index}
                onToggle={() => toggle(index)}
                idPrefix={idPrefix}
              />
            ))}
          </ul>

          <div className="mt-6 lg:hidden">
            <ContactCard />
          </div>
        </div>
      </div>
    </section>
  );
}
