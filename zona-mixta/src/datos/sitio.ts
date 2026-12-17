// Datos generales del sitio Zona Mixta.
// Aquí viven la identidad de la marca, el menú y las redes sociales.

export const sitio = {
  nombre: "Zona Mixta",
  eslogan: "El deporte, sin perderte nada.",
  descripcion:
    "Zona Mixta: resultados, análisis y entrevistas de fútbol, basket y ecuavolley, contados con calma y desde la cancha.",
  correo: "",
  whatsapp: "",
  menu: [
    { texto: "Inicio", href: "/" },
    { texto: "Fútbol", href: "/futbol" },
    { texto: "Otras disciplinas", href: "/disciplinas" },
    { texto: "Resultados", href: "/resultados" },
    { texto: "Análisis", href: "/analisis" },
  ],
  redes: [] as { nombre: string; href: string }[],
  pie: "© 2026 Zona Mixta. El deporte, sin perderte nada.",
};
