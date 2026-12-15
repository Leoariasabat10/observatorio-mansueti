# Informe: skills de diseño y web aplicadas al sitio ASDTSS (2026-12-14)

Sitio: asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com (Observatorio en la raíz, Asociación en /asociacion).
Método: cinco auditorías en paralelo (visual, movimiento, calidad/a11y, SEO/contenido, componentes/datos). Cada skill se invocó y se evaluó contra CLAUDE.md. Los cambios se aplicaron, pasaron lint, check y build, y se verificaron en Chrome y Playwright (1482 px, 390 px y 320 px).
Decisión del usuario: GSAP/Awwwards solo como criterio, con CSS nativo (sin librerías nuevas).

## Diseño visual

| Skill | Resultado |
|---|---|
| high-end-visual-design | Aplicada en parte: curva propia en `.nav-link` y en el botón de video (adiós `ease` genérico); grosor de trazo único (1.5) en todos los iconos. Sus fuentes, píldoras y nav flotante no se aplican (contradicen el sistema aprobado). |
| top-design | Tracking negativo en los H2 grandes del inicio; `text-wrap: pretty` en párrafos, listas y `dd` (sin viudas). |
| taste | Evaluada: es para analizar sitios externos. Su regla de no usar descripciones vagas se aplicó al copy. |
| design-taste-frontend | Quitada la elevación al pasar el cursor del afiche destacado (CLAUDE.md la rechaza). Rótulos en mayúsculas pasados al estilo `.eyebrow`. |
| gpt-taste | Evaluada: exige GSAP, Satoshi y bento, que contradicen el sistema. Lo rescatable (sin rótulos «SECTION 01») ya se cumplía. |
| stitch-design-taste | Evaluada: genera DESIGN.md para Stitch. El principio de un solo acento ya se cumple. |
| ui-ux-pro-max | Las tarjetas de «Líneas de investigación» ya no reaccionan al hover porque no son enlaces. Sin destello gris al tocar en móvil. |
| minimalist-ui | Evaluada: separar con filetes en vez de cajas ya se cumple. Su paleta no aplica. |
| industrial-brutalist-ui | Evaluada: estética opuesta. Lo compatible (retícula visible, cifras tabulares) ya existe. |
| redesign-existing-projects | Desplazamiento suave en anclas (`data-scroll-behavior="smooth"`, con reduced-motion). Enlaces secundarios del inicio unificados en `.enlace`. |
| apple-design | Tracking según tamaño en titulares. Toda la animación es transform/opacity con reduced-motion. |
| frontend-design | Mayúsculas en rótulos («VICEPRESIDENCIA», /jovenes) pasadas a minúscula de oración. |
| brand-guidelines | Enlaces secundarios con `.enlace` como pide la regla. Para decidir con la clienta: `heritage` se usa también como acento de la Asociación y del eje «Género y trabajo». |
| brandkit | Evaluada: genera imágenes de kit de marca. La marca ya está aprobada. |
| brand-voice | H1 y línea de ámbitos pasan de «América Latina» a «Sudamérica», igual que el nombre de la entidad, el title y Latitud. |
| brand-identity | Coherencia de iconografía (un solo trazo). |

## Movimiento

| Skill | Resultado |
|---|---|
| emil-design-eng | Hover del menú limitado a puntero fino (no se queda pegado en iPad). El trazo de `.enlace` volvía a animar en los 13 enlaces inline-flex (bug de especificidad corregido). |
| emil-animate / animate | El botón de video transiciona `scale` (antes saltaba) en 150 ms con la curva de la casa. |
| improve-animations | La vista previa del afiche ahora tiene salida (antes desaparecía de golpe). CSS muerto `.rise` borrado. Clases duplicadas de pulsación quitadas (la regla global ya la da). |
| find-animation-opportunities | No hace falta más movimiento. Se descartaron los efectos que la clienta rechazó. |
| animation-quality-gate | Evaluada: es para Blender. Su principio (revisar fotograma a fotograma) queda como método para el barrido de la cabecera y el morph del afiche. |
| animation-vocabulary | Vocabulario aplicado y documentado (scroll reveal, number ticker, shared element, direction-aware, idle). |
| review-animations | No se puede invocar automáticamente (`disable-model-invocation`). La puede ejecutar el usuario con `/review-animations`. |
| awwwards-animations | Checklist (60 fps, reduced-motion, CLS 0) cumplido sin librerías. |
| gsap-core / scrolltrigger / timeline / performance | Traducidas a CSS: la sombra de la cabecera pasa de animar `box-shadow` (repinta cada frame) a la opacidad de un pseudo-elemento (compositada). `motion-reduce` añadido en los desplazamientos al hover que no lo tenían. |

## Calidad, accesibilidad y rendimiento

| Skill | Resultado |
|---|---|
| accessibility (WCAG 2.2) | Escape en el menú móvil devuelve el foco al botón (2.4.3, verificado). La caja de transcripción con scroll es enfocable (2.1.1). `.enlace` sin animación con reduced-motion. Contraste de todas las combinaciones en uso: AA. |
| web-design-guidelines | `id="contacto"` duplicado en /asociacion corregido (el menú apunta a `#contacto-asociacion`). `<dl>` de cifras con `dt` antes de `dd` (HTML válido). |
| break-ui | 0 desbordes a 320 px. Correos con `overflow-wrap:anywhere` en vez de `break-all`. |
| mobile-native | `theme-color` igual a la barra superior (#03174a). El `<select>` de año ya no hace zoom en iPad. |
| better-typography | `text-wrap: pretty`, tracking por tamaño. Ya había cifras tabulares. |
| core-web-vitals / performance | LCP de texto (1,36 s), CLS 0,0014, JS de 201 KB. Sombra de cabecera compositada. Sin dependencias nuevas. |
| 21st-ui-review (+ 21st check) | 0 hallazgos en layout. La advertencia de `group-hover:scale-105` se resolvió quitándolo. Los tamaños fuera de escala son de marca y se mantienen. |

## SEO y contenido

| Skill | Resultado |
|---|---|
| seo-audit | Descripciones de noticias recortadas a ≤155 caracteres; titulares largos sin sufijo; Open Graph completo (url, site_name, locale) en las fichas; H1 único en la edición de Latitud; descripción de Latitud y de los países reescritas. |
| ai-seo | Nuevo `/llms.txt`, armado solo con textos publicados. |
| schema | Teléfono desde la configuración (no escrito a mano); URL del Observatorio coherente; NewsArticle enlazado a la entidad, con logo, `dateModified` y `mainEntityOfPage`. |
| site-architecture | El país de cada noticia enlaza a su página /paises. |
| programmatic-seo | Países con un solo elemento (Guyana, Surinam, Venezuela): noindex,follow y fuera del sitemap. |
| copywriting | H1 alineado con la palabra clave «Sudamérica». |
| copy-editing | /publicaciones ya no promete contenido que no existe («Cada publicación se podrá leer…»). Nombres de países del mapa en español (antes «Brazil», «Peru»). |
| humanizer | Revisión sin hallazgos: no hay marcas de texto de IA en el copy. |
| cro | Llamadas a la acción claras; sin cambios. |

## Componentes, imágenes y datos

| Skill | Resultado |
|---|---|
| dataviz | El mapa ya no cuenta a las moderadoras como ponentes (coincide con la cifra). Las cifras pendientes se nombran («Datos pendientes de fuente: …») en vez de ocultarse. Fecha de corte en el Tablero. Etiquetas de la línea de tiempo legibles en móvil. Validador de paleta: pasa sobre claro. |
| 21st-ui-explore / 21st-ui-build | Patrones tomados (solo estructura): conteo en los chips de eje, número de resultados visible y botón «Ver todos los años» en el estado vacío del catálogo. |
| 21st-registry / 21st-ai | Evaluadas: sirven para publicar en 21st o generar con créditos. No aplican. |
| pick-ui-library | Confirma lo actual: no hace falta ninguna librería nueva. |
| imagegen-frontend-web | Imágenes OG propias para /publicaciones y /programa-academico (no figurativas, HTML + Chrome headless) y textos alternativos para las OG. |
| imagegen-frontend-mobile / image-to-code | Evaluadas: no aplican (no es una app; el diseño ya está construido). No se generan imágenes de personas reales. |

## Dejado fuera a propósito

- Plantilla de títulos de /asociacion y título de /trayectoria: contradicen el plan SEO del 2026-12-10.
- noindex en /publicaciones: es una página del menú.
- Pendientes de contenido o de la clienta: subtítulos .vtt de los videos de Voces y Actividades (WCAG 1.2.2); versión de 800 px de la portada de la actividad del 4-dic; el H2 «El portal hoy» va antes del H1 por pedido de la clienta; `heritage` usado fuera del nombre del homenajeado; curva del morph del afiche.
