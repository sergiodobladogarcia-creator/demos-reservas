// Datos de la demo de Peluquería Anna Oliva. Nombre, dirección y nota son los de Google Maps (2/12/2026).
// Servicios, precios, equipo y horario son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "anna-oliva",
  ajustes: {
    nombre: "Peluquería Anna Oliva", tipo: "Peluquería", ciudad: "Añover de Tajo",
    lema: "Pide tu cita en un minuto", valoracion: "5.0", num_resenas: 44,
    direccion: "C. San Antón, 3", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 8, premio: "Al completar la tarjeta, peinado gratis",
  },
  equipo: [
    { id: "p1", nombre: "Anna", rol: "Estilista", color: "#a9b86a" },
  ],
  servicios: [
    { id: "s1", cat: "Mujer", nombre: "Lavar, cortar y peinar", min: 45, precio: 17, top: true },
    { id: "s2", cat: "Mujer", nombre: "Lavar y peinar", min: 30, precio: 11 },
    { id: "s3", cat: "Mujer", nombre: "Tinte completo", min: 75, precio: 30, top: true },
    { id: "s4", cat: "Mujer", nombre: "Tinte de raíz", min: 60, precio: 24 },
    { id: "s5", cat: "Mujer", nombre: "Mechas con gorro o papel", min: 90, precio: 42 },
    { id: "s6", cat: "Mujer", nombre: "Permanente", min: 90, precio: 40 },
    { id: "s7", cat: "Mujer", nombre: "Peinado de fiesta", min: 45, precio: 25, descr: "Recogidos y semirrecogidos para bodas y eventos." },
    { id: "s8", cat: "Hombre y niños", nombre: "Corte de caballero", min: 30, precio: 11, top: true },
    { id: "s9", cat: "Hombre y niños", nombre: "Corte infantil", min: 30, precio: 9 },
  ],
  horario: {
    2: [["09:30", "13:30"], ["16:00", "20:00"]], 3: [["09:30", "13:30"], ["16:00", "20:00"]],
    4: [["09:30", "13:30"], ["16:00", "20:00"]], 5: [["09:30", "13:30"], ["16:00", "20:00"]],
    6: [["09:00", "14:00"]],
  },
  trabajos: [
    { titulo: "Castaño chocolate", estilo: "Color", servicio_id: "s3" },
    { titulo: "Corte pixie", estilo: "Corte", servicio_id: "s1" },
    { titulo: "Recogido de comunión", estilo: "Peinado", servicio_id: "s7" },
    { titulo: "Mechas babylights", estilo: "Color", servicio_id: "s5" },
    { titulo: "Media melena", estilo: "Corte", servicio_id: "s1" },
    { titulo: "Ondas de fiesta", estilo: "Peinado", servicio_id: "s7" },
  ],
  resenas: [
    { nombre: "Reseña de ejemplo", texto: "Aquí se mostrarán las reseñas de Google de Anna Oliva.", estrellas: 5 },
    { nombre: "Reseña de ejemplo", texto: "Un 5,0 con 44 reseñas convence a cualquiera antes de reservar.", estrellas: 5 },
  ],
  tema: { gold: "#b5c46e", goldInk: "#161a06", glow: "#252a14", hero1: "#4d5530", hero2: "#171a10", lineAcc: "#424a26" },
};
