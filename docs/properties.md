# Editar un bloque del proyecto

Los cambios en **Propiedades** solo afectan a esa copia del bloque en este proyecto. No modifican la biblioteca ni otros proyectos. Necesitas permiso de edición.

## Cambiar los datos {#edit}

1. Pulsa el bloque. Se abre **Propiedades**.
2. Edita **Nombre**, **Función**, **Modelo**, **Color de cabecera** o **Notas**.
3. En **Enlaces**, escribe un nombre y una URL que empiece por `http://` o `https://`, y pulsa **Agregar enlace**.
4. Guarda la revisión.

Un bloque con notas muestra un icono en la cabecera.

## Mostrar datos en el tablero {#visible}

En **Propiedades del bloque**, marca los datos que quieras ver bajo el modelo. Por ejemplo, marca **Address** en un sensor para mostrar `0x48`. Cada bloque recuerda su propia selección.

Las propiedades nuevas se añaden en la pestaña **YAML**, dentro de `block.properties`. Consulta [bloques](./nodes.md).

![Propiedades de un sensor con la casilla Address marcada](/images/es/properties.png)

## Ajustar puertos {#ports}

Despliega un puerto en **Puertos** para cambiar su voltaje, su nivel lógico o los protocolos que admite. Pulsa **Aplicar voltaje** cuando edites un puerto POWER. Consulta [alimentación](./power.md) y [niveles lógicos](./logic.md).

## Si el resultado es distinto {#checks}

- **El cambio no aparece en otro proyecto.** Es lo esperado. Para reutilizarlo, edita el bloque en **Biblioteca**.
- **Un cambio de puerto se rechaza.** Una conexión depende de ese valor. Quita antes el cable o corrige el otro extremo.
- **Los campos están desactivados.** Tienes acceso de lectura, o hay YAML pendiente de aplicar.
