// Demo de Pizzería-burguer Los Jarabos. Nombre, dirección, nota, reseñas y lo que destacan
// (pizza mediterránea, hamburguesas en pan de mollete): Google Maps (2/12/2026).
// Google no tiene su horario: horario, carta y precios son de ejemplo.
window.DEMO = {
  slug: "los-jarabos",
  ajustes: {
    nombre: "Los Jarabos", tipo: "Pizzería y hamburguesería", ciudad: "Añover de Tajo",
    lema: "Pide tu pizza y recógela sin esperar", valoracion: 4.7, num_resenas: 83,
    direccion: "Pl. Colón, 13", whatsapp: "",
  },
  horario: { 3: [["20:00", "23:30"]], 4: [["20:00", "23:30"]], 5: [["20:00", "00:00"]], 6: [["13:00", "16:00"], ["20:00", "00:00"]], 0: [["13:00", "16:00"], ["20:00", "23:30"]] },
  pedidos: {
    prepMin: 20,
    horario: { 3: [["20:00", "23:15"]], 4: [["20:00", "23:15"]], 5: [["20:00", "23:45"]], 6: [["13:00", "15:45"], ["20:00", "23:45"]], 0: [["13:00", "15:45"], ["20:00", "23:15"]] },
  },
  carta: [
    { cat: "Pizzas", items: [
      { id: "p1", nombre: "Pizza mediterránea", precio: 11, top: true, descr: "Con muchos ingredientes, la que más recomiendan en Google." },
      { id: "p2", nombre: "Pizza barbacoa", precio: 11, top: true },
      { id: "p3", nombre: "Pizza cuatro quesos", precio: 10.5 },
      { id: "p4", nombre: "Pizza carbonara", precio: 10.5 },
      { id: "p5", nombre: "Pizza jamón y queso", precio: 9 },
      { id: "p6", nombre: "Pizza hawaiana", precio: 10 },
      { id: "p7", nombre: "Pizza margarita", precio: 8 },
    ] },
    { cat: "Hamburguesas en pan de mollete", items: [
      { id: "h1", nombre: "Hamburguesa clásica", precio: 8.5, top: true, descr: "Ternera, lechuga, tomate y queso, en pan de mollete." },
      { id: "h2", nombre: "Hamburguesa con huevo y bacon", precio: 9.5, top: true },
      { id: "h3", nombre: "Hamburguesa doble con queso", precio: 11 },
      { id: "h4", nombre: "Hamburguesa de pollo crujiente", precio: 9 },
    ] },
    { cat: "Para acompañar", items: [
      { id: "e1", nombre: "Patatas fritas", precio: 3.5 },
      { id: "e2", nombre: "Patatas bravas", precio: 5 },
      { id: "e3", nombre: "Alitas de pollo", precio: 7 },
      { id: "e4", nombre: "Nuggets de pollo", precio: 6 },
    ] },
    { cat: "Bebidas", items: [
      { id: "b1", nombre: "Refresco", precio: 2 },
      { id: "b2", nombre: "Cerveza", precio: 2 },
      { id: "b3", nombre: "Agua", precio: 1.5 },
    ] },
  ],
  resenas: [
    { nombre: "Reseña de Google", texto: "Pizzas y hamburguesas en pan de mollete recomendables porque están riquísimas.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Buena carta, variada y a buenos precios.", estrellas: 5 },
    { nombre: "Gemma M. · Google", texto: "La primera vez que las probaba y la pizza mediterránea estaba buenísima, con muchos ingredientes. ¡Repetiremos!", estrellas: 5 },
  ],
  nombres: ["Javier", "Lucía", "Antonio", "María", "Manuel", "Carmen", "David", "Laura", "José", "Ana", "Iván", "Marta", "Pablo", "Elena", "Sergio", "Andrea", "Raúl", "Paula", "Alberto", "Rocío", "Miguel", "Cristina", "Jorge", "Sara", "Rubén", "Nerea", "Álvaro", "Alba"],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><circle cx="54" cy="70" r="36" fill="#d99a4e"/><circle cx="54" cy="70" r="30" fill="#b8402f"/><circle cx="54" cy="70" r="30" fill="none" stroke="#e9c46a" stroke-width="5" stroke-dasharray="7 5" opacity=".75"/>${[[44, 58], [66, 62], [50, 80], [68, 82], [40, 74], [58, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="#7a1f17"/>`).join("")}<path d="M54 70L84 56" stroke="#1a0f0c" stroke-width="2"/><path d="M54 70L78 92" stroke="#1a0f0c" stroke-width="2"/></svg>`,
  tema: { gold: "#ef6a55", goldInk: "#2a0805", glow: "#33150f", hero1: "#5e2419", hero2: "#1b0f0c", lineAcc: "#5a2a20" },
};
