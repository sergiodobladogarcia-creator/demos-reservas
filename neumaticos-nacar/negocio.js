// Demo de Servicio de Neumáticos Nácar. Nombre, dirección, horario, nota y reseñas: Google Maps (2/12/2026).
// Servicios y precios son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "neumaticos-nacar",
  ajustes: {
    nombre: "Neumáticos Nácar", tipo: "Neumáticos y taller", ciudad: "Añover de Tajo",
    lema: "Pide cita y no esperes en el taller", valoracion: 4.8, num_resenas: 81,
    direccion: "Tr.ª el Desvío, 36", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "el taller", profesional: "el taller", repetir: "Pedir otra cita",
    extra: { label: "Matrícula y modelo del coche", placeholder: "Ej.: 1234 ABC · Seat León" } },
  equipo: [{ id: "p1", nombre: "Nácar", rol: "Taller", color: "#f07a3c" }],
  servicios: [
    { id: "s1", cat: "Neumáticos", nombre: "Cambio de 2 neumáticos", min: 30, precio: 25, top: true, descr: "Montaje, válvulas y equilibrado. El neumático se presupuesta aparte." },
    { id: "s2", cat: "Neumáticos", nombre: "Cambio de 4 neumáticos", min: 60, precio: 45, top: true, descr: "Montaje, válvulas y equilibrado. Los neumáticos se presupuestan aparte." },
    { id: "s3", cat: "Neumáticos", nombre: "Reparación de pinchazo", min: 30, precio: 12, top: true },
    { id: "s4", cat: "Neumáticos", nombre: "Alineado de dirección", min: 30, precio: 35 },
    { id: "s5", cat: "Neumáticos", nombre: "Equilibrado de 4 ruedas", min: 30, precio: 20 },
    { id: "s6", cat: "Mantenimiento", nombre: "Cambio de aceite y filtro", min: 30, precio: 59, descr: "Precio orientativo para turismo." },
    { id: "s7", cat: "Mantenimiento", nombre: "Pastillas de freno delanteras", min: 60, precio: 75 },
    { id: "s8", cat: "Mantenimiento", nombre: "Revisión antes de la ITV", min: 30, precio: 20 },
    { id: "s9", cat: "Mantenimiento", nombre: "Carga de aire acondicionado", min: 60, precio: 45 },
  ],
  horario: {
    1: [["08:30", "13:30"], ["15:30", "19:30"]], 2: [["08:30", "13:30"], ["15:30", "19:30"]], 3: [["08:30", "13:30"], ["15:30", "19:30"]],
    4: [["08:30", "13:30"], ["15:30", "19:30"]], 5: [["08:30", "13:30"], ["15:30", "19:30"]],
  },
  trabajos: [],
  resenas: [
    { nombre: "Reseña de Google", texto: "Genial, rápidos, efectivos y con muy buenos precios.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Buen servicio, profesional, rápido, limpio. Muy amables.", estrellas: 5 },
    { nombre: "Victor M. · Google", texto: "Llegamos por un pinchazo y nos lo solucionaron muy rápido, con una atención de 10.", estrellas: 5 },
  ],
  nombres: ["Javier", "Antonio", "Manuel", "José", "David", "Francisco", "Lucía", "Pablo", "María", "Sergio", "Raúl", "Carmen", "Alberto", "Miguel", "Jorge", "Laura", "Rubén", "Álvaro", "Ana", "Juan", "Luis", "Marta", "Carlos", "Pedro", "Elena", "Iván", "Diego", "Rocío"],
  notaEjemplo: (i) => "Coche: " + ["Seat León", "Renault Clio", "Ford Focus", "Peugeot 308", "VW Golf", "Citroën Berlingo", "Toyota Corolla", "Dacia Sandero", "Opel Corsa", "Kia Sportage"][i % 10],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><circle cx="50" cy="66" r="34" fill="#151515"/><circle cx="50" cy="66" r="34" fill="none" stroke="#2a2a2a" stroke-width="6" stroke-dasharray="4 4"/><circle cx="50" cy="66" r="17" fill="#3a3a3a"/><circle cx="50" cy="66" r="13" fill="none" stroke="var(--gold)" stroke-width="2"/>${[0, 72, 144, 216, 288].map((a) => `<circle cx="${50 + 7 * Math.cos((a * Math.PI) / 180)}" cy="${66 + 7 * Math.sin((a * Math.PI) / 180)}" r="2" fill="var(--gold)"/>`).join("")}</svg>`,
  tema: { gold: "#f5894a", goldInk: "#2a0f02", glow: "#33190e", hero1: "#5c2f19", hero2: "#1a100b", lineAcc: "#53301c" },
};
