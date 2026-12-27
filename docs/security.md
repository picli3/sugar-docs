# Contraseña y sesiones

Abre **Configuración → Seguridad y sesiones**.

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
