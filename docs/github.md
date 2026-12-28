# Sincronizar con GitHub

Sugar puede enviar cada revisión guardada a un repositorio. Solo envía. No lee ni importa cambios desde GitHub. Necesitas una cuenta **dev** o **Admin**, y el administrador debe haber habilitado la conexión.

[Entrar con GitHub](./access.md#external) no da acceso a tus repositorios. La instalación de la aplicación y la autorización de cada destino se hacen por separado.

## Conectar tu cuenta {#connect}

Si entras con un proveedor y no tienes contraseña de Sugar, [añade una primero](./security.md#passwordless).

1. En **Configuración → GitHub**, pulsa **Instalar la App en GitHub** y elige solo los repositorios que vayas a usar.
2. Vuelve a Sugar, escribe tu contraseña actual y pulsa **Conectar con GitHub**.
3. Autoriza en GitHub. Al volver verás **Cuenta conectada**.

## Elegir el destino {#target}

Lo hace la persona que creó el proyecto:

1. Abre el proyecto y la pestaña **Configuración**.
2. En **Destino en GitHub**, pulsa **Cargar repositorios disponibles**.
3. Elige la cuenta, el **Repositorio** y una **Rama existente**.
4. Si el repositorio es público, marca la casilla para aceptar la publicación.
5. Pulsa **Autorizar y guardar destino**.

Cada revisión se guarda como `projects/<id del proyecto>/revision-<número>.yaml`. En **Sincronización** verás el estado.

**En un repositorio público, cualquiera puede leer esas revisiones aunque el proyecto de Sugar sea privado.**

## Detener el envío {#stop}

- **Desactivar sincronización** detiene ese proyecto.
- **Desconectar**, en tu cuenta, detiene todos.

Los archivos ya enviados permanecen en GitHub. Bórralos allí si no deben estar.

## Si el resultado es distinto {#checks}

- **«La conexión con GitHub aún no está habilitada».** Contacta con el administrador.
- **No aparece el repositorio.** Comprueba que la App está instalada en él y que tienes permiso de escritura.
- **«Sin autorización vigente».** Vuelve a conectar tu cuenta y autoriza otra vez el destino.
- **Quedan revisiones pendientes.** Corrige la causa y pulsa **Reintentar revisiones pendientes**.
