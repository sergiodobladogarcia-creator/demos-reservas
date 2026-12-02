# Demos de app de reservas

Copias de la app de peluquería (`Desktop\app-peluqueria`) con el nombre de tres peluquerías de Añover,
para enseñárselas en persona.

| Carpeta | Negocio | Colores |
|---|---|---|
| `les-belles/` | Les Belle's · C. Manuel de Falla, 4 | rosa |
| `anna-oliva/` | Peluquería Anna Oliva · C. San Antón, 3 | verde oliva |
| `estypel/` | Estypel · C. Esparteros, 13 | turquesa |
| `fisio-marise/` | Fisioterapia Marisé · C. Maestro Marino, 3B | azul |
| `divet/` | Centro Veterinario Divet · Alameda de la Sagra | ámbar |
| `neumaticos-nacar/` | Neumáticos Nácar · Tr.ª el Desvío, 36 | naranja |
| `la-espuela/` | Mesón La Espuela · C. Prim, 51 (reserva de mesa) | cobre |
| `los-jarabos/` | Los Jarabos · Pl. Colón, 13 (pedidos para recoger) | rojo tomate |

## Qué es real y qué es de ejemplo
- **Real** (de Google Maps, 2/12/2026): nombre, dirección, nota y número de reseñas. En los 5 negocios nuevos, también el horario (salvo Los Jarabos, que no lo tiene en Google), frases de sus reseñas, los nombres de las veterinarias de Divet y los platos que más mencionan las reseñas de La Espuela y Los Jarabos.
- **De ejemplo:** servicios, carta, precios y, en las peluquerías, horario, fotos y textos de reseñas. También las citas, reservas, pedidos y clientes del panel. La etiqueta "DEMO" de arriba lo indica.
- WhatsApp e Instagram están vacíos a propósito. Así, si alguien prueba la demo, no le llegan mensajes al negocio.

## Panel del profesional
Cada demo tiene su panel en `panel.html` (por ejemplo `les-belles/panel.html`). También se llega desde la página de inicio de las demos.
- **Acceso:** pide correo y contraseña. En la demo vale cualquiera, y ya vienen rellenados.
- **Agenda:** citas del día por profesional, con lo previsto, lo cobrado y la ocupación. Puedes marcar una cita como hecha o como "no vino", crear citas y bloquear huecos.
- **Facturación:** hoy, esta semana, este mes y el mes pasado; ticket medio; lo previsto en citas ya reservadas; una gráfica de los últimos 30 días; lo que más facturas; y qué parte de las citas entra por la app.
- **Clientes:** clientes frecuentes, los que hace tiempo que no vienen (con un WhatsApp para recuperarlos) y la lista completa con visitas y gasto.
- **Servicios y precios, equipo y horario, fotos y datos del negocio:** lo que cambies se ve al momento en la app de clientes.
- **Datos de ejemplo:** trae unos dos meses de citas inventadas para que haya números que enseñar. "Reiniciar datos de la demo" vuelve a dejarla como al principio.
- Una reserva hecha en la app aparece en el panel, siempre que sea en el mismo navegador.

## Panel de hostelería
- **La Espuela:** reservas del día agrupadas por hora (con comensales, avisos y botones «Han venido», «No vino» y «Recordar»), carta y precios, resumen de comensales y clientes.
- **Los Jarabos:** pedidos en tres columnas (nuevos, en preparación y listos), con botón para avisar por WhatsApp cuando está listo. También tiene facturación, lo más vendido, carta y precios, y clientes.
- Un pedido o reserva hecho en la app suena y sale en el panel si está abierto en otra pestaña del mismo navegador. En el móvil, haz la reserva y luego abre el panel.

## Cómo funciona
- No usa base de datos: `comun/js/demo.js` hace de base de datos y guarda todo solo en el navegador. La app de clientes y el panel comparten esos datos.
- Cada demo tiene su `negocio.js` con los datos y los colores. Para cambiar precios o servicios, edita solo ese archivo y pulsa «Reiniciar datos de la demo» en el panel, porque el navegador guarda los datos de la primera vez.
- Las fotos que subas desde el panel solo se ven hasta que recargues la página.

## Verlas en el ordenador
Desde el Escritorio: `python -m http.server 5176 --directory demos-peluquerias` y abre http://localhost:5176

Copia del panel original: `comun/js/panel.js` es el de `app-peluqueria` con la sección de Facturación y la de clientes frecuentes añadidas. Si gustan, hay que pasar esas dos mejoras también a la app real.

## Cuando un negocio contrate
1. Crear su proyecto de Supabase con el mismo esquema que `app-peluqueria`.
2. Copiar `app-peluqueria` entera y cambiar el `supabase.js` por las claves del nuevo proyecto.
3. Meter sus datos reales desde `panel.html`: servicios, horario, equipo y fotos.
