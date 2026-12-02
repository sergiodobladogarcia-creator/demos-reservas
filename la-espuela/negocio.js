// Demo del Restaurante Mesón La Espuela. Nombre, dirección, horario, nota, reseñas y platos que
// mencionan las reseñas: Google Maps (2/12/2026). Precios, turnos y aforo son de ejemplo.
window.DEMO = {
  slug: "la-espuela",
  ajustes: {
    nombre: "Mesón La Espuela", tipo: "Asador · Carne a la piedra", ciudad: "Añover de Tajo",
    lema: "Reserva tu mesa para la carne a la piedra", valoracion: 4.6, num_resenas: 550,
    direccion: "C. Prim, 51", whatsapp: "",
  },
  horario: { 1: [["07:00", "17:00"]], 2: [["07:00", "17:00"]], 3: [["07:00", "17:00"]], 4: [["07:00", "17:00"]], 5: [["07:00", "21:00"]], 6: [["12:00", "23:00"]], 0: [["11:00", "17:00"]] },
  reservas: {
    aforo: 24, // comensales que pueden empezar en cada franja de una hora
    turnos: { 1: [["13:30", "15:30"]], 2: [["13:30", "15:30"]], 3: [["13:30", "15:30"]], 4: [["13:30", "15:30"]], 5: [["13:30", "15:30"]], 6: [["13:30", "15:30"], ["20:30", "22:00"]], 0: [["13:30", "15:30"]] },
  },
  carta: [
    { cat: "Para compartir", items: [
      { id: "c1", nombre: "Jamón al estilo Añover", precio: 16, top: true },
      { id: "c2", nombre: "Croquetas caseras", precio: 9 },
      { id: "c3", nombre: "Alcachofas", precio: 12 },
      { id: "c4", nombre: "Queso frito con pimientos", precio: 10 },
      { id: "c5", nombre: "Gambas al ajillo", precio: 14 },
      { id: "c6", nombre: "Pulpo", precio: 18, resenas: 12 },
      { id: "c7", nombre: "Revuelto de setas y gambas", precio: 13 },
    ] },
    { cat: "Carnes", items: [
      { id: "c8", nombre: "Carne roja a la piedra", precio: 22, top: true, resenas: 85, descr: "Te la traemos a la mesa en piedra caliente para que la termines a tu gusto." },
      { id: "c9", nombre: "Chuletón", precio: 45, descr: "Para compartir, alrededor de 1 kg." },
      { id: "c10", nombre: "Secreto ibérico", precio: 16 },
    ] },
    { cat: "Menú", items: [
      { id: "c11", nombre: "Menú del día", precio: 14, top: true, resenas: 12, descr: "De lunes a viernes: primero, segundo, postre, pan y bebida." },
    ] },
    { cat: "Postres", items: [
      { id: "c12", nombre: "Tarta de queso", precio: 6, top: true, resenas: 15 },
      { id: "c13", nombre: "Tiramisú", precio: 6 },
    ] },
  ],
  resenas: [
    { nombre: "Reseña de Google", texto: "Buenísima la carne a la piedra y el tiramisú, muy buen trato.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Muy buen servicio, pedimos jamón al estilo Añover, croquetas y carne roja.", estrellas: 5 },
    { nombre: "Marcos D. · Google", texto: "Buen sitio para comer de carta. Revuelto de setas y gambas espectacular. Servicio muy atento.", estrellas: 5 },
  ],
  nombres: ["Javier", "María", "Antonio", "Carmen", "Manuel", "Lucía", "David", "Laura", "José", "Ana", "Francisco", "Marta", "Pablo", "Elena", "Sergio", "Isabel", "Raúl", "Pilar", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Silvia", "Álvaro", "Teresa"],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><rect x="12" y="62" width="78" height="44" rx="6" fill="#1c1916"/><rect x="12" y="62" width="78" height="10" rx="5" fill="#2a2420"/><path d="M26 76c6-6 22-8 34-5s20 8 18 15-14 11-28 10-30-10-24-20z" fill="#8e2f25"/><path d="M34 80c8-3 18-3 28 1" stroke="#c9644f" stroke-width="2" fill="none"/><path d="M40 52c-4-6 4-10 0-16M52 54c-4-7 4-11 0-18M64 52c-4-6 4-10 0-16" stroke="var(--gold)" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></svg>`,
  tema: { gold: "#e6b17a", goldInk: "#2a1607", glow: "#30200f", hero1: "#5a3a1e", hero2: "#1a130c", lineAcc: "#4e351c" },
};
