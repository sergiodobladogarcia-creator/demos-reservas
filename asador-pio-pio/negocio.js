// Demo del Asador Don Pío Pío. Nombre, dirección, horario, nota y reseñas ("pollos muy buenos y
// vienen con patatas"): Google Maps (6/12/2026). Carta, precios y horas de recogida son de ejemplo.
window.DEMO = {
  slug: "asador-pio-pio",
  ajustes: {
    nombre: "Asador Don Pío Pío", tipo: "Asador de pollos para llevar", ciudad: "Añover de Tajo",
    lema: "Encarga tu pollo asado y recógelo sin colas", valoracion: 4.8, num_resenas: 23,
    direccion: "C. Padilla, 15", whatsapp: "",
  },
  horario: { 4: [["10:00", "15:00"]], 5: [["10:00", "15:00"]], 6: [["10:00", "15:00"]], 0: [["10:00", "15:00"]] },
  pedidos: {
    prepMin: 15,
    horario: { 4: [["12:00", "15:00"]], 5: [["12:00", "15:00"]], 6: [["12:00", "15:00"]], 0: [["12:00", "15:00"]] },
  },
  carta: [
    { cat: "Pollos asados", items: [
      { id: "a1", nombre: "Pollo asado entero con patatas", precio: 13, top: true, descr: "Jugoso y bien hecho, con su ración de patatas." },
      { id: "a2", nombre: "Medio pollo con patatas", precio: 7.5, top: true },
      { id: "a3", nombre: "Pollo asado entero (sin patatas)", precio: 11 },
    ] },
    { cat: "Más asados", items: [
      { id: "a4", nombre: "Costillas asadas", precio: 11, top: true },
      { id: "a5", nombre: "Codillo asado", precio: 10 },
      { id: "a6", nombre: "Alitas asadas (12 uds.)", precio: 8 },
    ] },
    { cat: "Para acompañar", items: [
      { id: "a7", nombre: "Ración de patatas fritas", precio: 3.5 },
      { id: "a8", nombre: "Pimientos asados", precio: 4.5 },
      { id: "a9", nombre: "Ensalada", precio: 4.5 },
      { id: "a10", nombre: "Croquetas caseras (8 uds.)", precio: 6 },
    ] },
    { cat: "Bebidas", items: [
      { id: "a11", nombre: "Refresco", precio: 2 },
      { id: "a12", nombre: "Cerveza", precio: 2 },
    ] },
  ],
  resenas: [
    { nombre: "Reseña de Google", texto: "Pollos muy buenos y vienen con patatas.", estrellas: 5 },
    { nombre: "Hilde J. · Google", texto: "Muy buen trato, el pollo está jugoso y bien cocinado. Se lo recomiendo.", estrellas: 5 },
    { nombre: "Ainhoa C. · Google", texto: "Un excelente trato y buena comida, sin duda es para repetir.", estrellas: 5 },
  ],
  nombres: ["Javier", "Lucía", "Antonio", "María", "Manuel", "Carmen", "David", "Laura", "José", "Ana", "Iván", "Marta", "Pablo", "Elena", "Sergio", "Andrea", "Raúl", "Paula", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Nerea", "Álvaro", "Alba"],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><ellipse cx="52" cy="78" rx="30" ry="20" fill="#9c5a24"/><ellipse cx="52" cy="74" rx="26" ry="15" fill="#c27a35"/><path d="M28 70c-8-4-10-12-4-14 5-2 8 4 10 8M76 70c8-4 10-12 4-14-5-2-8 4-10 8" fill="#b06a2c"/><path d="M40 70c6 3 18 3 24 0" stroke="#e3a35c" stroke-width="2" fill="none"/><path d="M14 98h76" stroke="var(--gold)" stroke-width="3" stroke-linecap="round"/><path d="M40 44c-3-5 3-8 0-13M52 46c-3-6 3-9 0-15M64 44c-3-5 3-8 0-13" stroke="var(--gold)" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/></svg>`,
  tema: { gold: "#f2b84b", goldInk: "#2a1a03", glow: "#33240c", hero1: "#5e4116", hero2: "#1b140a", lineAcc: "#56401a" },
};
