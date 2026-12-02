// Datos de la demo de Les Belle's. Nombre, dirección y nota son los de Google Maps (2/12/2026).
// Servicios, precios, equipo y horario son de ejemplo: se cambian con los datos reales.
window.DEMO = {
  slug: "les-belles",
  ajustes: {
    nombre: "Les Belle's", tipo: "Peluquería y estética", ciudad: "Añover de Tajo",
    lema: "Tu pelo y tu piel, en buenas manos", valoracion: 4.9, num_resenas: 50,
    direccion: "C. Manuel de Falla, 4", whatsapp: "", instagram: "", portada_url: "",
    dias_reserva: 21, intervalo_min: 30, sellos: 8, premio: "Al completar la tarjeta, tratamiento capilar de regalo",
  },
  equipo: [
    { id: "p1", nombre: "Les Belle's", rol: "Peluquería y estética", color: "#e8a5b8" },
  ],
  servicios: [
    { id: "s1", cat: "Peluquería", nombre: "Lavar, cortar y peinar", min: 45, precio: 18, top: true, descr: "Corte a tu medida con lavado y peinado." },
    { id: "s2", cat: "Peluquería", nombre: "Lavar y peinar", min: 30, precio: 12 },
    { id: "s3", cat: "Peluquería", nombre: "Tinte de raíz", min: 60, precio: 26, top: true },
    { id: "s4", cat: "Peluquería", nombre: "Mechas", min: 90, precio: 45 },
    { id: "s5", cat: "Peluquería", nombre: "Balayage", min: 120, precio: 65, descr: "Incluye matiz y peinado." },
    { id: "s6", cat: "Peluquería", nombre: "Tratamiento de keratina", min: 120, precio: 70 },
    { id: "s7", cat: "Estética", nombre: "Manicura semipermanente", min: 45, precio: 18, top: true },
    { id: "s8", cat: "Estética", nombre: "Pedicura completa", min: 60, precio: 24 },
    { id: "s9", cat: "Estética", nombre: "Diseño de cejas", min: 15, precio: 7 },
    { id: "s10", cat: "Estética", nombre: "Lifting de pestañas", min: 60, precio: 32 },
    { id: "s11", cat: "Estética", nombre: "Limpieza facial", min: 60, precio: 35 },
  ],
  horario: {
    2: [["09:30", "13:30"], ["15:00", "19:30"]], 3: [["09:30", "13:30"], ["15:00", "19:30"]],
    4: [["09:30", "13:30"], ["15:00", "19:30"]], 5: [["09:30", "13:30"], ["15:00", "20:00"]],
    6: [["09:00", "14:00"]],
  },
  trabajos: [
    { titulo: "Balayage miel", estilo: "Color", servicio_id: "s5" },
    { titulo: "Corte bob", estilo: "Corte", servicio_id: "s1" },
    { titulo: "Mechas rubias", estilo: "Color", servicio_id: "s4" },
    { titulo: "Recogido de boda", estilo: "Peinado", servicio_id: "s2" },
    { titulo: "Melena con capas", estilo: "Corte", servicio_id: "s1" },
    { titulo: "Ondas al agua", estilo: "Peinado", servicio_id: "s2" },
  ],
  resenas: [
    { nombre: "Reseña de ejemplo", texto: "Aquí se mostrarán las reseñas de Google de Les Belle's.", estrellas: 5 },
    { nombre: "Reseña de ejemplo", texto: "Las clientas ven tu nota de 4,9 antes de reservar.", estrellas: 5 },
  ],
  tema: { gold: "#e8a5b8", goldInk: "#2a0f18", glow: "#3a1f2a", hero1: "#6b3a4c", hero2: "#1e1418", lineAcc: "#5a3040" },
};
