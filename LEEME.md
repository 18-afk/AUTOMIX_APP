# AutoMix MX 3.9: tus playlists de YouTube

- En **+** toca **Playlist de YouTube** (también está en Configuración), entra con tu cuenta de Google y elige una lista. AutoMix la compara con lo que ya tienes, arma la misma playlist con las que coinciden y te enseña las que te faltan.
- Las dudosas (en vivo, remix, nombre parecido) salen aparte en **¿Es la misma?** para que tú decidas.
- Si después agregas las que faltaban, abre la misma lista y toca **Actualizar tu playlist**.
- Si una lista de YouTube Music no sale, pega su link.
- Solo lee tus listas: no reproduce, baja ni mezcla nada de YouTube, porque sus reglas no lo permiten.
- **Una sola vez:** en el proyecto de Google Cloud donde está tu ID de cliente, habilita **YouTube Data API v3**. La cuenta que uses debe estar como usuario de prueba, igual que con Drive.

# AutoMix MX 3.2: playlists y selección múltiple

- **Playlists:** en Biblioteca toca **+ Playlist** para crear una. Cada playlist sale como chip junto a Todo/Canciones/Videos, en la barra lateral (compu) y en Inicio ("Tus playlists"). Adentro: Reproducir, Aleatorio, Renombrar y Borrar (borrar la playlist no borra tus canciones).
- **Seleccionar varios:** toca **Seleccionar** (o mantén presionado un video/canción). Marca los que quieras, o **Todos**, y luego **+ Playlist**, **Reproducir**, **Eliminar**, o **Quitar** (dentro de una playlist).
- También en el menú ⋯ de cada canción: **Agregar a playlist** y **Quitar de esta playlist**.
- El respaldo (Configuración) ahora también guarda tus playlists.

# AutoMix MX 3.1: Configuración, letras, modo fiesta y más fluida

- **Más fluida:** el efecto de vidrio ahora solo hace el desenfoque real en lo que flota (barra de abajo, mini reproductor, menús). Los fondos ya no se mueven en cada cuadro y el análisis de BPM corre solo cuando el celular está desocupado. En Configuración puedes elegir el efecto **Ligero** (lo más fluido), **Normal** o **Máximo**.
- **Configuración** (engrane en Inicio): Audio (Auto Mix, fundido, volumen parejo, ecualizador), Google Drive (cuenta, carpeta, video o solo audio, solo con WiFi), Almacenamiento (cuánto ocupa y botones para borrar), Apariencia (tema, color, efecto glass), Respaldo (exportar/importar), Acerca de (versión y buscar actualizaciones).
- **Volumen parejo:** cada canción se mide al analizarla y se ajusta para que todas suenen al mismo nivel (en compu y Android; en iPhone Apple no deja).
- **Letras:** botón de globito en el reproductor. Las busca gratis en lrclib.net y, si vienen con tiempos, se van resaltando con la canción (tocas una línea y salta ahí). Si no la encuentra, la pegas o cargas un archivo .lrc.
- **Estadísticas:** tiempo escuchado, lo más escuchado y tus artistas. También sale "Lo más escuchado" en Inicio.
- **Modo fiesta:** botón en el reproductor. Pantalla completa con portada gigante que late al BPM, visualizador, reloj y botón Mixear grande.
- **Pantalla bloqueada del iPhone:** ahora muestra anterior/siguiente (antes salían los de 10 segundos) y el estado de pausa correcto.

# AutoMix MX: Google Drive, liquid glass y app en tu iPhone

## Lo nuevo
- **Google Drive:** en el botón **+** toca **Desde Google Drive**, entra a tu carpeta y toca **Agregar**. Se bajan solos, **uno por uno**, directo al almacenamiento del celular o la compu, así que aguanta cientos de videos sin trabarse. Puedes seguir usando la app mientras bajan, pausar y continuar después (si cierras la app, sigue donde se quedó).
- **Solo audio:** al elegir la carpeta puedes escoger **Video completo** o **Solo audio**. Solo audio saca el sonido del video sin perder calidad y pesa como 10 veces menos (400 videos de 50 MB = 20 GB; en solo audio, unos 2 GB). Se guarda la miniatura del video como portada.
- **Diseño liquid glass:** botones y barras de vidrio con brillo en los bordes, fondo con colores que se mueven y que toma los colores de la canción que suena, pestañas con una "gota" que se desliza.
- **Cola y temporizador:** en el reproductor completo, el botón de la lista muestra lo que sigue (tocas para saltar, la X para quitar) y un temporizador para dormir (15, 30, 45 min, 1 hora o al terminar la canción).
- **Instalar en iPhone:** el botón de descarga en Inicio te enseña los pasos. Ya instalada se abre a pantalla completa, sin la barra ni el link de Safari.

## Para que funcione Google Drive (una sola vez)
Google pide que cada app tenga su "ID de cliente". Es gratis:
1. Entra a console.cloud.google.com y crea un proyecto (ej. AutoMix).
2. Busca **Google Drive API** y toca **Habilitar**.
3. En **Google Auth Platform**: nombre de la app y tu correo, tipo **Externo**, y en **Público** agrégate como **usuario de prueba**.
4. En **Clientes** crea uno de tipo **Aplicación web**; en "Orígenes de JavaScript autorizados" pon `https://18-afk.github.io`.
5. Copia el ID de cliente y pégalo en la app (o ponlo en `DRIVE_CLIENT_ID` dentro de index.html para no pegarlo en cada dispositivo).

Google avisa "Google no verificó esta app" la primera vez: toca **Continuar** (la app es tuya). El permiso dura una hora; si bajas muchos, la barra dirá "Toca para seguir".

# Antes: diseño nuevo + Quitar voz

## Qué cambió
- **Diseño nuevo**, estilo app de música moderna: fondo blanco o negro según tu celular/compu (modo claro y oscuro), títulos grandes, portadas cuadradas grandes y barras de vidrio translúcido.
- **Celular:** pestañas abajo (Inicio, Biblioteca, Quitar voz, Buscar) y el mini reproductor flotando encima.
- **Compu:** barra lateral a la izquierda y el reproductor arriba (con Auto Mix, Mixear y volumen siempre a la mano).
- **Reproductor completo** con la portada en grande y el fondo hecho con los colores de la portada, difuminados y en movimiento. La portada se encoge cuando pausas.
- **Portadas reales:** al agregar MP3 o M4A se leen la portada, el título y el artista que traen guardados. Las canciones sin portada reciben una de colores con su nombre.
- **Inicio** con secciones: Mezcla automática, Escuchado recientemente, Agregado recientemente, Videos, Favoritas, Para la fiesta (118 BPM o más) y Tranquilas.
- **Buscar** por nombre, artista, BPM o tono, y categorías para explorar.
- Todo lo de antes sigue: Auto Mix con fundido, Mixear (tecla M), fade, ecualizador, modos, BPM y tono, favoritas, video en ventana flotante, música con la pantalla bloqueada.

## Quitar voz (nuevo)
Subes una canción o un video (o eliges uno de tu biblioteca) y te devuelve la pista instrumental. Todo pasa en tu dispositivo; no se sube nada a ningún servidor.
- **Con IA (mejor):** usa el modelo Demucs v4 de Meta. Deja la música limpia. La primera vez descarga el modelo (98 MB) y se queda guardado. En compu con Chrome o Edge tarda de 1 a 3 minutos por canción; sin aceleración por GPU va más lento (unos 3 minutos por cada minuto de canción).
- **Rápido:** quita lo que está grabado al centro (casi siempre la voz). Listo en segundos, sin descargar nada, pero puede quedar un eco de la voz.
- Puedes escuchar **Original / Instrumental / Solo voz**, descargar el instrumental o la voz en **MP3**, o **guardarlo en tu biblioteca** (sección Instrumentales) para mezclarlo con Auto Mix. Si era un video, se guarda el video con la música sin voz.

## Cómo actualizar tu página
Lo mínimo: sube a tu repositorio `index.html` y `sw.js`, reemplazando los anteriores. Con eso ya funciona todo, la IA incluida: si falta la carpeta `vendor`, la app baja el motor de IA de internet la primera vez (25 MB) y lo guarda.

Opcional: sube también la carpeta `vendor` (crea la carpeta en GitHub y arrastra sus archivos). Así la IA arranca un poco más rápido la primera vez. Tus canciones no se pierden.

Si después de subirla ves el diseño viejo, cierra la app y ábrela otra vez (la primera vez se actualiza sola).

## Límites honestos
- **iPhone:** Apple no deja cambiar el volumen desde una página web y corta el ecualizador al bloquear, así que ahí el Auto Mix cambia de canción sin encimarlas y no aparece el control de volumen. La IA en iPhone puede ir muy lenta o quedarse sin memoria en canciones largas: para eso mejor la compu, o el modo Rápido.
- Quitar voz acepta hasta 20 minutos por archivo.
- El modelo de IA es de Meta y es para uso personal.
