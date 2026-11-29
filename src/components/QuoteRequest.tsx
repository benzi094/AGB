"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { Clock, Layers, Mail, MapPin, MessageCircle, Phone, PhoneCall, Send, User } from "lucide-react";
import { buildWhatsAppMessage, buildWhatsAppUrl } from "@/utils/whatsapp";
import { SITE_PHONE } from "@/lib/site";

type FormData = {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  timeline: string;
  message: string;
};

const SECTORS = [
  { value: "btp", label: "BTP & Construction" },
  { value: "infrastructures", label: "Infrastructures" },
  { value: "fournitures", label: "Fournitures" },
  { value: "imprimerie", label: "Imprimerie" },
  { value: "import-export", label: "Import & Export" },
  { value: "logistique", label: "Logistique" },
] as const;

const TIMELINES = ["Urgent", "1 mois", "3 mois", "À définir"] as const;

const INITIAL_FORM: FormData = {
  name: "",
  email: "",
  phone: "",
  projectType: "btp",
  timeline: "À définir",
  message: "",
};

/** Déroulé réel du formulaire : il ouvre WhatsApp avec la demande pré-remplie. */
const STEPS = [
  "Décrivez votre besoin dans le formulaire.",
  "Votre demande s'ouvre dans WhatsApp, prête à être envoyée.",
  "Notre équipe échange avec vous sur votre projet.",
];

const PHONE_DISPLAY = "+224 614 58 56 56";
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

const FIELD_CLASS =
  "w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 font-inter text-sm text-dark-section placeholder:text-slate-400 transition-[border-color,background-color,box-shadow] focus:border-accent focus:bg-white focus:outline-none focus:ring-4 focus:ring-accent/20";

type FieldProps = {
  id: string;
  label: string;
  icon: LucideIcon;
  children: ReactNode;
};

function Field({ id, label, icon: Icon, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-wider text-secondary">
        <Icon aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
        {label}
      </label>
      {children}
    </div>
  );
}

function IntroColumn() {
  return (
    <div>
      <span className="flex items-center gap-3 font-inter text-xs font-bold uppercase tracking-[0.3em] text-accent">
        <span aria-hidden="true" className="flex gap-1">
          <span className="h-[3px] w-8 rounded-full bg-primary sm:w-10" />
          <span className="h-[3px] w-3 rounded-full bg-accent" />
        </span>
        Votre projet
      </span>
      <h2
        id="quote-title"
        className="mt-3 font-oswald text-4xl font-bold normal-case leading-tight tracking-normal text-white sm:text-5xl"
      >
        Parler de votre <span className="text-accent">projet</span>
      </h2>
      <p className="mt-4 max-w-md font-inter text-base leading-relaxed text-white/75">
        Décrivez-nous votre besoin : BTP, infrastructures, logistique, import-export, imprimerie ou fournitures.
        Renseignez le formulaire pour présenter votre projet à African Global Business.
      </p>

      <ol className="mt-8 space-y-4">
        {STEPS.map((step, index) => (
          <li key={step} className="flex items-start gap-4">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent font-oswald text-sm font-bold text-dark-section">
              {index + 1}
            </span>
            <span className="pt-1.5 font-inter text-sm leading-snug text-white/85">{step}</span>
          </li>
        ))}
      </ol>

      <div className="mt-8 space-y-3 border-t border-white/10 pt-6 font-inter text-sm text-white/75">
        <p className="flex items-center gap-3">
          <MapPin aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
          Basée à Concasseur, Commune de Dixinn, Conakry
        </p>
        <a
          href={`tel:${SITE_PHONE}`}
          className="flex w-fit items-center gap-3 font-semibold text-white transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <PhoneCall aria-hidden="true" className="h-5 w-5 shrink-0 text-accent" />
          Ou appelez-nous : {PHONE_DISPLAY}
        </a>
      </div>
    </div>
  );
}

export default function QuoteRequest() {
  const [formData, setFormData] = useState<FormData>(INITIAL_FORM);
  const reduceMotion = useReducedMotion();
  const uid = useId();
  const fieldId = (name: keyof FormData) => `${uid}-${name}`;

  const update = (field: keyof FormData, value: string) => setFormData((prev) => ({ ...prev, [field]: value }));

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const subject = SECTORS.find((s) => s.value === formData.projectType)?.label ?? formData.projectType;
    const text = buildWhatsAppMessage({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      subject,
      message: formData.message,
      timeline: formData.timeline,
    });
    window.location.href = buildWhatsAppUrl(text);
  };

  return (
    <section id="quote" aria-labelledby="quote-title" className="relative overflow-hidden bg-dark-section py-16 text-white sm:py-20">
      {/* Arc doré et motif de points discrets */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full border-[6px] border-accent/30 border-r-transparent border-t-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-0 h-32 w-56 opacity-60 [background-image:radial-gradient(rgba(243,189,1,0.18)_1.5px,transparent_1.5px)] [background-size:18px_18px]"
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, ease: EASE_OUT }}
          className="lg:col-span-5"
        >
          <IntroColumn />
        </motion.div>

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE_OUT }}
          className="relative overflow-hidden rounded-2xl bg-white p-6 text-dark-section shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)] sm:p-8 lg:col-span-7"
        >
          {/* Filet rouge et or en tête du formulaire */}
          <span aria-hidden="true" className="absolute inset-x-0 top-0 flex h-1.5">
            <span className="w-2/3 bg-primary" />
            <span className="w-1/3 bg-accent" />
          </span>

          <form onSubmit={handleSubmit} className="space-y-5" aria-describedby={`${uid}-note`}>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Field id={fieldId("name")} label="Nom complet" icon={User}>
                <input
                  id={fieldId("name")}
                  type="text"
                  required
                  autoComplete="name"
                  value={formData.name}
                  onChange={(e) => update("name", e.target.value)}
                  placeholder="Votre nom"
                  className={FIELD_CLASS}
                />
              </Field>

              <Field id={fieldId("email")} label="Adresse e-mail" icon={Mail}>
                <input
                  id={fieldId("email")}
                  type="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="nom@entreprise.com"
                  className={FIELD_CLASS}
                />
              </Field>

              <Field id={fieldId("phone")} label="Téléphone" icon={Phone}>
                <input
                  id={fieldId("phone")}
                  type="tel"
                  required
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+224 6XX XX XX XX"
                  className={FIELD_CLASS}
                />
              </Field>

              <Field id={fieldId("projectType")} label="Secteur concerné" icon={Layers}>
                <select
                  id={fieldId("projectType")}
                  value={formData.projectType}
                  onChange={(e) => update("projectType", e.target.value)}
                  className={`${FIELD_CLASS} cursor-pointer`}
                >
                  {SECTORS.map((sector) => (
                    <option key={sector.value} value={sector.value}>
                      {sector.label}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <fieldset>
              <legend className="mb-2 flex items-center gap-1.5 font-inter text-xs font-bold uppercase tracking-wider text-secondary">
                <Clock aria-hidden="true" className="h-3.5 w-3.5 text-primary" />
                Délai souhaité
              </legend>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {TIMELINES.map((tier) => {
                  const isSelected = formData.timeline === tier;
                  return (
                    <button
                      key={tier}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => update("timeline", tier)}
                      className={`cursor-pointer rounded-xl border px-3 py-2.5 font-inter text-sm font-semibold transition-[background-color,border-color,color] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/30 ${
                        isSelected
                          ? "border-secondary bg-secondary text-white"
                          : "border-slate-200 bg-slate-50 text-secondary hover:border-accent hover:bg-white"
                      }`}
                    >
                      {tier}
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <Field id={fieldId("message")} label="Votre projet en quelques mots" icon={MessageCircle}>
              <textarea
                id={fieldId("message")}
                required
                rows={4}
                value={formData.message}
                onChange={(e) => update("message", e.target.value)}
                placeholder="Décrivez votre projet : lieu, nature des travaux ou des besoins, délais souhaités..."
                className={`${FIELD_CLASS} resize-none`}
              />
            </Field>

            <button
              type="submit"
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary py-4 font-inter text-sm font-bold uppercase tracking-wider text-white shadow-[0_12px_28px_-12px_rgba(220,1,17,0.8)] transition-[background-color,translate] duration-300 hover:bg-primary-dark motion-safe:hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent/40"
            >
              Envoyer sur WhatsApp
              <Send aria-hidden="true" className="h-4 w-4" />
            </button>
            <p id={`${uid}-note`} className="text-center font-inter text-xs text-slate-500">
              Vous serez redirigé vers WhatsApp pour envoyer votre demande.
            </p>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
