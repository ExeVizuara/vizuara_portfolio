
"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";

const navigation = [
  { label: "Inicio", href: "#inicio" },
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Contacto", href: "#contacto" },
];

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-white/90 backdrop-blur-xl">
      <Container>
        <div className="flex h-[76px] items-center justify-between">
          <Link
            href="#inicio"
            onClick={closeMenu}
            className="text-xl font-bold tracking-tight text-primary"
            aria-label="Web Vizuara - Inicio"
          >
            <span className="font-bold text-black">Web</span><span className="text-accent">Vizuara.</span>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-8 md:flex"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group relative py-2 text-sm font-medium text-muted transition-colors hover:text-primary"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </Link>
            ))}
          </nav>

          <Link
            href="#contacto"
            className="hidden items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-primary-hover md:inline-flex"
          >
            Hablemos
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            onClick={() => setIsMenuOpen((current) => !current)}
            className="flex size-10 items-center justify-center rounded-lg text-primary hover:bg-slate-100 md:hidden"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Navegación móvil"
            className="flex flex-col gap-1 border-t border-border py-4 md:hidden"
          >
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-sm font-medium text-primary transition-colors hover:bg-slate-50"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="#contacto"
              onClick={closeMenu}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-3 text-sm font-medium text-white"
            >
              Hablemos
              <ArrowUpRight size={16} />
            </Link>
          </nav>
        )}
      </Container>
    </header>
  );
}
