# Revisar un proyecto con IA

La IA opina sobre la arquitectura del diagrama. No modifica el proyecto ni sustituye la hoja de datos. Necesitas permiso de edición y que el administrador haya habilitado un proveedor.

## Pedir una revisión {#request}

1. Antes de solicitar el análisis, revisa el tablero. Sugar guarda una copia del diagrama con el resultado, incluidas las anotaciones y los cambios sin guardar. Las cuentas con acceso de lectura pueden consultar esa copia en el [historial de análisis](./analyses.md). Abre el proyecto y pulsa **IA**.
2. Escribe un **Enfoque opcional**, como «Revisar la alimentación del sensor».
3. Pulsa **Analizar** para buscar problemas y datos que faltan, o **Recomendar** para obtener mejoras.
4. Contrasta la respuesta con el diagrama y las hojas de datos.

Puedes seguir trabajando mientras responde. Solo se permite una consulta a la vez.

![Panel de IA con un enfoque escrito y los botones Analizar y Recomendar](/images/es/ai.png)

## Qué se envía {#context}

| Se envía al proveedor | No se envía |
| --- | --- |
| Nombre del proyecto y tu enfoque | Imágenes y anotaciones |
| Nombre, función, modelo, propiedades y puertos de cada bloque | Correos y cuentas |
| Conexiones | Otros proyectos e historial |
| **Los cambios del tablero que aún no has guardado** | Archivos o páginas enlazados |

Sugar omite las propiedades cuyo nombre sugiere una contraseña, un token, un correo o una imagen. No puede reconocer un secreto dentro de un texto normal. **No escribas secretos en nombres, notas ni descripciones.**

El YAML pendiente debe aplicarse antes. La IA no recibe los límites de **Configuración eléctrica avanzada**. Para revisarlos, usa [Márgenes](./margins.md).

## Si se agota la cuota {#quota}

Verás **Tu cuota no alcanza para reservar esta solicitud**. No se llama al proveedor. Espera al siguiente periodo o pide una ampliación al administrador. El resto de Sugar sigue funcionando.

Antes de cada consulta se reserva una estimación de consumo. Si la llamada falla, esa reserva se mantiene hasta el siguiente periodo.

## Si el resultado es distinto {#checks}

- **«La IA no está disponible».** El administrador debe configurar y habilitar un proveedor.
- **«La pizarra cambió».** La respuesta corresponde al estado anterior. Pide otra si el cambio es relevante.
- **«No se pudo completar la solicitud».** Pulsa **Actualizar historial** antes de repetir. La respuesta podría haberse guardado.
- **La respuesta supera el límite.** Escribe un enfoque más concreto.
