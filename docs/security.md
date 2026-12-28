# Seguridad y sesiones

Abre **Configuración → Seguridad y sesiones** para ver cómo puedes entrar y qué sesiones siguen abiertas.

## Conectar o retirar un método {#methods}

En **Métodos de acceso** puedes vincular una cuenta por proveedor. Todos los métodos conectados abren la misma cuenta de Sugar.

1. Junto a Google, GitHub o X, pulsa **Conectar**. Si el proveedor no aparece, consulta al administrador.
2. Introduce tu contraseña actual si la tienes y el segundo factor si está activo. Si aún no tienes contraseña y Sugar pide un acceso reciente, sal y vuelve a entrar. Dispones de 10 minutos para hacer el cambio.
3. Pulsa **Continuar con** el proveedor elegido, selecciona la cuenta correcta y regresa a Sugar. Comprueba que figura la fecha de conexión.

Para desconectar un proveedor, pulsa **Retirar** y confirma. Se cierran las demás sesiones. Si es tu único método disponible, añade otro antes. Retirar GitHub conserva la [sincronización de repositorios](./github.md). Una identidad vinculada a otra cuenta de Sugar no se puede conectar aquí.

## Añadir la primera contraseña {#passwordless}

Si ves **Sin contraseña**, pulsa **Añadir contraseña**. Usa al menos 12 caracteres y como máximo 72 bytes UTF-8. Confirma con el segundo factor si se solicita. Las otras sesiones se cierran y puedes seguir usando el proveedor.

Necesitarás la contraseña para cambiar el correo, configurar el autenticador, autorizar repositorios de GitHub o cerrar la cuenta.

## Cambiar la contraseña {#password}

1. Escribe la contraseña actual y una nueva de al menos 12 caracteres.
2. Pulsa **Guardar contraseña**.

Se cierran todas las sesiones, también la actual. Vuelve a entrar con la nueva.

## Revisar sesiones {#sessions}

**Sesiones activas** muestra cuándo empezó y cuándo caduca cada una. Todas caducan a los 7 días. Si no reconoces alguna:

1. Pulsa **Cerrar otras sesiones**.
2. Cambia la contraseña.

La lista no muestra el dispositivo ni la ubicación.

![Cambio de contraseña y lista de sesiones activas](/images/es/security.png)

## Segundo factor {#mfa}

La configuración del segundo factor está disponible para **Admin** si el servidor la permite.

1. Escribe tu contraseña actual y pulsa **Configurar autenticador**.
2. Añade la clave a tu aplicación autenticadora y escribe el código antes de 10 minutos.
3. Pulsa **Confirmar y activar**.
4. **Descarga los códigos de recuperación. Solo se muestran una vez.** Guárdalos fuera de Sugar.

Si pierdes el autenticador, elige **Perdí el autenticador** al entrar y usa uno de esos códigos. Desactiva el segundo factor para que puedas configurarlo de nuevo.

## Si el resultado es distinto {#checks}

- **No aparece el segundo factor.** Tu cuenta no es **Admin**.
- **El código no es válido.** Revisa que la hora del teléfono sea automática y prueba el código siguiente.
- **Demasiados intentos.** Espera hasta 15 minutos.
