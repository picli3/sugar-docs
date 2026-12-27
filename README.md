# Guías de Sugar

Con Node.js 22 y npm, ejecuta `npm ci` y luego `npm run dev`. Abre la dirección local que imprime VitePress con el prefijo `/docs/`. El inglés está en `/docs/en/`.

Para verificar la versión estática, ejecuta `npm test`, `npm run build` y `npm run preview -- --host 127.0.0.1 --port 4173`. Abre http://127.0.0.1:4173/docs/ y recarga una guía desde su URL completa. La vista previa usa el último build.

Solo se distribuye `docs/.vitepress/dist/`. Mantén informes y planificación fuera de `docs/`. Consulta el [inventario](planning/inventario.md) para elegir la clave, el permiso y el issue. Crea ambas traducciones con el mismo nombre y los mismos identificadores de sección. Añade el enlace en la barra lateral de los dos idiomas y marca la fila como lista.

## Pruebas del piloto

- Con la vista previa en marcha, ejecuta `node scripts/check-browser.mjs`. Usa Chrome local. Define `CHROME` si el ejecutable está en otra ruta.
- Ejecuta `node scripts/check-gpio.mjs` con las dependencias de la API instaladas en el repositorio hermano `../Sugar`. Para elegir otro checkout usa `SUGAR_DIR=/ruta/a/Sugar node scripts/check-gpio.mjs`. No necesita base de datos.
- [Registro de la revisión](planning/piloto.md).
