// Datos de la demo de Estypel. Nombre, dirección y nota son los de Google Maps (2/12/2026).
// Servicios, precios, equipo y horario son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "estypel",
  ajustes: {
    nombre: "Estypel", tipo: "Peluquería y estética", ciudad: "Añover de Tajo",
    lema: "Reserva peluquería y estética desde el móvil", valoracion: 4.8, num_resenas: 34,
    direccion: "C. Esparteros, 13", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 8, premio: "Al completar la tarjeta, manicura de regalo",
  },
  equipo: [
    { id: "p1", nombre: "Estypel", rol: "Peluquería y estética", color: "#7fc8c4" },
  ],
  servicios: [
    { id: "s1", cat: "Peluquería", nombre: "Corte y peinado", min: 45, precio: 17, top: true },
    { id: "s2", cat: "Peluquería", nombre: "Peinado", min: 30, precio: 12 },
    { id: "s3", cat: "Peluquería", nombre: "Color completo", min: 75, precio: 30, top: true },
    { id: "s4", cat: "Peluquería", nombre: "Mechas", min: 90, precio: 44 },
    { id: "s5", cat: "Peluquería", nombre: "Corte de caballero", min: 30, precio: 11 },
    { id: "s6", cat: "Estética", nombre: "Manicura semipermanente", min: 45, precio: 17, top: true },
    { id: "s7", cat: "Estética", nombre: "Uñas de gel", min: 90, precio: 32 },
    { id: "s8", cat: "Estética", nombre: "Depilación de piernas (cera)", min: 30, precio: 16 },
    { id: "s9", cat: "Estética", nombre: "Depilación de cejas", min: 15, precio: 6 },
    { id: "s10", cat: "Estética", nombre: "Limpieza facial", min: 60, precio: 34 },
  ],
  horario: {
    2: [["09:30", "19:30"]], 3: [["09:30", "19:30"]], 4: [["09:30", "19:30"]],
    5: [["09:30", "19:30"]], 6: [["09:00", "14:00"]],
  },
  trabajos: [
    { titulo: "Rubio ceniza", estilo: "Color", servicio_id: "s3" },
    { titulo: "Corte long bob", estilo: "Corte", servicio_id: "s1" },
    { titulo: "Mechas caramelo", estilo: "Color", servicio_id: "s4" },
    { titulo: "Peinado de invitada", estilo: "Peinado", servicio_id: "s2" },
    { titulo: "Flequillo cortina", estilo: "Corte", servicio_id: "s1" },
  ],
  resenas: [
    { nombre: "Reseña de ejemplo", texto: "Aquí se mostrarán las reseñas de Google de Estypel.", estrellas: 5 },
    { nombre: "Reseña de ejemplo", texto: "Las clientas ven tu nota de 4,8 antes de reservar.", estrellas: 5 },
  ],
  tema: { gold: "#7fd0c8", goldInk: "#062220", glow: "#14302d", hero1: "#2f5a55", hero2: "#111a19", lineAcc: "#274a46" },
};
