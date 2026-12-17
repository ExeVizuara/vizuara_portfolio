
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  MapPin,
  Layers3,
  Smartphone,
  Globe2,
  Code2,
  CarFront,
  CreditCard,
  Building2,
  GitBranch,
  FileText,
} from "lucide-react";

import { Header } from "@/components/layout/header";
import { ProjectGallery } from "@/components/projects/project-gallery";
import { Container } from "@/components/ui/container";

const technologies = [
  "JavaScript",
  "TypeScript",
  "Flutter",
  "React",
  "Next.js",
  "Vue",
  "Node.js",
  "Express",
  "Sequelize",
  "MySQL",
  "AWS",
  "Google Cloud",
];

const CURRENT_YEAR = 2026;

export default function Home() {
  return (
    <>
      <Header />

      <main className="flex-1">
        {/* HERO */}

        <section
          id="inicio"
          className="relative isolate overflow-hidden bg-[#f8fafc]"
        >
          {/* Background */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute -right-40 -top-40 size-[600px] rounded-full bg-blue-100/60 blur-[110px]" />
            <div className="absolute -bottom-40 -left-40 size-[450px] rounded-full bg-sky-100/50 blur-[100px]" />
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#94a3b8_1px,transparent_1px),linear-gradient(to_bottom,#94a3b8_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.07]" />
          </div>

          <Container>
            <div className="relative grid min-h-[650px] items-center gap-16 py-18 lg:grid-cols-[1.15fr_0.85fr]">

              {/* LEFT CONTENT */}
              <div className="max-w-3xl">

                {/* Availability */}
                <div className="mb-9 inline-flex items-center gap-2.5 rounded-full border border-emerald-200/80 bg-white/80 px-4 py-2 shadow-sm shadow-emerald-900/5">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-[11px] font-bold tracking-[0.13em] text-emerald-700">
                    DISPONIBLE PARA NUEVOS PROYECTOS
                  </span>
                </div>

                {/* Professional title */}
                <div className="mb-6">
                  <p className="text-sm font-bold uppercase tracking-[0.22em] text-accent">
                    Full Stack Developer
                  </p>
                </div>

                {/* Main heading */}
                <h1 className="hero-enter text-5xl leading-[1.08] font-bold tracking-[-0.045em] text-primary sm:text-6xl lg:text-[76px]">
                  Creo software
                  <br />
                  que resuelve
                  <br />
                  <span className="relative inline-block text-accent">
                    problemas reales.
                    <span className="absolute -bottom-1 left-0 h-[5px] w-[75%] rounded-full bg-accent/20" />
                  </span>
                </h1>

                {/* Description */}
                <p className="hero-enter hero-enter-delayed mt-9 max-w-[590px] text-base leading-8 text-slate-600 sm:text-lg">
                  Soy Exequiel, desarrollador Full Stack enfocado en crear
                  aplicaciones web y móviles, desarrollar soluciones backend
                  e integrar servicios e infraestructura cloud.
                  Me interesa transformar ideas en productos digitales
                  funcionales, escalables y preparados para crecer.
                </p>

                {/* Main actions */}
                <div className="hero-enter hero-enter-later mt-10 flex flex-wrap gap-3">
                  <Link
                    href="#proyectos"
                    className="group inline-flex h-[52px] items-center gap-3 rounded-xl bg-primary px-6 text-sm font-bold text-white shadow-lg shadow-blue-950/15 transition-all duration-300 hover:-translate-y-1 hover:bg-primary-hover hover:shadow-xl"
                  >
                    Ver proyectos
                    <ArrowRight
                      size={18}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="#contacto"
                    className="inline-flex h-[52px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 text-sm font-bold text-primary shadow-sm transition-all hover:-translate-y-1 hover:border-blue-200 hover:bg-blue-50/50"
                  >
                    <FileText size={17} />
                    Solicitar CV
                  </Link>
                </div>

                {/* Social and location */}
                <div className="mt-12 flex flex-wrap items-center gap-5 border-t border-slate-200/80 pt-7">

                  <a
                    href="https://github.com/exevizuara"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-primary"
                  >
                    <GitBranch size={18} />
                    GitHub
                  </a>

                  <a
                    href="https://linkedin.com/in/exevizuara"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-primary"
                  >
                    <BriefcaseBusiness size={18} />
                    LinkedIn
                  </a>

                  <span className="hidden h-5 w-px bg-slate-200 sm:block" />

                  <span className="inline-flex items-center gap-2 text-sm text-slate-500">
                    <MapPin size={17} className="text-accent" />
                    Argentina · Remote
                  </span>
                </div>
              </div>

              {/* RIGHT VISUAL */}
              <div className="relative mx-auto hidden w-full max-w-[420px] lg:block">

                {/* Main profile panel */}
                <div className="profile-drift relative overflow-hidden rounded-[30px] border border-white bg-white/80 p-8 shadow-[0_25px_80px_-25px_rgba(23,46,76,0.18)] backdrop-blur-xl">

                  {/* Decorative background */}
                  <div className="absolute -right-20 -top-20 size-64 rounded-full bg-blue-100/70 blur-3xl" />

                  <div className="relative">

                    {/* Top label */}
                    <div className="flex items-center justify-between border-b border-slate-100 pb-6">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">
                          Perfil como desarrollador
                        </p>
                        <p className="mt-1 text-sm font-bold text-primary">
                          Exequiel Vizuara
                        </p>
                      </div>

                      <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-primary">
                        <Code2 size={22} />
                      </div>
                    </div>

                    {/* Identity */}
                    <div className="py-9">
                      <div className="flex size-[100px] items-center justify-center rounded-[27px] bg-gradient-to-br from-[#172e4c] to-[#2864a0] shadow-lg shadow-blue-950/15">
                        <span className="text-6xl font-bold tracking-tighter text-white">
                          E<span className="text-[#f5b121]">.</span>
                        </span>
                      </div>

                      <h2 className="mt-7 text-2xl font-bold tracking-tight text-primary">
                        Full Stack Developer
                      </h2>

                      <p className="mt-2 text-sm leading-6 text-slate-500">
                        Web · Mobile · Backend · Cloud
                      </p>
                    </div>

                    {/* Technical areas */}
                    <div className="space-y-5 border-t border-slate-100 pt-7">

                      <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-primary">
                          <Code2 size={19} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-primary">
                            Backend Development
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Node.js · TypeScript · APIs
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                          <Globe2 size={19} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-primary">
                            Frontend Development
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            React · Next.js · Vue
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex size-10 items-center justify-center rounded-xl bg-amber-50 text-amber-700">
                          <Smartphone size={19} />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-primary">
                            Mobile & Cloud
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            Flutter · AWS · Google Cloud
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Bottom */}
                    <div className="mt-8 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
                      <span className="text-xs font-semibold text-slate-500">
                        Enfocado en
                      </span>
                      <span className="text-xs font-bold text-primary">
                        Digital products
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating technology badge */}
                <div className="absolute -bottom-12 -left-9 flex items-center gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-xl shadow-blue-950/10">
                  <div className="flex size-10 items-center justify-center rounded-xl bg-[#eaf2ff] text-primary">
                    <Layers3 size={21} />
                  </div>
                  <div>
                    <p className="text-[10px] font-medium text-slate-400">
                      Stack principal
                    </p>
                    <p className="mt-1 text-sm font-bold text-primary">
                      TypeScript · Node.js
                    </p>
                  </div>
                </div>

                {/* Floating location badge */}
                <div className="absolute -right-5 top-24 flex items-center gap-2 rounded-xl border border-slate-100 bg-white px-3 py-2.5 shadow-lg shadow-blue-950/5">
                  <span className="size-2 rounded-full bg-emerald-500" />
                  <span className="text-[11px] font-bold text-slate-600">
                    Disponible remoto
                  </span>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* TECHNOLOGY STACK */}
        <section
          id="stack"
          className="scroll-mt-24 border-y border-border bg-white py-8"
        >
          <Container>
            <div className="mb-6 text-center">
              <p className="text-xs font-bold tracking-[0.2em] text-muted uppercase">
                Tecnologías y herramientas
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-9 gap-y-5">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="text-sm font-semibold tracking-wide text-slate-500 transition-colors hover:text-primary"
                >
                  {technology}
                </span>
              ))}
            </div>
          </Container>
        </section>

        {/* ABOUT */}
        <section id="sobre-mi" className="scroll-mt-24 py-20 sm:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Sobre mí
                </p>
                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl">
                  Del código a una solución que se usa de verdad.
                </h2>
              </div>

              <div className="space-y-5 text-base leading-8 text-slate-600">
                <p>
                  Soy Exequiel, desarrollador Full Stack de Argentina. Me gusta
                  participar en todo el recorrido de un producto: entender el
                  problema, diseñar una solución y construirla desde la
                  interfaz hasta los servicios que la hacen funcionar.
                </p>
                <p>
                  Mi experiencia combina aplicaciones web y móviles, APIs,
                  bases de datos e infraestructura cloud. En proyectos como
                  HayLugar trabajo con sistemas reales, integraciones y
                  necesidades de distintos tipos de usuarios.
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Producto", "Web & Mobile", "Backend", "Cloud"].map(
                    (area) => (
                      <span
                        key={area}
                        className="rounded-full border border-border bg-white px-4 py-2 text-sm font-medium text-primary transition-colors hover:border-accent/40 hover:bg-blue-50/60"
                      >
                        {area}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* PROJECTS */}
        <section id="proyectos" className="scroll-mt-24 py-20 sm:py-24">
          <Container>
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Proyectos seleccionados
                </p>

                <h2 className="mt-3 text-3xl font-bold tracking-tight text-primary sm:text-4xl">
                  Proyectos y conceptos de muestra.
                </h2>

                <p className="mt-4 max-w-xl leading-7 text-muted">
                  HayLugar y MineGo son proyectos del portfolio. Las tarjetas
                  marcadas como concepto visual son muestras temporales para
                  reemplazar por casos reales.
                </p>
              </div>

              <Link
                href="#trayectoria"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-accent"
              >
                Ver trayectoria
                <ArrowUpRight size={17} />
              </Link>
            </div>

            {/* HAYLUGAR FEATURED PROJECT */}
            <article className="group relative mt-12 overflow-hidden rounded-[28px] bg-[#10243f] shadow-xl shadow-blue-950/10 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/15">

              <div className="pointer-events-none absolute -right-32 -top-32 size-[450px] rounded-full border border-white/5" />
              <div className="pointer-events-none absolute -right-12 -top-12 size-[280px] rounded-full border border-white/5" />
              <div className="pointer-events-none absolute -bottom-40 left-1/3 size-[400px] rounded-full bg-blue-500/10 blur-3xl" />

              <div className="relative grid gap-10 p-7 sm:p-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:p-14">

                {/* CONTENT */}
                <div className="flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.14em] text-emerald-300">
                        <span className="size-1.5 rounded-full bg-emerald-400" />
                        PRODUCTO EN PRODUCCIÓN
                      </span>

                      <span className="text-xs font-medium tracking-widest text-blue-200/50">
                        01 / PROYECTO DESTACADO
                      </span>
                    </div>

                    <p className="mt-10 text-xs font-bold uppercase tracking-[0.22em] text-blue-300">
                      Mobility & Smart Parking Ecosystem
                    </p>

                    <h3 className="mt-3 text-4xl font-bold tracking-tight text-white sm:text-5xl">
                      HayLugar<span className="text-[#f5b121]">.</span>
                    </h3>

                    <p className="mt-6 max-w-xl text-base leading-8 text-blue-100/75">
                      Ecosistema tecnológico que conecta conductores,
                      propietarios de espacios y operadores de estacionamiento
                      mediante una plataforma digital de movilidad,
                      reservas y pagos.
                    </p>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-blue-100/55">
                      Desarrollo de una solución integral que combina
                      aplicaciones móviles, servicios backend, gestión
                      operativa, integraciones de pago y herramientas
                      de administración.
                    </p>
                  </div>

                  <div className="mt-9 flex flex-wrap gap-3">
                    <a
                      href="https://haylugar.com.ar"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#f5b121] px-5 text-sm font-bold text-[#172e4c] transition-all hover:-translate-y-0.5 hover:bg-amber-300"
                    >
                      Conocer HayLugar
                      <ArrowUpRight size={17} />
                    </a>

                    <Link
                      href="#stack"
                      className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                    >
                      Detalles técnicos
                      <ArrowRight size={17} />
                    </Link>
                  </div>
                </div>

                {/* BRAND + PRODUCT CAPABILITIES */}
                <div className="flex flex-col justify-center gap-5">

                  {/* OFFICIAL LOGO */}
                  <div className="relative flex min-h-[230px] items-center justify-center overflow-hidden rounded-3xl bg-white p-5 sm:min-h-[260px]">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white via-white to-blue-50" />

                    <Image
                      src="/images/haylugar-logo.png"
                      alt="Logo oficial de HayLugar"
                      width={360}
                      height={380}
                      priority
                      className="relative z-10 h-[210px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04] sm:h-[235px]"
                    />

                    <span className="absolute bottom-4 right-5 text-[9px] font-bold tracking-[0.2em] text-slate-300">
                      HAYLUGAR · MOBILITY
                    </span>
                  </div>

                  {/* PRODUCT MODULES */}
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        icon: MapPin,
                        title: "Smart Parking",
                        description: "Estacionamiento urbano",
                      },
                      {
                        icon: CarFront,
                        title: "Marketplace",
                        description: "Espacios privados",
                      },
                      {
                        icon: CreditCard,
                        title: "Reservas & pagos",
                        description: "Gestión de operaciones",
                      },
                      {
                        icon: Building2,
                        title: "Institucional",
                        description: "Soluciones para operadores",
                      },
                    ].map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-colors hover:bg-white/[0.10]"
                      >
                        <item.icon
                          size={21}
                          className="text-[#f5b121]"
                        />

                        <p className="mt-3 text-sm font-bold text-white">
                          {item.title}
                        </p>

                        <p className="mt-1 text-[11px] leading-5 text-blue-100/55">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* TECHNOLOGIES FOOTER */}
              <div className="relative flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-black/10 px-7 py-5 sm:px-10 lg:px-14">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    "Flutter",
                    "Node.js",
                    "TypeScript",
                    "MySQL",
                    "AWS",
                    "Google Cloud",
                  ].map((technology) => (
                    <span
                      key={technology}
                      className="rounded-md bg-white/[0.08] px-2.5 py-1.5 text-[10px] font-semibold text-blue-100/75"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <span className="text-xs font-semibold tracking-wider text-[#f5b121]">
                  END-TO-END DEVELOPMENT
                </span>
              </div>
            </article>

            <ProjectGallery />
          </Container>
        </section>

        {/* EXPERIENCE */}
        <section id="trayectoria" className="scroll-mt-24 bg-white py-20 sm:py-24">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-accent">
                  Trayectoria
                </p>
                <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-primary sm:text-4xl">
                  Experiencia aplicada a productos digitales.
                </h2>
                <p className="mt-5 max-w-md leading-7 text-muted">
                  Proyectos con distintos desafíos, desde construir servicios
                  hasta conectar tecnología con necesidades concretas.
                </p>
              </div>

              <div className="space-y-4">
                <article className="group rounded-2xl border border-border p-6 transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-primary">
                      <BriefcaseBusiness size={21} />
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-primary">
                          HayLugar
                        </h3>
                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700">
                          Producto en producción
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent">
                        Desarrollo Full Stack · Movilidad y Smart Parking
                      </p>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        Ecosistema que integra aplicaciones móviles, servicios
                        backend, reservas, pagos y herramientas para operadores.
                      </p>
                      <a
                        href="https://haylugar.com.ar"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        Conocer el producto
                        <ArrowUpRight size={15} />
                      </a>
                    </div>
                  </div>
                </article>

                <article className="group rounded-2xl border border-border p-6 transition-all hover:border-blue-200 hover:shadow-lg hover:shadow-blue-950/5 sm:p-7">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-sky-50 text-sky-700">
                      <Smartphone size={21} />
                    </span>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-lg font-bold text-primary">
                          MineGo
                        </h3>
                        <span className="rounded-full bg-sky-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-sky-700">
                          Proyecto personal
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-accent">
                        Aplicación móvil y backend
                      </p>
                      <p className="mt-3 text-sm leading-6 text-muted">
                        Proyecto con Flutter, Node.js y TypeScript, enfocado en
                        autenticación, persistencia y servicios REST.
                      </p>
                      <Link
                        href="#minego"
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary transition-colors hover:text-accent"
                      >
                        Ver proyecto
                        <ArrowUpRight size={15} />
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            </div>
          </Container>
        </section>

        {/* CONTACT CTA */}
        <section
          id="contacto"
          className="scroll-mt-24 relative overflow-hidden bg-primary py-20 text-white"
        >
          <div className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full border border-white/5" />

          <Container>
            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">
                  Let&apos;s build something
                </p>

                <h2 className="mt-4 max-w-2xl text-3xl leading-tight font-bold sm:text-4xl">
                  ¿Tenés un proyecto interesante en mente?
                </h2>

                <p className="mt-4 text-blue-100/75">
                  Escribime para conversar sobre proyectos o solicitar mi CV.
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href="https://linkedin.com/in/exevizuara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl bg-white px-6 text-sm font-bold text-primary transition-all hover:-translate-y-0.5 hover:bg-blue-50"
                >
                  Conectar en LinkedIn
                  <ArrowUpRight size={18} />
                </a>
                <a
                  href="https://github.com/exevizuara"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 shrink-0 items-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  GitHub
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </div>
          </Container>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-border bg-white py-7">
        <Container>
          <div className="flex flex-col justify-between gap-4 text-sm text-muted sm:flex-row sm:items-center">
            <p>
              © {CURRENT_YEAR} Exequiel Vizuara. Todos los derechos reservados.
            </p>

            <p>
              Diseñado y desarrollado con Next.js y TypeScript.
            </p>
          </div>
        </Container>
      </footer>
    </>
  );
}
