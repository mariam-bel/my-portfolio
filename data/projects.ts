export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tags: string[];
  company?: string;
  demoUrl?: string;
  repoUrl?: string;
}

export const projects: Project[] = [
  {
    id: "crm-core",
    title: "CRM Core: CRM para equipos comerciales",
    description:
        "Nació como el CRM interno que desarrollé en Herascientific, junto con la automatización de sus tareas operativas, y después lo convertí en un producto que cualquier empresa puede configurar. Del cliente potencial a la factura, con rutas de visitas en el mapa, objetivos por comercial, gastos, fichajes y chat en tiempo real. Multiempresa, en español e inglés y con demo en vivo.",
    image: "/projects/crm-core.webp",
    tags: ["Angular", "Django", "Python", "WebSockets", "Docker"],
    demoUrl: "https://crm-core-demo-latest.onrender.com",
    repoUrl: "https://github.com/mariam-bel/Demo-CRM",
  },
  {
    id: "open-flight-tracker",
    title: "Seguimiento de vuelos con datos abiertos",
    description:
        "Aplicación para consultar y visualizar rutas, estados y trayectorias aéreas a partir de fuentes de datos abiertos.",
    image:
        "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80",
    tags: ["Python", "Datos abiertos", "Aviación"],
    repoUrl: "https://github.com/mariam-bel",
  },
  {
    id: "technical-service-app",
    title: "Aplicación de servicio técnico",
    description:
        "Gestión de mantenimientos preventivos, incidencias y partes de asistencia técnica en planta y laboratorio.",
    image:
        "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1200&q=80",
    tags: ["Angular", "Django", "Incidencias"],
    company: "Herascientific",
  },
];