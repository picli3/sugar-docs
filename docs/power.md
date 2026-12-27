# Alimentación POWER

Una salida POWER entrega un voltaje. Una entrada lo recibe por el cable y puede limitar qué valores acepta. Necesitas permiso de edición para cambiar los ejemplos.

## Batería de 6 V {#battery}

[Descargar battery.yaml](/battery.yaml)

1. Importa el archivo y abre **Voltajes**. Verás **Sin problemas en las conexiones evaluadas**.
2. Selecciona **LOAD** y despliega **VIN**. Lee 6 V, heredados de **BAT** a través de **SENSE**.

El valor no tiene que ser uno de los niveles lógicos. En POWER puedes escribir cualquier voltaje mayor que cero.

![Recorrido de 6 V desde LOAD hasta la batería](/images/es/power.png)

## Definir la fuente y el rango {#source}

En **Propiedades → Puertos**:

| Puerto | Campo | Ejemplo |
| --- | --- | --- |
| Salida | **Origen de la salida: Valor manual** y **Voltaje de salida (V)** | 6 |
| Entrada | **Rango de entrada**, con mínimo y máximo | 4,5 a 9 |
| Bidireccional | **Automático (desde el cable)**, o los campos anteriores | |

Pulsa **Aplicar voltaje**. Para quitar un valor, vacía sus campos y aplica.

El rango no fija el voltaje. Una entrada sin fuente sigue mostrando `? V`, aunque tenga rango.

## Seguir a otro puerto {#inherit}

Un interruptor de carga entrega lo que recibe. En su salida, elige **↳ VIN** en **Origen de la salida**. En YAML:

```yaml [switch.yaml]
- { id: vout, label: VOUT, protocol: POWER, direction: out, voltageFrom: vin, compatibleWith: [GPIO, ANALOG] }
```

Un regulador no sigue a su entrada. Dale un **Valor manual** con su voltaje de salida.

## POWER bidireccional {#bidirectional}

Una resistencia de medida o un conector dejan pasar el riel. Usa un solo puerto bidireccional en automático, como **RAIL** en el ejemplo. Entra por un lado y sale por el otro con el mismo voltaje.

## Si el resultado es distinto {#checks}

- **`? V` en una entrada.** Sigue **Recorrido hasta la fuente** y revisa el primer puerto sin valor.
- **Fuera de rango.** Compara la fuente con los límites. Consulta [avisos](./warnings.md#range).
- **Fuentes contradictorias.** Dos voltajes distintos llegan al mismo riel. Sugar no elige uno.
