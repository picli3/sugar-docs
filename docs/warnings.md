# Entender los avisos de voltaje

El botón **Voltajes** del tablero resume las conexiones evaluadas. Ábrelo y elige un aviso para ir al puerto. Cualquier lector puede consultarlo. Para corregir necesitas permiso de edición.

## Símbolos {#symbols}

| Símbolo | Significado | Qué hacer |
| --- | --- | --- |
| ✓ | Niveles compatibles | Nada |
| ? | Falta un voltaje o una garantía | Completa el dato o la alimentación |
| ⚠ | Falta el nivel de un extremo, valor fuera de rango o incompatibilidad eléctrica | Lee el detalle |
| ≠ | Niveles incompatibles | Corrige un extremo o usa un [conversor](./converters.md) |
| ⇄ | Fuentes contradictorias | Deja una sola fuente para ese riel |
| ↻ | Ciclo de alimentación | Interrumpe el bucle |
| ↳ | Voltaje heredado de otro puerto | Es informativo |

En cualquier puerto, **Recorrido hasta la fuente** muestra de dónde viene el valor. El primer punto sin valor suele ser la causa.

## Falta la alimentación {#missing}

Sigue la [guía de GPIO](./gpio.md). Un cable retirado deja `? V` en todos los pines que heredaban de él.

## Fuentes contradictorias {#conflict}

[Descargar conflict.yaml](/conflict.yaml)

1. Importa el archivo. **LOAD** recibe 5 V de **MAIN** y 3,3 V de **BACKUP**. Aparece **⇄ Fuentes contradictorias**.
2. Quita uno de los cables. El aviso desaparece.

Si tu circuito elige entre dos fuentes, dibuja el selector como un bloque con dos entradas y una salida de valor fijo.

![Dos fuentes distintas conectadas a LOAD y su aviso](/images/es/warnings.png)

## Ciclo {#cycle}

[Descargar cycle.yaml](/cycle.yaml)

1. Importa el archivo. **SW-A** y **SW-B** se alimentan uno al otro. Aparece **↻ Ciclo de alimentación**.
2. Quita el cable que va de **SW-B** a **SW-A**. El ciclo pasa a ser un voltaje pendiente.
3. Conecta una fuente a la entrada de **SW-A** para obtener un valor.

## Fuera de rango {#range}

[Descargar battery.yaml](/battery.yaml)

1. Importa el archivo. **LOAD · VIN** admite de 4,5 a 9 V y recibe 6 V.
2. En **BAT · OUT**, cambia el voltaje a 12 y aplica. **VIN** queda **Fuera de rango**.
3. Vuelve a 6 V. Amplía el rango solo si la hoja de datos lo permite.

![Una fuente de 12 V fuera del rango de LOAD](/images/es/warnings-range.png)

## Conexiones nuevas y existentes {#existing}

Sugar aplica reglas distintas según el caso:

- **Un cable nuevo o un archivo importado** se rechaza si solo un extremo tiene nivel, hay un margen negativo o se supera el rango. Para conectar niveles nominales distintos hacen falta [garantías eléctricas suficientes](./electrical.md).
- **Un cable existente** se conserva y se marca cuando un cambio en otro punto del riel o en los límites eléctricos lo hace incompatible. Puedes guardar.
- **Dos valores fijos unidos por un mismo cable** deben ser siempre compatibles. Si cambias uno, Sugar rechaza el cambio. Quita primero el cable.

Sugar admite y marca ciclos y conflictos entre fuentes POWER. Resuélvelos antes de añadir o importar una conexión digital cuyo nivel dependa de ese riel.

## Si el resultado es distinto {#checks}

- **✓ no garantiza el circuito.** Significa que no hay problemas en lo evaluado. ANALOG, corriente, carga y tiempos no se evalúan. Consulta [qué queda fuera](./margins.md#outside).
- **El aviso no desaparece al corregir un bloque.** Pueden quedar otros en el mismo riel. Sigue el recorrido desde la fuente.
