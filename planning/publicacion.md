# Publicar y revertir las guías

`.github/workflows/publish.yml` comprueba cada pull request y cada cambio en `main`. Solo `main` puede publicar, y solo si `DOCS_PUBLISH_ENABLED` vale `true`. Para pausar los despliegues automáticos, cambia esa variable a `false`.

La publicación copia el sitio estático a una carpeta propia. No usa la clave, el usuario ni el workflow de Sugar.

## Preparar el servidor

Requiere autorización y la ruta de [S01](https://github.com/picli3/sugar/issues/61).

1. Crea un usuario sin privilegios, sin sudo, y dale solo `/srv/sugar-docs`.
2. Instala `deploy/docs-gateway.sh` en `/usr/local/bin/`, propiedad de root. El workflow no lo actualiza.
3. Usa un directorio personal propiedad de root separado del contenido publicado y un intérprete compatible con SSH. Añade la clave pública de documentación a su `authorized_keys`, propiedad de root, con este prefijo:

   ```text
   restrict,command="/usr/local/bin/docs-gateway.sh" ssh-ed25519 …
   ```

4. Incluye `deploy/docs-location.conf` dentro del servidor HTTPS de Sugar, valida con `nginx -t` y recarga Nginx. Nginx sirve `/docs/` con `root /srv/sugar-docs/current`, redirige `/docs` y usa `/docs/404.html` como error 404. VitePress necesita permitir sus scripts integrados si se aplica una CSP.

## Preparar GitHub

1. Crea el entorno `docs-production`, limitado a la rama `main` y sin aprobación manual para cada entrega.
2. En ese entorno, guarda los secretos `DOCS_SSH_KEY` y `DOCS_KNOWN_HOSTS`, y las variables `DOCS_HOST`, `DOCS_USER` y `DOCS_URL`, que termina en `/docs`.
3. Para habilitar la publicación automática, define `DOCS_PUBLISH_ENABLED` como `true` en las variables del repositorio.

## Qué ocurre al publicar

1. Si falla una comprobación, el trabajo de publicación no empieza.
2. El servidor valida el archivo completo antes de cambiar el enlace `current`. Si lo rechaza, sigue la versión anterior.
3. El workflow lee `/docs/version.txt`. Si no coincide con el commit, revierte solo el cambio de esta ejecución. Si ya estaba activo, conserva la versión. Si era el primer despliegue, retira el enlace recién creado. En todos los casos, informa del fallo.

## Revertir

En Actions, ejecuta **Check and publish guides** sobre `main` con la acción **rollback**. Repetirla vuelve a la versión retirada. Se conservan las cinco últimas. Corrige después `main`, porque el siguiente cambio volverá a publicarlo.
