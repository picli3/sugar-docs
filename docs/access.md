# Acceso a Sugar

Entra con tu correo y contraseña. **Crear cuenta** y **Olvidé mi contraseña** solo aparecen si el administrador de tu instalación los ha habilitado. Si no los ves, pídele la cuenta o el cambio.

## Entrar con Google, GitHub o X {#external}

**Si ya usas Sugar**, entra como siempre y [conecta el proveedor desde tu cuenta](./security.md#methods). Así mantienes tus proyectos y permisos. Que dos cuentas tengan el mismo correo no las vincula automáticamente.

1. En la pantalla de entrada, elige **Continuar con Google**, **Continuar con GitHub** o **Continuar con X**. Solo aparecen los proveedores habilitados en tu instalación.
2. Elige la cuenta en el sitio del proveedor y vuelve a Sugar en el mismo navegador. Si ya está vinculada, completa el segundo factor cuando se solicite.
3. Si es tu primera vez y el registro está abierto, Sugar puede pedirte un correo. Abre el enlace de verificación en ese navegador antes de 10 minutos.
4. Revisa el idioma y tus preferencias de novedades. Pulsa **Crear cuenta**. Puedes [añadir una contraseña](./security.md#passwordless) más adelante.

Si cancelas o el intento caduca, empieza de nuevo desde Sugar. Si no aparece tu proveedor, usa otro método que ya tengas conectado. [Recuperar la contraseña](./access.md#recover) también permite establecer la primera cuando hay un correo verificado y la recuperación está habilitada.

![Ejemplo de entrada con los tres proveedores habilitados en una instalación de prueba](/images/es/access.png)

## Crear una cuenta {#register}

1. En la pantalla de entrada, pulsa **Crear cuenta**.
2. Escribe tu correo y pulsa **Enviar enlace de verificación**.
3. Abre el enlace del mensaje. Caduca en 30 minutos y solo funciona una vez.
4. Elige una contraseña de al menos 12 caracteres y como máximo 72 bytes UTF-8. Repítela en **Confirmar contraseña**.
5. Revisa **Recibir novedades por correo**. Las categorías vienen marcadas y puedes desmarcarlas.
6. Pulsa **Verificar y crear cuenta** y entra.

La cuenta nueva tiene el rol **dev**: puede crear proyectos y bloques propios.

## Recuperar la contraseña {#recover}

1. Pulsa **Olvidé mi contraseña**, escribe tu correo y elige **Enviar enlace de recuperación**.
2. Abre el enlace antes de 15 minutos.
3. Escribe la contraseña nueva dos veces y pulsa **Guardar nueva contraseña**.

Se cierran todas tus sesiones. Vuelve a entrar con la contraseña nueva. Si tienes activo el segundo factor, seguirá pidiéndose.

## Si el resultado es distinto {#checks}

- **No llega el mensaje.** Mira en spam y espera al menos un minuto antes de pedir otro. Sugar muestra la misma respuesta exista o no la cuenta.
- **«Enlace inválido o caducado» al recuperar.** Pide otro enlace. Si también falla, tu correo no está verificado y la recuperación no sirve para esa cuenta. Contacta con el administrador. Para evitarlo, [verifica tu correo](./profile.md#email) mientras puedas entrar.
- **Demasiadas solicitudes.** Espera los segundos que indica el mensaje.
