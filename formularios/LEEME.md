# Formularios de la ASDTSS (Netlify Forms)

El sitio es estático (Vercel, sin servidor). Esta carpeta es un sitio mínimo en Netlify que solo recibe los formularios:
`evento`, `boletin` y `afiliacion`. El formulario visible está en `src/components/ui/FormularioRegistro.tsx`.

- Ver y descargar (CSV): panel de Netlify > asdtss-formularios > Forms.
- Publicar cambios: `npx netlify-cli deploy --dir formularios --prod --site <id>` (id: 31c79fe8-c84b-4da9-a738-d5f117032847).
- Un campo nuevo debe añadirse aquí y en el componente: Netlify descarta los campos que no estén en este HTML.
