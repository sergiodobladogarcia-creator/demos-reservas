// Demo de Fisioterapia Marisé. Nombre, dirección, horario, nota y reseñas: Google Maps (2/12/2026).
// Servicios y precios son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "fisio-marise",
  ajustes: {
    nombre: "Fisioterapia Marisé", tipo: "Fisioterapia", ciudad: "Añover de Tajo",
    lema: "Vuelve a moverte sin dolor", valoracion: "5.0", num_resenas: 6,
    direccion: "C. Maestro Marino, 3, B", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "la clínica", profesional: "la fisioterapeuta", repetir: "Pedir otra sesión",
    extra: { label: "¿Qué te pasa? (opcional)", placeholder: "Ej.: dolor de espalda, rodilla…" } },
  equipo: [{ id: "p1", nombre: "Marisé", rol: "Fisioterapeuta", color: "#7fb2e6" }],
  servicios: [
    { id: "s1", cat: "Fisioterapia", nombre: "Primera visita y valoración", min: 60, precio: 35, top: true, descr: "Valoramos tu caso y empezamos el tratamiento ese mismo día." },
    { id: "s2", cat: "Fisioterapia", nombre: "Sesión de fisioterapia", min: 45, precio: 30, top: true },
    { id: "s3", cat: "Fisioterapia", nombre: "Fisioterapia deportiva", min: 60, precio: 35 },
    { id: "s4", cat: "Fisioterapia", nombre: "Suelo pélvico", min: 60, precio: 40 },
    { id: "s5", cat: "Técnicas", nombre: "Masaje descontracturante", min: 45, precio: 30, top: true },
    { id: "s6", cat: "Técnicas", nombre: "Punción seca", min: 30, precio: 25 },
    { id: "s7", cat: "Técnicas", nombre: "Drenaje linfático", min: 60, precio: 35 },
  ],
  horario: { 1: [["10:00", "20:00"]], 2: [["10:00", "20:00"]], 3: [["10:00", "20:00"]], 4: [["10:00", "20:00"]], 5: [["09:00", "14:00"]] },
  trabajos: [],
  resenas: [
    { nombre: "Jorge S. · Google", texto: "Marisé es un encanto, y es muy buena fisioterapeuta. Me ha solventado todo desde que acudí a ella.", estrellas: 5 },
    { nombre: "David P. · Google", texto: "Genial el trato de Marisé. Supo localizar y tratar mi patología. Sin duda un acierto.", estrellas: 5 },
    { nombre: "Isabel R. · Google", texto: "¡Una maravilla! 100% recomendable.", estrellas: 5 },
  ],
  nombres: ["Javier", "Lucía", "Antonio", "María", "Manuel", "Carmen", "David", "Laura", "José", "Ana", "Francisco", "Marta", "Pablo", "Elena", "Sergio", "Isabel", "Raúl", "Pilar", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Silvia", "Álvaro", "Teresa"],
  notaEjemplo: (i) => "Motivo: " + ["dolor lumbar", "cervicales", "esguince de tobillo", "rodilla", "hombro", "contractura en espalda", "ciática", "recuperación tras operación"][i % 8],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><circle cx="50" cy="26" r="9" fill="#1b2a38"/><path d="M50 37c-2 14 3 24 0 38s-3 26 0 40" stroke="var(--gold)" stroke-width="3" fill="none" stroke-linecap="round"/>${[44, 52, 60, 68, 76, 84, 92, 100].map((y) => `<rect x="43" y="${y}" width="14" height="5" rx="2.5" fill="#24384c"/>`).join("")}<path d="M28 58c8-6 15-6 22-2 7-4 14-4 22 2" stroke="#2f4a63" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`,
  tema: { gold: "#8cc0ee", goldInk: "#0a1a29", glow: "#16283a", hero1: "#2c4a66", hero2: "#0f1822", lineAcc: "#28445e" },
};
