# Inventario de contenido de Facebook (ASDTSS)

Fuente: https://www.facebook.com/ASDTSS (página «Sudamericana Ssdtsshm»), leída el 1 de diciembre de 2026 desde el Chrome con sesión iniciada. Solo lectura: sin reacciones, comentarios ni mensajes. Se leyeron las 18 publicaciones más recientes visibles. Por el límite de la skill `actualidad-facebook` (15 publicaciones por página y por vez, para no arriesgar la cuenta), no se recorrió el historial más antiguo.

Varias publicaciones aparecen en la página de la ASDTSS porque el Observatorio la etiqueta («Observatorio… está con Sudamericana Ssdtsshm»).

## Integrado al sitio en esta tanda

| Fecha FB | Pieza | Sección destino | País | Qué se hizo |
|---|---|---|---|---|
| 20 nov 2026 | «Agenda Laboral Internacional \| Diciembre 2026» | Agenda Laboral Internacional | DO | 6.º Congreso Mundial CIELO Laboral (Santo Domingo, 2-4 dic). Se verificó fuera de Facebook: convocatoria de CCOO, sede PUCMM. |
| 26 nov 2026 | Video «¡La visión laboral traspasa fronteras!» (invitación al conversatorio del 4 dic) | Agenda + Programa académico | Varios | El conversatorio ya estaba en el Programa académico. Se agregó también a la Agenda. |
| 3 nov 2026 | «Participación en el II Congreso Mundial de Jóvenes Juristas» (video 1:26) | Voces del Derecho + Agenda | AR | Entró en Voces como exposición del Dr. Mauricio César Arese, con enlace al video en Facebook, y en la Agenda como evento realizado (Córdoba, 29 oct). Ya estaba en Actualidad. |
| 5 nov 2026 | «Sigan el 2.º día del Primer Congreso…» (Universidad Regional de Guatemala) | Agenda | GT | Evento realizado (4-6 nov, virtual), con los datos de la invitación de ASGUATRA que ya estaba en Actualidad. |
| 17-18 nov 2026 | Palabras de bienvenida del presidente César Arese | Voces del Derecho (destacado) | AR | Se usa el video editado que ya estaba en el sitio (`public/video/mensaje-arese.mp4`). |

## Ya estaba en el sitio (sin cambios)

19 nov «El panorama laboral en Sudamérica» (Latitud, edición noviembre) · 9 nov «Colombia: la reforma pensional…» · 9 nov «¡Invitación especial!» (encuentro sobre la reforma pensional) · 5 nov «La seguridad y salud en el trabajo frente al cambio climático» · 4 nov «Hoy en Paraguay» · 4 nov «Paraguay avanza en la formalización laboral» · 29 oct «Actualidad laboral en Ecuador».

## Pendiente de decisión (no se publicó)

| Fecha FB | Pieza | Motivo |
|---|---|---|
| 20 nov 2026 | Agenda de diciembre: conferencia regional de la OIT en Lima (24-25 nov) | No hay fuente oficial verificable, y la conferencia ya ocurrió. |

## Descartado

| Fecha FB | Pieza | Motivo |
|---|---|---|
| 25 nov 2026 | «Trabajo sin miedo, vivir con dignidad» (25 de noviembre, Día Internacional de la Eliminación de la Violencia contra la Mujer) | Pieza de efeméride marcada por Facebook como «Contenido de IA», sin información jurídica propia. |
| 3 nov 2026 | «Si defendemos el trabajo, defendemos la dignidad…» | Mensaje genérico, sin información verificable. |
| — | 3 publicaciones sin texto legible en el feed | No se pudo verificar su contenido. |

## Imágenes

No se descargaron imágenes nuevas de Facebook en esta tanda. Las de Voces y Agenda son archivos que el sitio ya tenía (`public/video/`, `public/actualidad/`), y así no hay enlaces que dependan del CDN de Facebook.

## Segunda pasada (2 de diciembre de 2026)

Fuente adicional: fototeca del Observatorio (https://www.facebook.com/profile.php?id=61595918491051&sk=photos), que publica en nombre de la ASDTSS. La pestaña Información de la ASDTSS solo indica «Creador(a) digital»: no tiene descripción, correo, teléfono ni otras redes.

| Fecha FB | Pieza | Sección destino | Qué se hizo |
|---|---|---|---|
| 20 nov 2026 | Segunda entrega de Latitud: 5 láminas (Chile, Guyana, Surinam, Uruguay, Venezuela) | Latitud Sudamericana + Por país | Se capturaron del visor de Facebook (1264×711, sin controles), se pasaron a WebP en `public/latitud/2026-11/` y se sumaron a la edición de noviembre, que ahora cubre los 12 países. Copias de referencia en `data/actualidad/originales/` (no se suben a git). |
| 20 nov 2026 | Afiche «VI Seminario de Derecho Previsional» (São Paulo, 3 dic) | Agenda | El afiche identifica al organizador: Comisión de Derecho Previsional de la OAB/SP. Ahora se publica. |
| 20 nov 2026 | Afiche «6.º Congreso Mundial CIELO Laboral» | Agenda | Se agregó la temática principal que figura en el afiche. |
| 24 nov 2026 | «Hacia la igualdad salarial: Foro Regional de Intercambio» (Brasilia, 24-27 nov) | Agenda | Organizan la OIT y el Gobierno de Brasil, según los logos del afiche. Evento realizado. |

Sigue sin publicarse la conferencia de la OIT en Lima (24-25 nov): Facebook dejó de responder antes de que se pudiera leer su afiche. La última publicación de las dos páginas sigue siendo del 26 de noviembre de 2026.

## Participantes con foto

Fuente local: `flyer orden/FOTOGRAFIAS_PROCESADAS/` (12 personas: `_personas.json`, `informacion.txt` por persona, recortes en PNG). Se optimizaron a WebP 4:5 (480×600) en `public/participantes/` y quedaron en `src/content/participantes.ts`, con cargos verificables tomados del acta fundacional y del programa del 4 de diciembre.
