# Conectar bloques

Necesitas permiso de edición. Un cable va de una salida o un puerto bidireccional a una entrada u otro puerto bidireccional, en bloques distintos.

## Añadir un cable {#connect}

1. Arrastra desde el conector derecho del primer bloque.
2. Suelta sobre el conector izquierdo del segundo.
3. Comprueba que aparece la línea y que **Voltajes** muestra ✓ o el aviso que esperabas.

Los protocolos deben coincidir, o uno de los puertos debe [admitir el del otro](./converters.md).

Sin ratón, añade el cable en la pestaña **YAML** y pulsa **Aplicar YAML**. Consulta [cables](./edges.md).

## Ajustar el recorrido {#route}

1. Selecciona el cable. Con el teclado, usa **Tab** y **Entrar**.
2. Arrastra los puntos que aparecen sobre la línea.
3. Para volver al trazado automático, pulsa **Restablecer recorrido** en **Propiedades**.

![Cable seleccionado con sus puntos de recorrido y los botones Restablecer recorrido y Quitar conexión](/images/es/wiring.png)

## Quitar un cable {#remove}

Selecciónalo y pulsa **Supr**, o usa **Quitar conexión** en **Propiedades**. Los bloques y sus valores fijos no cambian. Los voltajes que llegaban por ese cable dejan de llegar.

## Si el resultado es distinto {#checks}

- **El cable no se crea y aparece un error.** Lee qué puerto menciona. Suele faltar un nivel lógico, haber dos voltajes distintos o estar fuera del rango de entrada. Consulta [avisos de voltaje](./warnings.md).
- **El puerto no acepta más cables.** Puede tener un límite `maxConnections`.
- **No ves los botones.** El panel está oculto. Pulsa **Panel** y abre **Propiedades**.
