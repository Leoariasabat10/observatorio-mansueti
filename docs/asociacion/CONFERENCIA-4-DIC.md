# Conversatorio del 4 de diciembre de 2026: análisis del video y publicación

Página: `/asociacion/actividades/2026-12-04-conversatorio-vision-laboral-multipais`. Contenido: `src/content/asociacion-actividades/2026-12-04-conversatorio-vision-laboral-multipais.md`. Material de trabajo (fuera del repositorio): `PAGINA JUANA/CONFERENCIA_4_DICIEMBRE/`.

## 1. Archivo recibido

| Dato | Valor |
|---|---|
| Archivo | `EVENTO INTERNACIONA-20261205_001203UTC-Meeting Recording.mp4` (grabación de Microsoft Teams) |
| Formato | MP4, video H.264, audio AAC |
| Duración | 2 h 07 min 49 s (7669 s) |
| Resolución | 1920×1080, **16 fps** (la frecuencia de Teams en vista de galería) |
| Audio | **Mono, 16 kHz**, ~68 kbit/s: calidad de videollamada, inteligible, sin música |
| Tamaño | 1,03 GB (~1,07 Mbit/s) |
| Fecha verificada | El nombre del archivo marca el inicio de la grabación: 2026-12-05 00:12 UTC = **4 de diciembre de 2026, 7:12 p. m. en Colombia**. Coincide con la convocatoria (viernes 4 de diciembre, 7:00 p. m., hora de Colombia). El año no se dedujo del día y el mes. |
| Contenido | Vista de galería de Teams con el nombre de cada participante en su recuadro. Más de 130 asistentes conectados en el momento de mayor asistencia (contador «+133»). La grabación empieza con la sesión ya en curso, durante las palabras de bienvenida: los primeros ~12 minutos no quedaron grabados. |

## 2. Participantes verificados

Verificados con dos fuentes independientes: la etiqueta de Teams de cada recuadro y la presentación oral de la moderación. Todos coinciden con el afiche oficial.

- Ponentes: Mauricio César Arese (Argentina), Martín P. Ermida Fernández (Uruguay), César Bernal (Paraguay), Domingos Savio Zainaghi (Brasil), Nelson Lobos Camerati (Chile), Manfredo Menacho (Bolivia; conectado como «Manfredo», **no pudo exponer por problemas de conectividad**, según la moderación), Carlos Andrés Ballén (Colombia; Teams: «Andres Ballen», la moderación lo presenta con nombre completo), Pedro Cruz Rodríguez (Ecuador), Luis Serrano Díaz (Perú).
- Moderación: Juana María Montenegro, María Camila Segura Montenegro y Yaneth Vargas Sandoval.
- No se publican los nombres de los asistentes que se ven truncados en la columna derecha. Las capturas de la galería se recortaron para excluirlos.
- No se publican las autoridades universitarias mencionadas en la apertura: la transcripción automática no permite confirmar sus nombres.

## 3. Transcripción

Transcripción local con faster-whisper (sin enviar el audio a ningún servicio externo): modelo `tiny` para la sesión completa (el equipo, un i5-6200U, tardaría ~8 h con `small`) y `small` para verificar pasajes concretos. Archivos en `CONFERENCIA_4_DICIEMBRE/analisis/`. **No se publica la transcripción**: tiene errores de reconocimiento en nombres y términos jurídicos. El resumen de la página se redactó a partir de ella y verificando los pasajes clave. Si se quieren subtítulos, conviene usar los automáticos de YouTube y corregirlos a mano.

## 4. Alojamiento del video: comparación

| | YouTube (canal de la ASDTSS) | Vimeo | CDN / Vercel Blob | Hosting actual (Vercel, carpeta `public/`) |
|---|---|---|---|---|
| Costo | Gratis | De pago para quitar marca y anuncios (~US$ 12 al mes o más) | Pago por GB servido: 2 h × 1 GB por visita completa | Ancho de banda del plan; el archivo de 1 GB excede los límites prácticos del despliegue y del repositorio |
| Calidad | Recodifica en varias calidades y ajusta según la conexión del visitante | Igual, sin anuncios | La que se suba, sin calidad adaptativa | Igual que CDN |
| Velocidad | Excelente (streaming adaptativo) | Excelente | Buena, pero descarga progresiva | Buena |
| Control | Medio: recomendaciones al final (se reduce con `rel=0`) | Alto | Total | Total |
| Publicación | La clienta sube el video desde su cuenta | Igual | Hace falta subirlo técnicamente | Hace falta un commit de 1 GB (inadmisible en Git) |
| SEO | Doble descubrimiento: Google y YouTube (el segundo buscador). VideoObject con `embedUrl` en la página propia | Solo la página | Solo la página, con `contentUrl` | Igual |

**Recomendación: YouTube, en un canal de la ASDTSS, como video público, incrustado en la página de la Asociación.** Se sube el archivo original tal como está, sin recodificar, para no perder calidad (YouTube lo procesa). No se sube nada a Git.

## 5. Antes de publicar el video (bloqueante)

La convocatoria publicada decía «**La sesión no se grabará: la participación es en directo**». Por eso, antes de publicar la grabación, la ASDTSS debe confirmar por escrito que:

1. los nueve ponentes y las tres moderadoras autorizan la difusión pública del video, y
2. la Asociación (y, si corresponde, la universidad coorganizadora) está de acuerdo.

Mientras tanto, la página se puede publicar **sin el video**, con la memoria del evento, ponentes, temas, portada y galería, y sin VideoObject.

## 6. Cuando el video esté en YouTube

En el archivo de contenido, completar `video.youtube` con el id del video y ajustar `video.subido` a la fecha de subida. Opcional: en `src/content/webinars/2026-12-04-vision-laboral-multipais.md`, agregar `grabacion: /asociacion/actividades/2026-12-04-conversatorio-vision-laboral-multipais` para que el Observatorio muestre «La grabación está disponible». Hacer commit y push. El reproductor, el VideoObject y la entrada `<video:video>` del sitemap aparecen solos.

Ficha sugerida para YouTube: título «Visión laboral multipaís: aguinaldo, gratificación y prima navideña | Conversatorio ASDTSS, 4 de diciembre de 2026»; descripción: el resumen de la página, el enlace a la página de la Asociación y los capítulos (ver la sección «Temas tratados» de la página).
