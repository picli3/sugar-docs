# Guías de Sugar

Con Node.js 22 y npm, ejecuta `npm ci` y luego `npm run dev`. Abre la dirección local que imprime VitePress con el prefijo `/docs/`. El inglés está en `/docs/en/`.

Para verificar la versión estática, ejecuta `npm test`, `npm run build` y `npm run preview -- --host 127.0.0.1 --port 4173`. Abre http://127.0.0.1:4173/docs/ y recarga una guía desde su URL completa. La vista previa usa el último build.

Solo se distribuye `docs/.vitepress/dist/`. Mantén informes y planificación fuera de `docs/`. Consulta el [inventario](planning/inventario.md) para elegir la clave, el permiso y el issue. Crea ambas traducciones con el mismo nombre y los mismos identificadores de sección. Añade el título en los dos idiomas a `docs/.vitepress/navigation.mjs`, enlaza la guía desde los índices y marca la fila como lista.

Un bloque ` ```yaml ` sin más debe ser un proyecto completo. Un fragmento lleva el archivo del que procede, por ejemplo ` ```yaml [complete.yaml] `, y debe ser idéntico a uno de sus elementos.

## Capturas

`docs/public/images/es` y `docs/public/images/en` contienen las mismas capturas en cada idioma. Se generan con `scripts/capture-screens.mjs` contra una instancia local y desechable de Sugar, porque crea cuentas y proyectos ficticios y configura una IA simulada:

```sh
SUGAR_URL=http://localhost:8190 SUGAR_ADMIN=… SUGAR_ADMIN_PASSWORD=… node scripts/capture-screens.mjs
```

Añade nombres al final para repetir solo algunas. Revisa cada imagen antes de guardarla. No uses datos reales.

## Pruebas

- `npm test` compara traducciones, enlaces, inventario y el script de publicación.
- `node scripts/check-examples.mjs` y `node scripts/check-gpio.mjs` pasan los ejemplos por el validador de Sugar. Necesitan las dependencias de la API en `../Sugar`. Para otro checkout usa `SUGAR_DIR=/ruta/a/Sugar`.
- `node scripts/check-browser.mjs` recorre el sitio con la vista previa en marcha. Usa Chrome local. Define `CHROME` si está en otra ruta.

Registros: [piloto](planning/piloto.md), [revisión de D04–D13](planning/revision.md) y [publicación](planning/publicacion.md).
