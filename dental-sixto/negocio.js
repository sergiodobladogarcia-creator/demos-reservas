// Demo de la Clínica dental Sixto. Nombre, dirección, nota y reseñas: Google Maps (6/12/2026).
// Google no tiene su horario: horario, tratamientos y precios son de ejemplo.
window.DEMO = {
  slug: "dental-sixto",
  ajustes: {
    nombre: "Clínica dental Sixto", tipo: "Clínica dental", ciudad: "Añover de Tajo",
    lema: "Pide tu cita en el dentista sin llamar", valoracion: "5.0", num_resenas: 2,
    direccion: "C. Prim, 16", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 30, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "la clínica", profesional: "el dentista", repetir: "Pedir otra cita",
    extra: { label: "Motivo de la visita (opcional)", placeholder: "Ej.: me duele una muela, revisión…" } },
  equipo: [{ id: "p1", nombre: "Sixto", rol: "Odontólogo", color: "#7fd6e6" }],
  servicios: [
    { id: "s1", cat: "Revisiones", nombre: "Revisión y diagnóstico", min: 30, precio: 0, top: true, descr: "Primera visita sin coste: te explicamos qué necesitas y cuánto cuesta." },
    { id: "s2", cat: "Revisiones", nombre: "Limpieza dental", min: 30, precio: 45, top: true },
    { id: "s3", cat: "Revisiones", nombre: "Urgencia dental", min: 30, precio: 40, top: true, descr: "Dolor, golpe o una pieza rota. Te atendemos lo antes posible." },
    { id: "s4", cat: "Tratamientos", nombre: "Empaste", min: 30, precio: 50 },
    { id: "s5", cat: "Tratamientos", nombre: "Endodoncia", min: 60, precio: 150, descr: "Precio orientativo; depende de la pieza." },
    { id: "s6", cat: "Tratamientos", nombre: "Extracción", min: 30, precio: 50 },
    { id: "s7", cat: "Estética", nombre: "Blanqueamiento dental", min: 60, precio: 200 },
    { id: "s8", cat: "Estética", nombre: "Primera visita de ortodoncia", min: 30, precio: 0 },
  ],
  horario: {
    1: [["10:00", "14:00"], ["16:00", "20:00"]], 2: [["10:00", "14:00"], ["16:00", "20:00"]], 3: [["10:00", "14:00"], ["16:00", "20:00"]],
    4: [["10:00", "14:00"], ["16:00", "20:00"]], 5: [["10:00", "14:00"]],
  },
  trabajos: [],
  resenas: [
    { nombre: "Mar G. · Google", texto: "Un dentista como los de antes, calidad humana y médico excelente.", estrellas: 5 },
    { nombre: "Pablo S. · Google", texto: "Tuve que ir urgente con mi madre: atendió y solucionó el problema con profesionalidad y premura.", estrellas: 5 },
  ],
  nombres: ["Javier", "María", "Antonio", "Carmen", "Manuel", "Lucía", "David", "Laura", "José", "Ana", "Francisco", "Marta", "Pablo", "Elena", "Sergio", "Isabel", "Raúl", "Pilar", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Silvia", "Álvaro", "Teresa"],
  notaEjemplo: (i) => "Motivo: " + ["revisión", "dolor de muela", "limpieza", "empaste roto", "sensibilidad al frío", "sangrado de encías", "presupuesto de ortodoncia", "revisión de la niña"][i % 8],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><path d="M30 40c6-6 14-4 20 0 6-4 14-6 20 0 7 8 4 20 0 30-3 8-3 22-8 30-3 4-6 1-7-4l-3-14c-1-4-3-4-4 0l-3 14c-1 5-4 8-7 4-5-8-5-22-8-30-4-10-7-22 0-30z" fill="#e8f4f6"/><path d="M38 48c4-3 8-3 12 0" stroke="var(--gold)" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="72" cy="38" r="3" fill="var(--gold)"/><circle cx="80" cy="48" r="2" fill="var(--gold)"/></svg>`,
  tema: { gold: "#7fd6e6", goldInk: "#04222a", glow: "#12292e", hero1: "#285159", hero2: "#0e181a", lineAcc: "#224850" },
};
