# Asociación y Observatorio: diagnóstico, arquitectura y SEO

Fecha: 10 de diciembre de 2026. Dominio: `asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com` (Spaceship, DNS: solo `A @ → 76.76.21.21`, hosting Vercel, equipo *sabatcompany*, proyecto `observatorio-mansueti`, despliegue al hacer push a la rama `feat/actualidad-chrome`).

## 1. Diagnóstico del problema en Google

Lo que había en producción el 10-12-2026 (comprobado con `curl` sobre el sitio publicado):

| Señal | Raíz `/` | `/asociacion` |
|---|---|---|
| `<title>` | «Observatorio ASDTSS \| Observatorio de la **Asociación Sudamericana de Derecho del Trabajo** y la Seguridad Social» | «Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social (ASDTSS) \| Sitio oficial» |
| Meta description | «Observatorio de la Asociación Sudamericana… (ASDTSS)…» | «Sitio oficial de la Asociación Sudamericana… (ASDTSS)…» |
| Nombre de sitio (WebSite JSON-LD) | «Observatorio ASDTSS», con el nombre de la Asociación como `alternateName` | — |
| Navegación, logo, pie | Observatorio | Observatorio (la página de la Asociación usaba la cabecera y el pie del Observatorio) |

Causas:

1. **El dominio es el nombre de la Asociación, pero su raíz es el Observatorio.** Google da mucho peso a la página principal de un dominio para la búsqueda de ese nombre. Buscar «Asociación Sudamericana de Derecho del Trabajo» devuelve la raíz (el Observatorio) junto con `/asociacion`.
2. **El título y la descripción de la raíz contenían el nombre completo de la Asociación.** Las dos páginas competían por la misma consulta.
3. **Nombre de sitio incoherente.** Google admite **un solo nombre de sitio por dominio o subdominio, nunca por subcarpeta** ([documentación](https://developers.google.com/search/docs/appearance/site-names)). Ese nombre era «Observatorio ASDTSS», así que todos los resultados del dominio, también los de la Asociación, aparecían bajo el nombre del Observatorio.
4. **La Asociación no tenía identidad propia en el sitio:** ni navegación, ni marca, ni contenido vivo. Era una sola página dentro del Observatorio.
5. **Un prototipo indexable con el nombre equivocado.** `asociacion-mansueti.vercel.app` (fase 1, noviembre) sigue en línea con «Asociación Hugo Mansueti», enlaces `#`, «[Pendiente: correo oficial]», sin canónica ni robots.txt.

Lo que estaba bien y se conserva: HTTPS, http→308, `observatorio-mansueti.vercel.app`→301 al dominio, canónicas por página, robots.txt sin bloqueos, sitemap enviado (Search Console: «Correcto», 39 URL), sin `noindex` accidentales. `www.` y los subdominios **no pueden tener HTTPS**: el certificado admite como máximo 64 caracteres y el dominio ya tiene 63.

## 2. Relación institucional (con evidencia)

**Conclusión: el Observatorio es una iniciativa (dependencia) de la ASDTSS.** Corresponde a la opción A del brief.

- El logo oficial dice «OBSERVATORIO / Asociación Sudamericana de Derecho del Trabajo y la Seguridad Social – ASDTSS / "Hugo Roberto Mansueti"» (`assets-cliente/logo-observatorio-original.png`).
- El nombre oficial confirmado por la clienta (3-11-2026) es «Observatorio de la Asociación Sudamericana…».
- En la grabación del 4-12-2026, la moderación agradece a la Asociación Sudamericana «Hugo Roberto Mansueti» y a la AIDTSS «Guillermo Cabanellas». La convocatoria del sitio dice: «organizado por la ASDTSS a través del Observatorio».
- El acta fundacional (Asunción, 20-08-2026) constituye la ASDTSS. Su Junta Ejecutiva incluye a la Dra. Juana Montenegro, vicepresidenta de la ASDTSS y también del Observatorio.

Dudas que quedan abiertas (para la clienta): si el Observatorio tendrá autoridades propias distintas de la Junta, si la ASDTSS tiene un **logo propio** distinto del logo del Observatorio (hoy solo existe este) y si la ASDTSS tiene un correo, un teléfono o un canal de YouTube propios.

## 3. Comparación de arquitecturas

| Criterio | A. Un dominio, secciones | B. Subdominios | C. Dominios separados |
|---|---|---|---|
| Viabilidad técnica | Sí | **No**: certificado SSL imposible (más de 64 caracteres) | Sí, con un dominio nuevo y corto |
| Nombre de sitio separado en Google | No (uno por dominio) | Sí | Sí |
| Autoridad | Toda la autoridad en un solo dominio, compartida | Repartida | Repartida: el nuevo empieza de cero |
| Independencia de marca | Media: navegación, títulos y estilo propios | Alta | Máxima |
| Administración | Un repositorio, un despliegue, un CMS | Dos proyectos | Dos proyectos y dos renovaciones |
| Costo | 0 | 0 (inviable) | ~US$ 10-20 al año por dominio |
| Experiencia de usuario | Paso natural entre entidad matriz e iniciativa | Cambio de sitio | Cambio de sitio |
| Coherencia institucional | Refleja la jerarquía real (el Observatorio es de la Asociación) | — | Sugiere entidades independientes, lo que no es cierto |
| Escalabilidad | Alta | — | Alta |

**Decisión: arquitectura A.** Es la única que refleja la relación real, y la B es técnicamente imposible. La C solo valdría la pena si el Observatorio necesitara aparecer en Google con un nombre de sitio propio. Queda como opción futura: comprar un dominio corto para el Observatorio, sin cambiar este.

Consecuencia honesta: con un solo dominio, **todos los resultados mostrarán un único nombre de sitio**. Elegimos «ASDTSS», que es el nombre del dominio y de la entidad que publica las dos secciones. La diferenciación entre Asociación y Observatorio se logra con títulos, descripciones, H1, URL, navegación, migas, datos estructurados y contenido, no con dos nombres de sitio.

## 4. Implementado en esta entrega (fase 1, reversible y sin cambiar URL existentes)

Identidad:
- **La Asociación tiene su propia sección `/asociacion/*`** con marca tipográfica ASDTSS, una franja superior color «heritage», navegación propia (La Asociación · Nosotros · Actividades y eventos · Multimedia · Trayectoria · Contacto), migas que empiezan en «ASDTSS» y el pie con la marca ASDTSS. El Observatorio conserva su emblema, su navegación y su azul.
- Páginas nuevas: `/asociacion` (portada viva: destacado, próximos eventos, actividades recientes, video, objetivos, llamado a participar, Observatorio, contacto), `/asociacion/nosotros`, `/asociacion/actividades`, `/asociacion/actividades/[slug]` y `/asociacion/multimedia`.
- Una imagen Open Graph propia de la Asociación (`src/app/asociacion/opengraph-image.jpg`).

Señales SEO:
- Títulos: las páginas de la Asociación usan la plantilla `… | ASDTSS, Asociación Sudamericana…`. La portada del Observatorio dejó de usar el nombre completo de la Asociación: «Observatorio ASDTSS «Hugo Roberto Mansueti» | Investigación y análisis del trabajo en Sudamérica». También tiene una descripción propia.
- Nombre de sitio: el WebSite JSON-LD y `og:site_name` dicen **ASDTSS** (antes, «Observatorio ASDTSS»).
- Grafo de entidades: la ASDTSS (`/asociacion#organizacion`, EducationalOrganization) con `subOrganization` → Observatorio (`/#observatorio`, ResearchOrganization con `parentOrganization`). Los Event del Observatorio declaran a su organizador y a la entidad matriz.
- El VideoObject del mensaje del presidente pasó a `/asociacion`, porque es un video de la ASDTSS; la portada del Observatorio conserva el reproductor.
- Sitemap: incluye las páginas de la Asociación, con entradas `<image:image>` y `<video:video>`. El video de una actividad solo entra cuando está publicado.
- Ninguna canónica cruza de una entidad a la otra. La convocatoria del 4-12 (Observatorio) y la memoria del evento (Asociación) son contenidos distintos que se enlazan entre sí.

Otros:
- La convocatoria del 4-12 decía «La sesión no se grabará». Ahora dice que la sesión se realizó y enlaza a la memoria.
- El prototipo `asociacion-mansueti` tiene un `vercel.json` que redirige **todas** sus URL con 301 a `/asociacion` (commit `0b70fa8` en ese repositorio). **Todavía no está desplegado.**
- Sistema editorial y CMS: ver `GUIA-PUBLICAR.md`.

## 5. Fase 2 recomendada (requiere autorización: cambia URL indexadas)

Objetivo: que la **raíz del dominio sea la Asociación**, como dice el propio dominio, y el Observatorio quede en `/observatorio/`. Es la señal más fuerte posible para «buscar la Asociación → encontrar la Asociación». Además permite crear en Search Console una propiedad «prefijo de URL» solo para `/observatorio/`, con datos separados para cada entidad.

Mapa de redirecciones (301, en `vercel.json`):

| Hoy | Después |
|---|---|
| `/` (Observatorio) | `/observatorio` (la portada de la Asociación pasa a `/`) |
| `/asociacion` | `/` |
| `/asociacion/{nosotros,actividades,multimedia}…` | `/{nosotros,actividades,multimedia}…` |
| `/programa-academico/*` | `/observatorio/programa-academico/*` |
| `/actualidad/*` | `/observatorio/actualidad/*` |
| `/publicaciones/*` | `/observatorio/publicaciones/*` |
| `/paises/*`, `/voces`, `/agenda-laboral-internacional` | `/observatorio/…` |
| `/latitud-sudamericana/*` | `/latitud-sudamericana/*` (publicación de la **Asociación**: se queda en la raíz) |
| `/trayectoria` | `/trayectoria` (historia de la Asociación: se queda) |
| Redirecciones antiguas (`/investigacion`, `/documentos`…) | Apuntarlas directamente a su destino final, sin cadenas |

Riesgos: unas semanas de fluctuación mientras Google procesa los 301 (son unas 45 URL), los enlaces ya compartidos en Facebook o WhatsApp (los 301 los cubren) y las capturas antiguas en buscadores. Es reversible mientras no se retiren las redirecciones. **No se ejecuta sin un «sí» explícito.**

## 6. Search Console (procedimiento para el administrador)

La propiedad de dominio ya está verificada (TXT en Spaceship, cuenta de Google de la agencia). Después de publicar esta entrega:

1. **Sitemaps** → reenviar `sitemap.xml` y comprobar que lo lea sin errores y que aparezcan las URL `/asociacion/…`.
2. **Inspección de URL** → probar en vivo y solicitar indexación, en este orden: `/asociacion`, `/asociacion/actividades/2026-12-04-conversatorio-vision-laboral-multipais`, `/asociacion/nosotros`, `/asociacion/actividades`, `/` (por el título nuevo).
3. **Páginas** → revisar «Duplicada: Google eligió una canónica diferente» y «Rastreada: actualmente sin indexar». Ninguna página de la Asociación debe tener como canónica una del Observatorio.
4. **Rendimiento → Consultas** → filtrar por «asociación sudamericana» y por «observatorio». Comparar las páginas que reciben cada consulta antes y 4-6 semanas después.
5. **Mejoras** → Migas de pan, Vídeos y Eventos: confirmar que no haya errores.
6. Añadir a la clienta como propietaria.
7. Hacer lo mismo en Bing Webmaster (está importado desde GSC).
8. `asociacion-mansueti.vercel.app` no está en ninguna propiedad. Después del 301, se cae solo del índice.

Los cambios de nombre de sitio y de títulos pueden tardar semanas en verse: dependen de que Google vuelva a rastrear la portada. No se puede dar por hecho ningún cambio en los resultados hasta verlo en Search Console o en una búsqueda real.

## 7. Pruebas realizadas (10-12-2026, build local)

- `npm run lint`: sin errores. `npm run build`: correcto, 5 rutas nuevas de la Asociación prerenderizadas.
- Revisión visual en escritorio (1440 px) de `/asociacion` y del detalle de la conferencia. Más resultados en el informe final de la sesión.
- Datos estructurados: JSON válido. La validación oficial (Rich Results Test) queda pendiente hasta que la URL esté publicada.

## 8. Pendientes que dependen de accesos externos

| Pendiente | Quién | Bloquea |
|---|---|---|
| Autorizar la publicación de la grabación del 4-12 (la convocatoria decía «no se grabará»: hace falta el consentimiento de los ponentes) | ASDTSS / clienta | Video y VideoObject |
| Crear o confirmar el canal de YouTube de la ASDTSS y subir el video | Clienta | Reproductor |
| Logo oficial de la ASDTSS, si existe uno distinto del logo del Observatorio | Clienta | Marca de la sección |
| Correo, teléfono o redes propios de la ASDTSS (hoy comparte los del Observatorio) | Clienta | Contacto, `sameAs` |
| Confirmar que se mencione a Manfredo Menacho (Bolivia) como ponente que no pudo intervenir por conectividad | Clienta | Texto de la memoria |
| Desplegar el 301 del prototipo | Usuario (`!` comando, ver informe) | Prototipo indexable |
| Push a producción de esta entrega | Usuario (autorización) | Todo lo anterior en vivo |
| Activar `/admin` (repositorio real en `config.yml` y OAuth de GitHub) | Agencia | Publicar sin tocar código |
| Reconstrucción diaria para publicaciones programadas (Deploy Hook de Vercel y cron de GitHub Actions) | Agencia | `publicar_desde` |
| Autorizar la fase 2 (raíz = Asociación) | Clienta / usuario | — |
