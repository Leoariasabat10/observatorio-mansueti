# Indexación en Google: pasos para hoy

> **Estado al 2 de diciembre de 2026 (hecho por la agencia):** propiedad de tipo Dominio verificada en Search Console por DNS (registro TXT en Spaceship); `sitemap.xml` enviado y en estado «Correcto», con 39 páginas; indexación solicitada para las 8 URL de la lista de abajo (la portada ya estaba indexada); sitio importado en Bing Webmaster Tools, con el sitemap en proceso. Evidencias: `docs/capturas/2026-12-02/seo/`. Pendiente: que la ASDTSS enlace el sitio desde su Facebook (ver `docs/mensaje-cliente-facebook.md`) y agregar a la clienta como propietaria en Search Console (Ajustes → Usuarios y permisos).

Dominio: https://asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com (sin `www`: con `www` el nombre pasa los 64 caracteres que admite un certificado SSL, así que esa versión no existe).

Ya está hecho en el código: canónicas por página, `sitemap.xml`, `robots.txt` que permite todo salvo `/admin`, JSON-LD (Organization, EducationalOrganization, WebSite, BreadcrumbList, Event, Article/ScholarlyArticle, VideoObject), Open Graph y una redirección 301 desde `observatorio-mansueti.vercel.app`.

## 1. Verificar la propiedad (10 minutos)

**Opción A, recomendada: propiedad de tipo Dominio, por DNS.**
1. Entra a https://search.google.com/search-console con la cuenta de Google de la Asociación (no una personal).
2. Agregar propiedad → **Dominio** → escribe `asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com`.
3. Google te da un registro TXT (`google-site-verification=…`). Cópialo.
4. En Spaceship: Administrador de dominios → el dominio → **DNS avanzado** → Agregar registro → **TXT**, host `@`, valor: el texto que copiaste.
5. Vuelve a Search Console y pulsa **Verificar**. Si no lo reconoce, espera de 5 a 30 minutos y vuelve a intentar.

**Opción B: prefijo de URL, por etiqueta HTML.**
Agregar propiedad → Prefijo de URL → `https://asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com/` → método «Etiqueta HTML». Copia solo el valor de `content="…"`, pégalo en `site.config.ts` → `googleVerification`, compila y despliega.

## 2. Enviar el sitemap
Search Console → **Sitemaps** → escribe `sitemap.xml` → Enviar. Debe quedar como «Correcto».

## 3. Pedir la indexación de las URL prioritarias
En la barra superior («Inspeccionar cualquier URL»), pega cada una, espera el análisis y pulsa **Solicitar indexación**:

1. `https://asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com/`
2. `…/asociacion`
3. `…/programa-academico/2026-12-04-vision-laboral-multipais`
4. `…/paises`
5. `…/voces`
6. `…/latitud-sudamericana`
7. `…/agenda-laboral-internacional`
8. `…/trayectoria`

Google permite unas 10 o 12 solicitudes por día y propiedad. Empieza por estas.

## 4. Señales externas que aceleran el proceso
- Pon el enlace del sitio en la sección «Información» y en una publicación fijada de los Facebook de la ASDTSS y del Observatorio.
- Pide a instituciones aliadas (AIDTSS, universidades) que enlacen al sitio.
- Comparte el enlace en el grupo de la Junta Directiva y en la invitación del 4 de diciembre.

## 5. Verificar en 48-72 horas
- Search Console → **Páginas**: las URL deben pasar a «Indexada».
- En Google: `site:asociacionsudamericanaderechodeltrabajoydelaseguridadsocial.com`.

## Texto para la cliente

> El dominio se compró el 30 de noviembre y el sitio ya está preparado para Google: cada página tiene su título, su descripción y su mapa del sitio, y le indica a Google que pertenece a la Asociación Sudamericana de Derecho del Trabajo y de la Seguridad Social (ASDTSS). Hoy solicitamos la indexación en Google Search Console. Las primeras páginas suelen aparecer al buscar el nombre exacto en unos días, normalmente entre 3 y 14. Subir a las primeras posiciones lleva semanas: depende de que el sitio se mantenga activo y de que otras páginas, como nuestros Facebook y las instituciones aliadas, enlacen a él. Ninguna agencia puede garantizar el primer lugar ni una fecha exacta: lo decide Google.
