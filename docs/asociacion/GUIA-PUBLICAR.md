# Cómo publicar en la sección de la Asociación (ASDTSS)

Cada publicación es **un archivo** en `src/content/asociacion-actividades/` y sus imágenes van en `public/asociacion/actividades/<nombre-del-archivo>/`. No hay que tocar código. La página propia, los listados, la portada, el sitemap, los datos para Google y las tarjetas para redes se generan solos.

Hay dos formas de hacerlo:

- **Editor `/admin`** (Sveltia CMS, colección «ASDTSS · Actividades, eventos y noticias»): formulario con campos, subida de fotos y vista previa. Antes de usarlo hay que activarlo una vez (ver «Activación»).
- **Archivo a mano o con GitHub web:** copiar una publicación existente, cambiarle el nombre y editar los campos.

Al guardar, el sitio se reconstruye y queda publicado en uno o dos minutos. Si un campo está mal escrito, la publicación **no** sale y el error dice qué archivo y qué campo revisar. El sitio que está en línea no se rompe.

## Las 10 tareas del administrador

| Quiero… | Cómo |
|---|---|
| 1. Crear una noticia | Nueva publicación, `tipo: noticia`. Título, fecha, resumen, texto. |
| 2. Publicar una conferencia | `tipo: conferencia` (o `conversatorio`, `seminario`), con `hora`, `modalidad`, `participantes` y `temas`. Si el Observatorio la anunció, poner su slug en `evento_observatorio`: las dos páginas se enlazan. |
| 3. Subir una fotografía | Campo `portada` (16:9, mínimo 1600×900, WebP o JPG) con su `portada_alt`, o agregarla a `galeria` con `src` y `alt`. |
| 4. Añadir un video | Subirlo al canal de YouTube de la ASDTSS y copiar el id (en `youtube.com/watch?v=ABCDEFGHIJK` el id es `ABCDEFGHIJK`) en `video.youtube`. Completar `poster`, `duracion` (p. ej. `PT2H7M49S`) y `subido`. |
| 5. Programar una publicación | `publicar_desde: 2027-01-15`. Aparece ese día **siempre que el sitio se reconstruya** ese día (ver «Reconstrucción diaria»). |
| 6. Editar contenidos | Abrir el archivo o la entrada del editor, cambiar y guardar. |
| 7. Organizar categorías | El campo `tipo` (conferencia, conversatorio, seminario, evento, noticia, comunicado, convocatoria, publicación, proyecto, participación institucional). Para agregar uno nuevo hay que añadirlo en `TIPOS` (`src/lib/asociacion.ts`) y en `config.yml`. |
| 8. Añadir etiquetas | Lista `etiquetas`. |
| 9. Actualizar imágenes | Reemplazar el archivo con **el mismo nombre**, o subir otro y cambiar la ruta. |
| 10. Destacar publicaciones | `destacado: true`. La portada de la Asociación muestra la más reciente que esté destacada. |

`estado: borrador` guarda sin publicar.

## Plantilla

```markdown
---
titulo: "Título claro, con el tema"
tipo: conferencia
fecha: 2027-02-20
hora: "18:00"
modalidad: virtual
estado: publicado
destacado: false
resumen: "Una o dos frases, 140-160 caracteres: qué pasó o qué pasará y por qué importa."
portada: /asociacion/actividades/2027-02-20-mi-conferencia/portada.webp
portada_alt: "Qué se ve en la imagen."
etiquetas: [seguridad social, Colombia]
participantes:
  - { nombre: "Nombre confirmado", rol: "Ponente", pais: CO }
temas:
  - "Primer punto tratado."
galeria:
  - { src: /asociacion/actividades/2027-02-20-mi-conferencia/foto-1.webp, alt: "Descripción." }
---
Texto de la publicación en Markdown: párrafos, **negritas**, [enlaces](https://…), listas.
```

Nombre del archivo: `AAAA-MM-DD-palabras-clave.md`. Pasa a ser la URL (`/asociacion/actividades/AAAA-MM-DD-palabras-clave`). **No se cambia una vez publicada**, porque rompería los enlaces compartidos.

## Reglas editoriales

- Solo nombres, cargos y lugares confirmados. Si hay dudas, se omiten: no se escribe «por confirmar» en una página pública.
- No se publica ningún video ni foto de personas sin la autorización de la ASDTSS y de quienes aparecen.
- Las transcripciones automáticas no se publican sin revisión humana.
- El resumen y el título son lo que se ve en Google y en las redes: deben ser concretos y no repetirse entre publicaciones.
- Lo de la Asociación va aquí; lo del Observatorio (sesiones, actualidad por país, publicaciones de investigación) va en sus propias secciones. No se mezclan.

## Activación del editor `/admin` (una sola vez, la agencia)

1. En `public/admin/config.yml`, poner `backend.repo` y `branch` con el repositorio real (hoy es `Leoariasabat10/observatorio-mansueti`, rama `feat/actualidad-chrome`; lo ideal es moverlo a una organización de GitHub de la agencia o de la clienta).
2. Configurar el inicio de sesión con GitHub (autenticador sveltia-cms-auth en Cloudflare Workers, gratis). Los secretos van solo en las variables del Worker.
3. Dar acceso al repositorio a quien vaya a publicar.

## Reconstrucción diaria (para `publicar_desde`)

El sitio es estático: una publicación programada aparece cuando el sitio se vuelve a generar. Para que pase cada día:

1. En Vercel, en el proyecto, ir a **Settings → Git → Deploy Hooks**, crear un hook para la rama de producción y copiar la URL.
2. En GitHub, guardar esa URL como secreto `VERCEL_DEPLOY_HOOK` (**Settings → Secrets → Actions**).
3. Crear `.github/workflows/reconstruir.yml`, con `on: schedule: - cron: "0 11 * * *"` (6:00 a. m. en Bogotá) y un paso `curl -X POST "$VERCEL_DEPLOY_HOOK"`.

Hasta entonces, la publicación programada aparece con el siguiente despliegue.
