# AutoMix MX: diseño nuevo + Quitar voz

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
