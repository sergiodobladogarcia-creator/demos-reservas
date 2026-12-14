// Demo de la fisioterapeuta Elena Contreras (Alameda de la Sagra), 14/12/2026.
// No tiene ficha en Google Maps: solo son reales el nombre y el pueblo.
// Servicios, precios, horario y dirección son de ejemplo: se cambian con los suyos (su Instagram).
// Sin opiniones a propósito: no se inventan.
window.DEMO = {
  slug: "elena-contreras",
  ajustes: {
    nombre: "Elena Contreras", tipo: "Fisioterapia", ciudad: "Alameda de la Sagra",
    lema: "Fisioterapia cerca de casa, sin esperas", valoracion: "", num_resenas: 0,
    subtitulo: "Tu fisioterapeuta en el pueblo",
    direccion: "Alameda de la Sagra (Toledo)", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "la consulta", profesional: "la fisioterapeuta", repetir: "Pedir otra sesión",
    extra: { label: "¿Qué te pasa? (opcional)", placeholder: "Ej.: dolor de espalda, rodilla…" } },
  equipo: [{ id: "p1", nombre: "Elena", rol: "Fisioterapeuta", color: "#6fc7a9" }],
  servicios: [
    { id: "s1", cat: "Fisioterapia", nombre: "Primera visita y valoración", min: 60, precio: 35, top: true, descr: "Valoramos tu caso y empezamos el tratamiento ese mismo día." },
    { id: "s2", cat: "Fisioterapia", nombre: "Sesión de fisioterapia", min: 45, precio: 30, top: true },
    { id: "s3", cat: "Fisioterapia", nombre: "Fisioterapia deportiva", min: 60, precio: 35 },
    { id: "s4", cat: "Fisioterapia", nombre: "Bono de 5 sesiones", min: 45, precio: 135, descr: "Para tratamientos de varias semanas." },
    { id: "s5", cat: "Técnicas", nombre: "Masaje descontracturante", min: 45, precio: 30, top: true },
    { id: "s6", cat: "Técnicas", nombre: "Punción seca", min: 30, precio: 25 },
    { id: "s7", cat: "Técnicas", nombre: "Vendaje neuromuscular", min: 20, precio: 15 },
    { id: "s8", cat: "Técnicas", nombre: "Drenaje linfático", min: 60, precio: 35 },
  ],
  horario: { 1: [["09:30", "13:30"], ["16:00", "20:30"]], 2: [["09:30", "13:30"], ["16:00", "20:30"]], 3: [["09:30", "13:30"], ["16:00", "20:30"]], 4: [["09:30", "13:30"], ["16:00", "20:30"]], 5: [["09:30", "14:00"]] },
  trabajos: [],
  resenas: [],
  nombres: ["Javier", "Lucía", "Antonio", "María", "Manuel", "Carmen", "David", "Laura", "José", "Ana", "Francisco", "Marta", "Pablo", "Elena", "Sergio", "Isabel", "Raúl", "Pilar", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Silvia", "Álvaro", "Teresa"],
  notaEjemplo: (i) => "Motivo: " + ["dolor lumbar", "cervicales", "esguince de tobillo", "rodilla", "hombro", "contractura en espalda", "ciática", "recuperación tras operación"][i % 8],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><circle cx="50" cy="26" r="9" fill="#12302a"/><path d="M50 37c-2 14 3 24 0 38s-3 26 0 40" stroke="var(--gold)" stroke-width="3" fill="none" stroke-linecap="round"/>${[44, 52, 60, 68, 76, 84, 92, 100].map((y) => `<rect x="43" y="${y}" width="14" height="5" rx="2.5" fill="#1d4239"/>`).join("")}<path d="M28 58c8-6 15-6 22-2 7-4 14-4 22 2" stroke="#2a5a4e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  tema: { gold: "#7fdcbc", goldInk: "#062018", glow: "#12302a", hero1: "#245e50", hero2: "#0c1a16", lineAcc: "#24524a" },
};
