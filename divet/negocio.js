// Demo del Centro Veterinario Divet. Nombre, dirección, horario, nota, reseñas y nombres del equipo: Google Maps (2/12/2026).
// Servicios y precios son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "divet",
  ajustes: {
    nombre: "Centro Veterinario Divet", tipo: "Veterinario", ciudad: "Alameda de la Sagra",
    lema: "Cuidamos a tu peludo como si fuera nuestro", valoracion: "5.0", num_resenas: 64,
    direccion: "Av. de Castilla la Mancha, 40", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 0, premio: "",
  },
  vocab: { negocio: "la clínica", profesional: "la veterinaria", repetir: "Pedir otra cita",
    extra: { label: "Tu mascota (nombre y especie)", placeholder: "Ej.: Toby, perro" } },
  equipo: [
    { id: "p1", nombre: "Raquel", rol: "Veterinaria", color: "#f0b65a" },
    { id: "p2", nombre: "Alicia", rol: "Veterinaria", color: "#9fd3a8" },
  ],
  servicios: [
    { id: "s1", cat: "Consultas", nombre: "Consulta general", min: 30, precio: 35, top: true },
    { id: "s2", cat: "Consultas", nombre: "Revisión de cachorro o gatito", min: 30, precio: 30, top: true },
    { id: "s3", cat: "Consultas", nombre: "Revisión geriátrica", min: 30, precio: 45 },
    { id: "s4", cat: "Prevención", nombre: "Vacunación", min: 30, precio: 40, top: true, descr: "Incluye revisión y cartilla al día." },
    { id: "s5", cat: "Prevención", nombre: "Desparasitación", min: 30, precio: 20 },
    { id: "s6", cat: "Prevención", nombre: "Microchip e identificación", min: 30, precio: 40 },
    { id: "s7", cat: "Pruebas", nombre: "Análisis de sangre", min: 30, precio: 60 },
    { id: "s8", cat: "Pruebas", nombre: "Ecografía", min: 30, precio: 55 },
    { id: "s9", cat: "Cuidados", nombre: "Corte de uñas", min: 30, precio: 10 },
  ],
  horario: {
    1: [["10:00", "14:00"], ["16:00", "19:00"]], 2: [["10:00", "14:00"], ["16:00", "19:00"]], 3: [["10:00", "14:00"], ["16:00", "19:00"]],
    4: [["10:00", "14:00"], ["16:00", "19:00"]], 5: [["10:00", "14:00"], ["16:00", "19:00"]], 6: [["10:00", "13:30"]],
  },
  trabajos: [],
  resenas: [
    { nombre: "Reseña de Google", texto: "Grandes profesionales y además encantadores con nuestros animalitos.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Excelente cuidado y dedicación para los gatos de nuestra asociación.", estrellas: 5 },
    { nombre: "Reseña de Google", texto: "Excelente trato y profesionalidad.", estrellas: 5 },
  ],
  nombres: ["Lucía", "Javier", "María", "Antonio", "Carmen", "David", "Laura", "Manuel", "Ana", "José", "Marta", "Francisco", "Elena", "Pablo", "Isabel", "Sergio", "Pilar", "Raúl", "Rocío", "Alberto", "Cristina", "Miguel", "Sara", "Jorge", "Silvia", "Rubén", "Teresa", "Álvaro"],
  notaEjemplo: (i) => "Mascota: " + ["Toby (perro)", "Luna (gata)", "Coco (perro)", "Nala (perra)", "Simba (gato)", "Rocky (perro)", "Kira (perra)", "Milo (gato)", "Lola (perra)", "Thor (perro)"][i % 10],
  heroSvg: `<svg class="hero-art" viewBox="0 0 100 125" aria-hidden="true"><g fill="var(--gold)" opacity=".9"><ellipse cx="50" cy="78" rx="17" ry="14"/><ellipse cx="30" cy="58" rx="7" ry="9"/><ellipse cx="43" cy="49" rx="7" ry="9.5"/><ellipse cx="57" cy="49" rx="7" ry="9.5"/><ellipse cx="70" cy="58" rx="7" ry="9"/></g></svg>`,
  tema: { gold: "#f0b65a", goldInk: "#2a1a04", glow: "#2e2312", hero1: "#5e4522", hero2: "#1a140c", lineAcc: "#4e3a1c" },
};
