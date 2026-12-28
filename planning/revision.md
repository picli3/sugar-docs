# Revisión de D04–D13

Referencia de Sugar [975ec5f](https://github.com/picli3/sugar/commit/975ec5fe9ef4336036bd45e7788c4b434895ca70). Se levantó una instancia aislada completa, con base de datos propia y solo datos ficticios. El correo, GitHub y el proveedor de IA fueron simulados.

## Recorridos en la instancia

Interfaz en español con Chrome. Los rótulos en inglés se contrastaron con los textos de la aplicación.

| Issue | Comprobado | Sin ejercitar |
| --- | --- | --- |
| D04 | Registro y recuperación por correo, plantilla, importación válida e inválida, guardar y reabrir, búsqueda, favoritos, lista, miniaturas, papelera | Filtro por fechas y tamaño |
| D05 | Grupo, bloqueo, deshacer, duplicar, cable con ratón, recorrido, YAML pendiente, comparar, restaurar, borrador, conflicto. Táctil a 390 y 820 px | Colocar una imagen desde el diálogo del tablero |
| D06 | Bloques, categorías, galería, KiCad, papelera. Dos proyectos con la misma versión de un bloque y actualización de uno solo | Edición del catálogo con la interfaz de Admin. Se comprobaron su destino inicial y el rechazo a cuentas dev |
| D07 | Matriz de permisos por API para visitante, cuenta ajena, lector, editor, propietario y Admin. Caducidad, revocación, visor, inserción y exportaciones | Llegada de un archivo a GitHub real |
| D08 | Nombre, idioma, tema, verificación de correo, sesiones, contraseña, ZIP, cierre y reapertura, novedades, baja, IA, cuota agotada | Alta del segundo factor y cambio de correo con dos direcciones. Se revisaron en el código |

## YAML y voltajes (D09–D11)

`scripts/check-examples.mjs` pasa los 10 archivos descargables y los 18 fragmentos por el validador de Sugar. Cada fragmento debe ser idéntico a un elemento de su archivo. También comprueba:

- 6 V a través de POWER bidireccional, interruptor hacia puerta, I²C a 3,3 V y conversor.
- Desconexión, conflicto, ciclo, fuera de rango y margen negativo, con su corrección.
- Los seis márgenes publicados y el de −0,3 V.
- El orden inverso de los puertos conserva los cables.

Los 10 archivos se importaron por la API de la instancia. Los cambios posteriores de rango y de margen se guardaron como revisión 2.

Dos niveles nominales distintos pueden admitirse con garantías eléctricas suficientes. La importación de ciclos POWER se rechaza si hay una conexión digital nueva que depende del ciclo. Ambos casos tienen pruebas de regresión.

## Sitio

- 48 páginas por idioma. Pruebas de paridad entre traducciones, enlaces, anclas, descargas e inventario correctas.
- Compilación correcta. `scripts/check-dist.mjs` no encontró archivos internos, correos ni claves.
- Chrome a 390, 820 y 1440 px. Navegación, recarga, búsqueda y cambio de idioma en ambos idiomas. Todas las páginas a 390 y 1440 px sin desbordes ni errores.
- Gitleaks sin hallazgos en el historial y en los archivos nuevos.

## Capturas

40 capturas por idioma, en 36 guías, tomadas de la instancia aislada con cuentas y proyectos ficticios. Se revisaron en hojas de contacto. La primera tanda se miró en español y la definitiva en inglés. Se regeneran con `scripts/capture-screens.mjs`.

Al tomarlas se vio que el visor compartido y la página de baja aparecen siempre en español sin sesión iniciada. Las guías lo indican. Corregirlo corresponde al repositorio de Sugar.

## Publicación (D12)

Ensayo en un contenedor con SSH y Nginx. Ver [publicación](publicacion.md).

| Caso | Resultado |
| --- | --- |
| Publicar A y después B, con un texto corregido | Se sirve cada versión |
| Archivo cortado | Rechazado. B sigue disponible |
| Shell, copia por SCP, túnel y orden de despliegue de Sugar | Rechazados |
| Revertir | Vuelve A |
| /docs, páginas profundas, inglés, YAML | 301 y 200 |
| Página inexistente e informes internos | 404 |

`tests/publish.test.mjs` repite los fallos en cada ejecución e incluye commit distinto, página ausente, archivo no permitido y enlace simbólico. La primera ejecución en GitHub validó y empaquetó el sitio. Se instaló el artefacto manualmente.

## Estado de la publicación (D13)

El [primer despliegue automático](https://github.com/picli3/sugar-docs/actions/runs/52136870661) publicó `4f63fd7` tras reintentar un fallo de conexión SSH. El cliente ahora admite tres intentos de conexión antes de abortar. La orden de publicación o reversión se envía una sola vez.

- Primera publicación autorizada y verificada el 27 de diciembre de 2026 con el artefacto de [d1f540c](https://github.com/picli3/sugar-docs/actions/runs/52135339305). Se comprobaron HTTPS, recarga, cambio de idioma, descargas y 404.
- La ruta de [S01](https://github.com/picli3/sugar/issues/61) está instalada en el servidor. La integración [S02](https://github.com/picli3/sugar/issues/62) se entrega desde Sugar.

## Actualización de cuenta y colaboración · 28 de diciembre de 2026

Referencia de [Sugar a2fb3d2](https://github.com/picli3/sugar/commit/a2fb3d22dab62664305f99a35a822b4dac2800c0). Esta revisión amplía la anterior con los cambios de acceso, perfil y autoría, los controles de las colecciones y la ayuda contextual.

- Se renovaron nueve capturas por idioma con datos ficticios en una instalación desechable. La pantalla de acceso simula las opciones de alta, recuperación y proveedores para enseñar su ubicación. La disponibilidad depende de la instalación.
- Los recorridos de navegador de Sugar `web/test-support/external-access.cjs` y `web/test-support/text-authors.cjs` pasaron contra la interfaz local. Usan respuestas simuladas y dos identidades ficticias para la atribución de textos. No se utilizaron cuentas reales de Google, GitHub ni X.
- Pasaron las cuatro pruebas de documentación, los diez archivos YAML, los dieciocho fragmentos y las comprobaciones de GPIO. Se compiló el sitio y se verificaron los archivos públicos. Chrome recorrió las 96 páginas en escritorio y móvil y comprobó navegación, búsqueda e idioma también en tablet.
