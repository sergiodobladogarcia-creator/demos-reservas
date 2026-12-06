// Demo de Guau Petes Peluquería Canina. Nombre, dirección, horario, nota, reseñas y nombre de la
// peluquera (Lorena, de las reseñas): Google Maps (6/12/2026). Servicios y precios son de ejemplo.
window.DEMO = {
  slug: "guau-petes",
  ajustes: {
    nombre: "Guau Petes", tipo: "Peluquería canina", ciudad: "Mocejón",
    lema: "Pide cita para que tu perro salga guapo y relajado", valoracion: 4.9, num_resenas: 50,
    direccion: "C. Gascón y Marín, 3A", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 6, premio: "Al sexto baño, corte de uñas y limpieza de oídos de regalo",
  },
  vocab: { negocio: "la peluquería", profesional: "Lorena", repetir: "Repetir último servicio",
    extra: { label: "Tu perro (nombre y raza)", placeholder: "Ej.: Toby, perro de agua" } },
  equipo: [{ id: "p1", nombre: "Lorena", rol: "Peluquera canina", color: "#f2a7c3" }],
  servicios: [
    { id: "s1", cat: "Baño", nombre: "Baño y secado (perro pequeño)", min: 60, precio: 22, top: true },
    { id: "s2", cat: "Baño", nombre: "Baño y secado (perro mediano o grande)", min: 90, precio: 30 },
    { id: "s3", cat: "Corte", nombre: "Baño y corte (perro pequeño)", min: 90, precio: 32, top: true },
    { id: "s4", cat: "Corte", nombre: "Baño y corte (perro mediano o grande)", min: 120, precio: 42 },
    { id: "s5", cat: "Corte", nombre: "Corte de lana (perro de agua)", min: 120, precio: 45, top: true, descr: "Su especialidad según las reseñas." },
    { id: "s6", cat: "Corte", nombre: "Deslanado", min: 90, precio: 35 },
    { id: "s7", cat: "Cuidados", nombre: "Corte de uñas", min: 30, precio: 8 },
    { id: "s8", cat: "Cuidados", nombre: "Limpieza de oídos", min: 30, precio: 6 },
  ],
  horario: {
    1: [["10:00", "14:00"], ["17:00", "20:00"]], 2: [["10:00", "14:00"], ["17:00", "20:00"]], 3: [["10:00", "14:00"], ["17:00", "20:00"]],
    4: [["10:00", "14:00"], ["17:00", "20:00"]], 5: [["10:00", "20:00"]], 6: [["10:00", "14:00"]],
  },
  trabajos: [],
  resenas: [
    { nombre: "Gabriel A. · Google", texto: "Lorena es superamorosa con mis mascotas. Tiene una paciencia increíble.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Trato excelente y muy contento de cómo ha quedado nuestra Kuki.", estrellas: 5 },
    { nombre: "Nadia R. · Google", texto: "Llevo años con ella y el trato que tiene con los peluditos es increíble.", estrellas: 5 },
  ],
  nombres: ["Lucía", "Javier", "María", "Antonio", "Carmen", "David", "Laura", "Manuel", "Ana", "José", "Marta", "Pablo", "Elena", "Sergio", "Isabel", "Raúl", "Pilar", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Silvia", "Álvaro", "Teresa", "Nerea"],
  notaEjemplo: (i) => "Perro: " + ["Toby (perro de agua)", "Luna (caniche)", "Coco (bichón maltés)", "Kira (golden)", "Rocky (schnauzer)", "Nala (yorkshire)", "Bimba (westie)", "Thor (pastor alemán)", "Lola (shih tzu)", "Milo (cocker)"][i % 10],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><ellipse cx="50" cy="72" rx="26" ry="24" fill="#3a2a2f"/><ellipse cx="27" cy="62" rx="9" ry="18" fill="#2a1d21" transform="rotate(18 27 62)"/><ellipse cx="73" cy="62" rx="9" ry="18" fill="#2a1d21" transform="rotate(-18 73 62)"/><circle cx="41" cy="68" r="3" fill="#120b0d"/><circle cx="59" cy="68" r="3" fill="#120b0d"/><ellipse cx="50" cy="80" rx="6" ry="4.5" fill="#120b0d"/><path d="M38 44c4-8 20-8 24 0" stroke="var(--gold)" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="50" cy="40" r="3.5" fill="var(--gold)"/></svg>`,
  tema: { gold: "#f2a7c3", goldInk: "#2a0a16", glow: "#341a25", hero1: "#5e3346", hero2: "#1b1015", lineAcc: "#553044" },
};
