# Mapa de ayuda de Sugar

Base de revisión [Sugar a2fb3d2](https://github.com/picli3/sugar/tree/a2fb3d22dab62664305f99a35a822b4dac2800c0). Se consultó también la guía de voltajes del checkout local b112600. Este registro queda fuera de la raíz pública.

## Permisos

- V permite consultar sin sesión, con enlace válido cuando se trata de un proyecto.
- C requiere una cuenta activa. R añade acceso de lectura a ese proyecto. Para un privado hace falta ser miembro, creador o administrador.
- D exige cuenta dev o Admin. E exige además permiso de edición en el proyecto.
- P identifica al creador o a Admin. Para controles que exigen también edición se indica P+E. A identifica a Admin.

La cuenta view conserva la lectura aunque figure como editor. Un dev lector puede crear su proyecto y solo leer el ajeno. Admin recibe permisos de propietario. El catálogo compartido solo lo modifica Admin. Fuentes de control en api/src/auth/policies.js, api/src/library/access.js, api/src/projects/service.js y web/src/App.vue. Los permisos indican la acción descrita, no el acceso al texto de ayuda.

## Destinos de S02

La clave identifica una tarea. Las rutas comparten sufijo para conservar página al cambiar idioma. Solo las filas listas generan navegación. S02 debe abrirlas en otra pestaña sin parámetros del proyecto. No enlazar destinos pendientes.

| Clave | Español | English | Acceso de ayuda y tarea | Permiso | Issue | Estado |
|---|---|---|---|---|---|---|
| home | /docs/ | /docs/en/ | Menú lateral · índice y búsqueda | V | [D02](https://github.com/picli3/sugar-docs/issues/2) | lista |
| gpio | /docs/gpio.html | /docs/en/gpio.html | Voltajes · rastrear un GPIO sin alimentación | E | [D03](https://github.com/picli3/sugar-docs/issues/3) | lista |
| access | /docs/access.html | /docs/en/access.html | Acceso · registro, proveedores externos y recuperación | V | [D04](https://github.com/picli3/sugar-docs/issues/4) | lista |
| start | /docs/start.html | /docs/en/start.html | Proyectos · crear desde plantilla, importar YAML y guardar | D | [D04](https://github.com/picli3/sugar-docs/issues/4) | lista |
| projects | /docs/projects.html | /docs/en/projects.html | Proyectos · buscar, ordenar, filtrar y marcar favoritos | C | [D04](https://github.com/picli3/sugar-docs/issues/4) | lista |
| previews | /docs/previews.html | /docs/en/previews.html | Proyectos · miniaturas y avisos de actualización | R | [D04](https://github.com/picli3/sugar-docs/issues/4) | lista |
| lifecycle | /docs/lifecycle.html | /docs/en/lifecycle.html | Proyectos · trasladar un proyecto propio a la papelera | P+E | [D04](https://github.com/picli3/sugar-docs/issues/4) | lista |
| canvas | /docs/canvas.html | /docs/en/canvas.html | Tablero · paneles, inspector, navegación y atajos | R | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| selection | /docs/selection.html | /docs/en/selection.html | Tablero · seleccionar, agrupar, duplicar y bloquear | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| wiring | /docs/wiring.html | /docs/en/wiring.html | Conexiones · añadir, quitar y ajustar recorridos | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| properties | /docs/properties.html | /docs/en/properties.html | Propiedades · editar instancia y campos visibles | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| annotations | /docs/annotations.html | /docs/en/annotations.html | Anotaciones · texto, autoría e imágenes | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| drafts | /docs/drafts.html | /docs/en/drafts.html | Guardar · borrador local, YAML pendiente y conflictos | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| revisions | /docs/revisions.html | /docs/en/revisions.html | Historial · comparar revisiones | R | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| restore | /docs/restore.html | /docs/en/restore.html | Historial · restaurar y guardar una revisión | E | [D05](https://github.com/picli3/sugar-docs/issues/5) | lista |
| catalog | /docs/catalog.html | /docs/en/catalog.html | Biblioteca · localizar bloques compartidos y personales | C | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| blocks | /docs/blocks.html | /docs/en/blocks.html | Biblioteca · crear bloques y organizar categorías personales | D | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| shared-catalog | /docs/shared-catalog.html | /docs/en/shared-catalog.html | Biblioteca · mantener catálogo y categorías comunes | A | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| gallery | /docs/gallery.html | /docs/en/gallery.html | Galería · subir, buscar y reutilizar imágenes | D | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| kicad | /docs/kicad.html | /docs/en/kicad.html | Biblioteca · adjuntar y descargar esquemas KiCad | D | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| versions | /docs/versions.html | /docs/en/versions.html | Actualizaciones · comparar instancia y definición en dos proyectos | E | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| trash | /docs/trash.html | /docs/en/trash.html | Papelera · recuperar y eliminar recursos propios | D | [D06](https://github.com/picli3/sugar-docs/issues/6) | lista |
| roles | /docs/roles.html | /docs/en/roles.html | Miembros · distinguir permisos de cuenta y proyecto | C | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| members | /docs/members.html | /docs/en/members.html | Miembros · invitar, cambiar rol y retirar acceso | P | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| visibility | /docs/visibility.html | /docs/en/visibility.html | Configuración · visibilidad e historial de cambios | P+E | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| sharing | /docs/sharing.html | /docs/en/sharing.html | Compartir · generar, caducar y revocar enlaces e inserciones | P | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| viewer | /docs/viewer.html | /docs/en/viewer.html | Visor · abrir enlaces públicos, privados y diagramas insertados | V | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| export | /docs/export.html | /docs/en/export.html | Exportar · descargar PNG, SVG y YAML | R | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| github | /docs/github.html | /docs/en/github.html | GitHub · conectar cuenta, elegir destino y sincronizar | P+E | [D07](https://github.com/picli3/sugar-docs/issues/7) | lista |
| profile | /docs/profile.html | /docs/en/profile.html | Ajustes · perfil, foto, correo, idioma y tema | C | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| security | /docs/security.html | /docs/en/security.html | Seguridad · métodos de acceso, contraseña, segundo factor y sesiones | C | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| privacy | /docs/privacy.html | /docs/en/privacy.html | Privacidad · consultar tratamiento de datos | V | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| data | /docs/data.html | /docs/en/data.html | Cuenta · descargar datos y solicitar cierre | C | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| quotas | /docs/quotas.html | /docs/en/quotas.html | Consumo · revisar almacenamiento, límites y cuotas | C | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| ai | /docs/ai.html | /docs/en/ai.html | IA · contexto y cambios pendientes al solicitar análisis | E | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| analyses | /docs/analyses.html | /docs/en/analyses.html | IA · consultar el historial del proyecto | R | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| news | /docs/news.html | /docs/en/news.html | Novedades · leer y configurar correo | C | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| unsubscribe | /docs/unsubscribe.html | /docs/en/unsubscribe.html | Correo · cancelar suscripción desde el mensaje | V | [D08](https://github.com/picli3/sugar-docs/issues/8) | lista |
| yaml | /docs/yaml.html | /docs/en/yaml.html | Editor YAML · proyecto completo y fragmentos | R | [D09](https://github.com/picli3/sugar-docs/issues/9) | lista |
| nodes | /docs/nodes.html | /docs/en/nodes.html | Editor YAML · nodos, bloques e identificadores | R | [D09](https://github.com/picli3/sugar-docs/issues/9) | lista |
| ports | /docs/ports.html | /docs/en/ports.html | Puertos · tipos, direcciones, límites y exclusiones | R | [D09](https://github.com/picli3/sugar-docs/issues/9) | lista |
| edges | /docs/edges.html | /docs/en/edges.html | Editor YAML · cables, extremos y anotaciones | R | [D09](https://github.com/picli3/sugar-docs/issues/9) | lista |
| power | /docs/power.html | /docs/en/power.html | Puertos · fuente, rango, herencia y POWER bidireccional | E | [D10](https://github.com/picli3/sugar-docs/issues/10) | lista |
| logic | /docs/logic.html | /docs/en/logic.html | Puertos · nivel digital, VIO e I²C | E | [D10](https://github.com/picli3/sugar-docs/issues/10) | lista |
| converters | /docs/converters.html | /docs/en/converters.html | Compatibilidad · conversores y POWER hacia GPIO o ANALOG | E | [D10](https://github.com/picli3/sugar-docs/issues/10) | lista |
| warnings | /docs/warnings.html | /docs/en/warnings.html | Voltajes · símbolos, origen y conexiones nuevas o existentes | R | [D11](https://github.com/picli3/sugar-docs/issues/11) | lista |
| electrical | /docs/electrical.html | /docs/en/electrical.html | Configuración eléctrica · umbrales, Schmitt, polarización y drenador abierto | E | [D11](https://github.com/picli3/sugar-docs/issues/11) | lista |
| margins | /docs/margins.html | /docs/en/margins.html | Voltajes · márgenes, condiciones y límites de ficha | R | [D11](https://github.com/picli3/sugar-docs/issues/11) | lista |

## Orden de entrega

1. D01 (#1) → D02 → D03. Revisar el piloto antes de extender el formato.
2. D03 → D04–D10. D10 → D11.
3. D02 → [S01](https://github.com/picli3/sugar/issues/61) (ruta aislada). D03 y S01 → [D12](https://github.com/picli3/sugar-docs/issues/12) (validación, publicación y reversión independientes).
4. D01 y D03 → [S02](https://github.com/picli3/sugar/issues/62) (ayuda contextual). D04–D12, S01 y S02 → [D13](https://github.com/picli3/sugar-docs/issues/13) (auditoría y aprobación).
5. D13 publicado y S02 → [S03](https://github.com/picli3/sugar/issues/63). La activación en Sugar requiere autorización expresa.
