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
    id: "flight-tracker",
    title: "Flight Tracker: vuelos en tiempo real",
    description:
        "Mapa con los vuelos activos en todo el mundo a partir de la API de OpenSky Network, con autenticación OAuth2. Una API REST en Django guarda y sirve los vuelos, probada con tests y mocks, y un frontend en React los dibuja en el mapa con filtro por país y refresco automático.",
    image: "/projects/flight-tracker.webp",
    tags: ["Python", "Django", "React", "Leaflet", "API REST"],
    repoUrl: "https://github.com/mariam-bel/Flight-Tracker",
  },
];
