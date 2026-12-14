# Demos de app de reservas

Copias de la app de peluquería (`Desktop\app-peluqueria`) con el nombre de tres peluquerías de Añover,
para enseñárselas en persona.

| Carpeta | Negocio | Colores |
|---|---|---|
| `les-belles/` | Les Belle's · C. Manuel de Falla, 4 | rosa |
| `anna-oliva/` | Peluquería Anna Oliva · C. San Antón, 3 | verde oliva |
| `estypel/` | Estypel · C. Esparteros, 13 | turquesa |
| `fisio-marise/` | Fisioterapia Marisé · C. Maestro Marino, 3B | azul |
| `elena-contreras/` | Fisioterapeuta Elena Contreras · Alameda de la Sagra (sin ficha en Google: todo de ejemplo salvo nombre y pueblo) | verde menta |
| `divet/` | Centro Veterinario Divet · Alameda de la Sagra | ámbar |
| `neumaticos-nacar/` | Neumáticos Nácar · Tr.ª el Desvío, 36 | naranja |
| `los-jarabos/` | Los Jarabos · Pl. Colón, 13 (pedidos para recoger) | rojo tomate |
| `vanesa-cuesta/` | Centro de Estética Vanesa Cuesta · Casarrubuelos | lila |
| `dental-sixto/` | Clínica dental Sixto · C. Prim, 16 | turquesa claro |
| `guau-petes/` | Guau Petes, peluquería canina · Mocejón | rosa |
| `talleres-cipauto/` | Talleres Cipauto · Tr.ª el Desvío, 30 | azul |
| `asador-pio-pio/` | Asador Don Pío Pío · C. Padilla, 15 (encargos para recoger) | dorado |
| `talleres-royfer/` | Talleres Royfer · Av. de Madrid, 94, Añover de Tajo (datos de Google; servicios y precios de ejemplo) | rojo |
| `taller-santa-barbara/` | Taller Santa Bárbara · Av. de Portugal, Pantoja (datos de Google; servicios y precios de ejemplo) | ámbar |
| `peluqueria-maiden/` | Maiden · C. Tahona Vieja, 24, Alameda de la Sagra (datos de Google; servicios y precios de ejemplo) | morado |
| `we-hair-salon/` | WE Hair Salon · C. Alcázar, 23, Mocejón (datos de Google; servicios y precios de ejemplo) | rosa |
| `peluqueria-pinardo/` | Pinardo · Pl. Cerro Palacio, Mocejón (datos de Google; servicios y precios de ejemplo) | verde |
| `tg-barbers/` | Tg Barber's · Av. de Portugal, 36, Pantoja (datos de Google; servicios y precios de ejemplo) | cian |
| `peluqueria-colors/` | Peluquería Color's · C. Colón, 3, Borox (datos de Google; servicios y precios de ejemplo) | coral |
| `pachas-peluqueros/` | Pachas Peluqueros · Av. de la Sagra, 82, Numancia de la Sagra (datos de Google; servicios y precios de ejemplo) | dorado |
| `estetica-amparo/` | Estética Amparo · C. Padilla, 18, Pantoja (datos de Google; servicios y precios de ejemplo) | lila |
| `fisio-maria-gamero/` | Fisioterapia María Gamero · C. Juncal, 6, Alameda de la Sagra (datos de Google; servicios y precios de ejemplo) | turquesa |

## Qué es real y qué es de ejemplo
- **Real** (de Google Maps, 2/12/2026): nombre, dirección, nota y número de reseñas. En los negocios que no son peluquerías, también el horario (salvo Los Jarabos y la clínica dental Sixto, que no lo tienen en Google), frases de sus reseñas, nombres del equipo que salen en las reseñas (Divet, Guau Petes, Vanesa Cuesta) y lo que más destacan las reseñas de Los Jarabos y Pío Pío.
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
- **Modo reserva de mesa:** sigue en el código (`D.reservas` en negocio.js) aunque ahora no lo usa ninguna demo.
- **Los Jarabos y Pío Pío:** pedidos en tres columnas (nuevos, en preparación y listos), con botón para avisar por WhatsApp cuando está listo. También tiene facturación, lo más vendido, carta y precios, y clientes.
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
