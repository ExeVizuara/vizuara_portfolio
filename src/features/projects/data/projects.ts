import type { Project } from "../types/project";

export const projects: Project[] = [
  {
    slug: "haylugar",
    name: "HayLugar",
    category: "Full Stack",
    status: "En producción",
    shortDescription:
      "Ecosistema digital de movilidad, estacionamiento y gestión de reservas.",
    description:
      "Plataforma que conecta conductores, propietarios de espacios y operadores de estacionamiento mediante aplicaciones móviles, servicios backend e integraciones de pago.",
    technologies: [
      "Flutter",
      "Node.js",
      "TypeScript",
      "Express",
      "MySQL",
      "Sequelize",
      "AWS",
      "Google Cloud",
    ],
    highlights: [
      "Marketplace de espacios privados de estacionamiento.",
      "Gestión de playas de estacionamiento y reservas.",
      "Smart Parking para estacionamiento urbano.",
      "Integración de pagos y servicios de notificaciones.",
      "Servicios backend y APIs para distintos módulos del ecosistema.",
    ],
    website: "https://haylugar.com.ar",
  },
  {
    slug: "minego",
    name: "MineGo",
    category: "Mobile",
    status: "Proyecto personal",
    shortDescription:
      "Aplicación móvil desarrollada con Flutter y backend propio.",
    description:
      "Proyecto orientado al desarrollo de una aplicación móvil con servicios backend, autenticación, persistencia de datos y una arquitectura preparada para evolucionar.",
    technologies: [
      "Flutter",
      "Dart",
      "Node.js",
      "TypeScript",
      "Express",
      "MySQL",
    ],
    highlights: [
      "Aplicación móvil desarrollada con Flutter.",
      "Backend propio basado en Node.js y TypeScript.",
      "Persistencia de información con MySQL.",
      "Implementación de autenticación y servicios REST.",
    ],
  },
  {
    slug: "portfolio",
    name: "Portfolio profesional",
    category: "Frontend",
    status: "En desarrollo",
    shortDescription:
      "Sitio personal desarrollado con Next.js, React y TypeScript.",
    description:
      "Portfolio profesional diseñado como un proyecto real para presentar trabajos, compartir conocimientos técnicos y experimentar con herramientas modernas del ecosistema React.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
    ],
    highlights: [
      "Arquitectura basada en componentes reutilizables.",
      "Rutas y páginas con Next.js App Router.",
      "Diseño responsive.",
      "Integración progresiva de herramientas de estado y testing.",
    ],
  },
];