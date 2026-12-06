// Demo de Talleres Cipauto. Nombre, dirección, horario, nota y reseñas: Google Maps (6/12/2026).
// Servicios y precios son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "talleres-cipauto",
  ajustes: {
    nombre: "Talleres Cipauto", tipo: "Mecánica, chapa y pintura", ciudad: "Añover de Tajo",
    lema: "Deja tu coche en buenas manos: pide cita sin llamar", valoracion: 4.6, num_resenas: 64,
    direccion: "Tr.ª el Desvío, 30", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "el taller", profesional: "el taller", repetir: "Pedir otra cita",
    extra: { label: "Matrícula, modelo y qué le pasa", placeholder: "Ej.: 1234 ABC · Seat Ibiza · ruido al frenar" } },
  equipo: [{ id: "p1", nombre: "Cipauto", rol: "Taller", color: "#6fa8ff" }],
  servicios: [
    { id: "s1", cat: "Mecánica", nombre: "Revisión y cambio de aceite", min: 60, precio: 79, top: true, descr: "Aceite, filtros y revisión de niveles. Precio orientativo para turismo." },
    { id: "s2", cat: "Mecánica", nombre: "Diagnosis electrónica", min: 30, precio: 40, top: true, descr: "¿Se ha encendido un testigo? Lo leemos y te decimos qué es." },
    { id: "s3", cat: "Mecánica", nombre: "Frenos (pastillas y discos)", min: 60, precio: 0, descr: "Te damos el presupuesto antes de tocar nada." },
    { id: "s4", cat: "Mecánica", nombre: "Revisión antes de la ITV", min: 30, precio: 25 },
    { id: "s5", cat: "Mecánica", nombre: "Aire acondicionado", min: 60, precio: 55 },
    { id: "s6", cat: "Chapa y pintura", nombre: "Presupuesto de chapa y pintura", min: 30, precio: 0, top: true, descr: "Trae el coche y te damos el presupuesto (también para el seguro)." },
    { id: "s7", cat: "Chapa y pintura", nombre: "Pulido de faros", min: 60, precio: 35 },
  ],
  horario: { 1: [["07:00", "15:00"]], 2: [["07:00", "15:00"]], 3: [["07:00", "15:00"]], 4: [["07:00", "15:00"]], 5: [["07:00", "15:00"]] },
  trabajos: [],
  resenas: [
    { nombre: "Azahara L. · Google", texto: "Son súper profesionales y cercanos, tanto en la pintura como en la mecánica. 100% recomendable.", estrellas: 5 },
    { nombre: "César J. · Google", texto: "Mandan fotos de sus servicios y te explican todo, súper amables.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Muy profesionales y buen trato.", estrellas: 5 },
  ],
  nombres: ["Javier", "Antonio", "Manuel", "José", "David", "Francisco", "Lucía", "Pablo", "María", "Sergio", "Raúl", "Carmen", "Alberto", "Miguel", "Jorge", "Laura", "Rubén", "Álvaro", "Ana", "Juan", "Luis", "Marta", "Carlos", "Pedro", "Elena", "Iván", "Diego", "Rocío"],
  notaEjemplo: (i) => "Coche: " + ["Seat Ibiza · ruido al frenar", "Renault Megane · testigo motor", "Ford Fiesta · revisión", "Peugeot 2008 · golpe en paragolpes", "VW Polo · ITV", "Citroën C4 · aire acondicionado", "Opel Astra · cambio de aceite", "Toyota Yaris · rayón en puerta"][i % 8],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><path d="M14 82l8-18c2-5 6-8 12-8h32c6 0 10 3 12 8l8 18v14H14z" fill="#1d2a3c"/><path d="M26 64l5-8h38l5 8z" fill="#2f4562"/><circle cx="30" cy="96" r="9" fill="#0d1219"/><circle cx="70" cy="96" r="9" fill="#0d1219"/><circle cx="30" cy="96" r="4" fill="var(--gold)"/><circle cx="70" cy="96" r="4" fill="var(--gold)"/><path d="M62 30l10 10-6 6-10-10a8 8 0 0 1-10-10l5 5 5-1 1-5-5-5a8 8 0 0 1 10 10z" fill="var(--gold)"/></svg>`,
  tema: { gold: "#6fa8ff", goldInk: "#06142a", glow: "#14213a", hero1: "#2c4570", hero2: "#0e1420", lineAcc: "#283f66" },
};
