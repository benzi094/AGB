"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ScrollProgressBar from "./ScrollProgressBar";
import Logo from "./Logo";

const NAV_ITEMS = [
  { label: "Accueil", href: "/#home" },
  { label: "À propos", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Actualités", href: "/actualites" },
  { label: "Valeurs", href: "/#team" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const pathname = usePathname();
  const onHome = pathname === "/";
  const isItemActive = (href: string) =>
    href.startsWith("/#") ? onHome && activeSection === href.substring(2) : pathname === href || pathname.startsWith(`${href}/`);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Determine active section based on scroll position
      const sections = NAV_ITEMS.filter((item) => item.href.startsWith("/#")).map((item) => item.href.substring(2));
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 w-full z-40 transition-[padding] duration-300 ${isScrolled ? "pt-2" : "pt-3 md:pt-4"}`}>
      <ScrollProgressBar />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div
          className={`flex items-center justify-between gap-4 rounded-2xl border bg-white/95 backdrop-blur-md px-3 py-2 sm:px-5 transition-shadow duration-300 ${
            isScrolled
              ? "border-slate-200 shadow-[0_14px_36px_-18px_rgba(1,28,52,0.45)]"
              : "border-white/70 shadow-[0_10px_30px_-16px_rgba(1,28,52,0.35)]"
          }`}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="African Global Business - Accueil"
            className="flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Logo className="h-10 w-[96px] md:h-12 md:w-[116px]" />
          </Link>

          {/* Desktop Nav Links */}
          <nav aria-label="Navigation principale" className="hidden xl:flex items-center gap-x-6 2xl:gap-x-8">
            {NAV_ITEMS.map((item) => {
              const isActive = isItemActive(item.href);
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative py-2 font-inter text-[13px] font-semibold uppercase tracking-wider whitespace-nowrap transition-colors ${
                    isActive ? "text-secondary" : "text-dark-section/75 hover:text-secondary"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute -bottom-0.5 left-0 right-0 h-[3px] rounded-full bg-accent"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA Button */}
          <div className="hidden xl:flex items-center">
            <Link
              href="/#quote"
              className="group inline-flex items-center gap-2 bg-accent hover:bg-[#FFCB1F] text-dark-section font-inter text-[13px] font-bold uppercase tracking-wide whitespace-nowrap px-5 py-3 rounded-xl shadow-[0_10px_22px_-10px_rgba(243,189,1,0.9)] transition-[background-color,translate] duration-300 motion-safe:hover:-translate-y-0.5"
            >
              Parler de votre projet
              <ArrowUpRight aria-hidden="true" className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-2">
            <Link
              href="/#quote"
              className="bg-accent hover:bg-[#FFCB1F] text-dark-section font-inter text-xs font-bold uppercase tracking-wide px-3 py-2.5 rounded-xl transition-colors"
            >
              Projet
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="bg-secondary text-white p-2 rounded-xl hover:bg-dark-section transition-colors cursor-pointer"
              aria-label="Ouvrir ou fermer le menu de navigation"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-6 h-6 text-accent" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="xl:hidden mt-2 rounded-2xl border border-slate-200 bg-white shadow-[0_18px_40px_-18px_rgba(1,28,52,0.45)]"
            >
              <nav aria-label="Navigation mobile" className="p-3 space-y-1 max-h-[75vh] overflow-y-auto">
                {NAV_ITEMS.map((item) => {
                  const isActive = isItemActive(item.href);
                  return (
                    <Link
                      key={item.label}
                      onClick={() => setIsOpen(false)}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                      className={`block py-3 px-4 font-inter text-sm font-bold uppercase tracking-wider border-l-4 rounded-lg transition-colors ${
                        isActive
                          ? "bg-slate-50 text-secondary border-accent"
                          : "text-dark-section/80 border-transparent hover:border-accent hover:bg-slate-50 hover:text-secondary"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
