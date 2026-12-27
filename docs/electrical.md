# Configurar límites eléctricos

Si ambos extremos tienen el mismo nivel nominal, no necesitas esta configuración. Úsala para comprobar los umbrales de la hoja de datos o para conectar niveles nominales distintos cuando ambos chips lo admiten.

::: warning Valores didácticos
Los números de estos ejemplos no pertenecen a ningún componente. Usa siempre los de la hoja de datos de tu pieza, con su misma alimentación y temperatura.
:::

## Umbrales de entrada y salida {#thresholds}

[Descargar margins.yaml](/margins.yaml)

1. Importa el archivo y selecciona **RECEIVER**.
2. Despliega el puerto **A** y **Configuración eléctrica avanzada**.
3. Localiza los campos en la tabla. Escribe solo los que garantice la hoja de datos.
4. Pulsa **Aplicar límites** y revisa los [márgenes](./margins.md).

| Campo | YAML | Qué indica |
| --- | --- | --- |
| VOH min, VOL max | `vohMin`, `volMax` | Peor nivel alto y bajo de la salida |
| VIH min, VIL max | `vihMin`, `vilMax` | Umbrales de la entrada |
| VOUT min, VOUT max | `outputMin`, `outputMax` | Extremos que puede alcanzar la salida |
| VIN min, VIN max | `inputMin`, `inputMax` | Rango recomendado de la entrada |
| VIN abs min, VIN abs max | `absoluteMin`, `absoluteMax` | Límite que puede dañar la entrada |

Los campos de entrada solo aparecen en puertos `in` y `bidirectional`. Los de salida, en `out` y `bidirectional`.

![Campos de umbrales y límites del puerto A](/images/es/electrical.png)

## Entrada Schmitt {#schmitt}

Usa **VT+ max** y **VT− min** en lugar de VIH y VIL. No se pueden combinar. El nivel alto debe superar VT+ y el bajo debe quedar por debajo de VT−.

## Drenador abierto y polarización {#open-drain}

[Descargar open-drain.yaml](/open-drain.yaml)

En I²C los dispositivos solo tiran a nivel bajo. El nivel alto lo pone el pull-up.

```yaml [open-drain.yaml]
- id: i2c
  label: I2C0
  protocol: I2C
  direction: bidirectional
  logicVoltage: 3.3
  electrical: { drive: openDrain, pullUp: 3.3, volMax: 0.4, outputMin: 0, vihMin: 2.3, vilMax: 0.9, inputMin: 0, inputMax: 3.6 }
```

1. En **Tipo de salida**, elige **Drenador abierto** en todos los dispositivos del bus.
2. Indica el pull-up en uno solo. Escribe su voltaje, o elige en **Referencia** el puerto POWER al que está conectado.
3. No escribas VOH min ni VOUT max. En drenador abierto dependen del pull-up.

Una salida push-pull en ese bus se marca como error. También dos pull-ups con voltajes distintos.

## Condiciones {#conditions}

En **Nivel lógico de referencia (V)**, escribe la alimentación para la que la hoja garantiza los límites. Si el pin trabaja a otro voltaje, Sugar no calcula márgenes y muestra **El nivel no coincide con la condición de la ficha**. El texto de **Carga, temperatura y fuente** es informativo.

## Si el resultado es distinto {#checks}

- **«Revisa» seguido de dos campos.** Están en orden incorrecto o se excluyen. Por ejemplo, VIL max debe ser menor que VIH min.
- **«Aplicar límites» está desactivado.** No hay cambios o queda un error.
- **Quieres quitar los límites.** Pulsa **Vaciar campos** y **Aplicar límites**.
