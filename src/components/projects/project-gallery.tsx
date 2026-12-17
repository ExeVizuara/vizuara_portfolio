"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  Leaf,
  Map,
  Smartphone,
  Wallet,
  type LucideIcon,
} from "lucide-react";

type ProjectCategory = "Full Stack" | "Frontend" | "Mobile";
type ProjectFilter = "Todos" | ProjectCategory;
type ProjectScene = "mobile" | "finance" | "marketplace" | "travel";

type ShowcaseProject = {
  slug: string;
  name: string;
  category: ProjectCategory;
  description: string;
  technologies: string[];
  scene: ProjectScene;
  icon: LucideIcon;
  status: "Proyecto personal" | "Concepto visual";
};

const projects: ShowcaseProject[] = [
  {
    slug: "minego",
    name: "MineGo",
    category: "Mobile",
    description:
      "Aplicación móvil con backend propio, autenticación y persistencia de datos.",
    technologies: ["Flutter", "Node.js", "TypeScript", "MySQL"],
    scene: "mobile",
    icon: Smartphone,
    status: "Proyecto personal",
  },
  {
    slug: "lumen",
    name: "Lumen",
    category: "Frontend",
    description:
      "Concepto de dashboard para visualizar gastos, presupuestos y hábitos financieros.",
    technologies: ["React", "TypeScript", "Next.js"],
    scene: "finance",
    icon: Wallet,
    status: "Concepto visual",
  },
  {
    slug: "terraloop",
    name: "TerraLoop",
    category: "Full Stack",
    description:
      "Concepto de marketplace para conectar comercios locales con productos reutilizables.",
    technologies: ["Node.js", "TypeScript", "MySQL"],
    scene: "marketplace",
    icon: Leaf,
    status: "Concepto visual",
  },
  {
    slug: "nomada",
    name: "Nómada",
    category: "Mobile",
    description:
      "Concepto de app para organizar itinerarios, lugares guardados y planes de viaje.",
    technologies: ["Flutter", "Dart", "Node.js"],
    scene: "travel",
    icon: Map,
    status: "Concepto visual",
  },
];

const filters: ProjectFilter[] = ["Todos", "Full Stack", "Frontend", "Mobile"];

const sceneStyles: Record<ProjectScene, string> = {
  mobile: "from-blue-100 via-sky-50 to-white",
  finance: "from-violet-100 via-fuchsia-50 to-white",
  marketplace: "from-emerald-100 via-lime-50 to-white",
  travel: "from-amber-100 via-orange-50 to-white",
};

const sceneIcons: Record<ProjectScene, string> = {
  mobile: "bg-blue-600",
  finance: "bg-violet-600",
  marketplace: "bg-emerald-600",
  travel: "bg-orange-500",
};

function ProjectArtwork({ project }: { project: ShowcaseProject }) {
  const Icon = project.icon;

  return (
    <div
      aria-hidden="true"
      className={`project-art relative flex h-48 flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br p-5 ${sceneStyles[project.scene]}`}
    >
      <div className="absolute -right-10 -top-14 size-40 rounded-full border border-white/70" />
      <div className="absolute -right-2 -top-6 size-24 rounded-full border border-white/70" />

      <div className="relative flex items-center justify-between">
        <div
          className={`flex size-10 items-center justify-center rounded-xl text-white shadow-sm ${sceneIcons[project.scene]}`}
        >
          <Icon size={20} />
        </div>
        <span className="rounded-full border border-white/80 bg-white/70 px-3 py-1 text-[10px] font-semibold tracking-wide text-slate-500">
          VISTA PREVIA
        </span>
      </div>

      {project.scene === "mobile" ? (
        <div className="relative mx-auto flex h-[82px] w-[170px] items-center gap-3 rounded-2xl border border-white/90 bg-white/80 px-4 shadow-lg shadow-blue-900/10 backdrop-blur">
          <div className="flex size-10 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
            <Map size={19} />
          </div>
          <div className="space-y-2">
            <span className="block h-2 w-20 rounded-full bg-slate-200" />
            <span className="block h-2 w-14 rounded-full bg-slate-100" />
            <span className="block h-2 w-16 rounded-full bg-blue-100" />
          </div>
        </div>
      ) : (
        <div className="relative rounded-xl border border-white/90 bg-white/75 p-3 shadow-lg shadow-slate-900/5 backdrop-blur">
          <div className="mb-3 flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-slate-300" />
            <span className="size-1.5 rounded-full bg-slate-300" />
            <span className="size-1.5 rounded-full bg-slate-300" />
            <span className="ml-auto h-1.5 w-14 rounded-full bg-slate-100" />
          </div>
          <div className="flex h-12 items-end gap-1.5">
            {[35, 62, 45, 80, 55, 92, 68, 100, 72, 86].map((height, index) => (
              <span
                key={`${project.scene}-${index}`}
                className={`flex-1 rounded-t-sm opacity-80 ${sceneIcons[project.scene]}`}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function ProjectGallery() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>("Todos");
  const visibleProjects = projects.filter(
    (project) =>
      activeFilter === "Todos" || project.category === activeFilter,
  );

  return (
    <div className="mt-10">
      <div
        aria-label="Filtrar proyectos por categoría"
        className="mb-6 flex flex-wrap gap-2"
        role="group"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={activeFilter === filter}
            onClick={() => setActiveFilter(filter)}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              activeFilter === filter
                ? "border-primary bg-primary text-white shadow-md shadow-blue-950/10"
                : "border-border bg-white text-slate-600 hover:border-primary/30 hover:text-primary"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div
        aria-live="polite"
        className="grid gap-5 md:grid-cols-2 xl:grid-cols-4"
      >
        {visibleProjects.map((project) => (
          <article
            key={project.name}
            id={project.slug}
            className="group rounded-[24px] border border-border bg-white p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-950/5"
          >
            <ProjectArtwork project={project} />

            <div className="flex items-center justify-between gap-3 pt-5">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-accent">
                {project.category}
              </span>
              <span
                className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                  project.status === "Concepto visual"
                    ? "bg-amber-50 text-amber-700"
                    : "bg-emerald-50 text-emerald-700"
                }`}
              >
                {project.status}
              </span>
            </div>

            <h3 className="mt-2 text-xl font-bold tracking-tight text-primary">
              {project.name}
            </h3>
            <p className="mt-2 min-h-[72px] text-sm leading-6 text-muted">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-md bg-slate-100 px-2 py-1 text-[10px] font-medium text-slate-600"
                >
                  {technology}
                </span>
              ))}
            </div>

            {project.status === "Concepto visual" && (
              <p className="mt-4 flex items-center gap-1 text-[11px] font-medium text-amber-700">
                Caso de muestra, reemplazar por un proyecto real
                <ArrowUpRight size={13} />
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
