// Demo del Centro de Estética Vanesa Cuesta. Nombre, dirección, horario, nota, reseñas y equipo
// (Vanesa e Isabel, de las reseñas): Google Maps (6/12/2026). Tratamientos y precios son de ejemplo.
window.DEMO = {
  slug: "vanesa-cuesta",
  ajustes: {
    nombre: "Vanesa Cuesta", tipo: "Centro de estética", ciudad: "Casarrubuelos",
    lema: "Tu piel, en las mejores manos", valoracion: 4.8, num_resenas: 70,
    direccion: "P.º de León, 3, Bajo", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 30, intervalo_min: 30, sellos: 8, premio: "Al completar la tarjeta, limpieza facial de regalo",
  },
  vocab: { negocio: "el centro", profesional: "Vanesa", trabajos: "Trabajos", repetir: "Repetir último tratamiento", quiero: "Quiero este tratamiento" },
  equipo: [
    { id: "p1", nombre: "Vanesa", rol: "Esteticista", color: "#d9b8f0" },
    { id: "p2", nombre: "Isabel", rol: "Esteticista", color: "#f0c9a8" },
  ],
  servicios: [
    { id: "s1", cat: "Facial", nombre: "Diagnóstico de piel", min: 30, precio: 0, top: true, descr: "Vanesa estudia tu piel y te recomienda el tratamiento." },
    { id: "s2", cat: "Facial", nombre: "Limpieza facial profunda", min: 60, precio: 45, top: true },
    { id: "s3", cat: "Facial", nombre: "Tratamiento facial personalizado", min: 60, precio: 60 },
    { id: "s4", cat: "Maquillaje", nombre: "Maquillaje de novia", min: 90, precio: 120, descr: "Incluye prueba previa." },
    { id: "s5", cat: "Maquillaje", nombre: "Maquillaje para evento", min: 60, precio: 40, top: true },
    { id: "s6", cat: "Manos y pies", nombre: "Manicura semipermanente", min: 45, precio: 20 },
    { id: "s7", cat: "Manos y pies", nombre: "Pedicura completa", min: 60, precio: 28 },
    { id: "s8", cat: "Depilación", nombre: "Depilación de piernas (cera)", min: 30, precio: 18 },
    { id: "s9", cat: "Depilación", nombre: "Diseño de cejas", min: 30, precio: 9 },
  ],
  horario: {
    1: [["10:00", "16:00"]], 2: [["10:00", "20:00"]], 3: [["10:00", "16:00"]], 4: [["10:00", "20:00"]], 5: [["10:00", "20:00"]], 6: [["10:00", "14:00"]],
  },
  trabajos: [],
  resenas: [
    { nombre: "Mónica V. · Google", texto: "Tanto Vanesa como Isabel son dos profesionales de primera. Su trato es exquisito.", estrellas: 5 },
    { nombre: "Noelia D. · Google", texto: "Después del diagnóstico profesional de Vanesa, mi piel ha mejorado notablemente.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Sin duda, un lugar para repetir y ser cliente habitual.", estrellas: 5 },
  ],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><path d="M50 30c10 14 22 26 22 42a22 22 0 0 1-44 0c0-16 12-28 22-42z" fill="#2c2236"/><path d="M50 44c6 9 13 16 13 26a13 13 0 0 1-26 0c0-10 7-17 13-26z" fill="var(--gold)" opacity=".85"/><circle cx="74" cy="36" r="2.5" fill="var(--gold)"/><circle cx="26" cy="50" r="2" fill="var(--gold)"/><circle cx="80" cy="60" r="1.5" fill="var(--gold)"/></svg>`,
  tema: { gold: "#d9b8f0", goldInk: "#1e0d2a", glow: "#2a1c36", hero1: "#4c3463", hero2: "#151019", lineAcc: "#46305c" },
};
