# Conversores y protocolos compatibles

Usa esta guía cuando los dos extremos trabajan a niveles distintos o cuando un riel POWER llega a un pin GPIO o ANALOG.

## Conversor de 1,8 V a 3,3 V {#shifter}

[Descargar level-shifter.yaml](/level-shifter.yaml)

1. Importa el archivo. **SENSOR** usa 1,8 V y **MCU**, 3,3 V.
2. Selecciona **SHIFT**. **LV** hereda de **VLV** y **HV** hereda de **VHV**.
3. Abre **Voltajes**. No debe haber errores.

Estos son los puertos del conversor:

```yaml [level-shifter.yaml]
- { id: vlv, label: VLV, protocol: POWER, direction: in }
- { id: vhv, label: VHV, protocol: POWER, direction: in }
- { id: lv, label: LV, protocol: I2C, direction: bidirectional, logicVoltageFrom: vlv }
- { id: hv, label: HV, protocol: I2C, direction: bidirectional, logicVoltageFrom: vhv }
```

Sin él, Sugar rechaza un cable directo entre 1,8 V y 3,3 V. El diagrama no confirma que el conversor sirva para la velocidad o el tipo de bus. Compruébalo en su hoja de datos.

![Conversor entre un sensor de 1,8 V y un MCU de 3,3 V](/images/es/converters.png)

## Regulador, interruptor y puerta {#switch}

[Descargar switch.yaml](/switch.yaml)

La salida del interruptor alimenta la puerta y también llega a dos pines del MCU: uno digital, que detecta si hay alimentación, y otro analógico, que la mide.

1. Importa el archivo y selecciona **SW**.
2. Despliega **VOUT**. En **Protocolos compatibles** están **GPIO** y **ANALOG**.
3. Comprueba los 3,3 V en **GATE · Y** y en **MCU · PG**.
4. Quita el cable entre **LDO** y **SW**. Los pines que dependían del riel pasan a `? V`.

Una salida POWER conectada a GPIO usa su voltaje de salida como nivel lógico. No se configura aparte.

## Aceptar otro protocolo {#compatible}

Despliega el puerto y pulsa el protocolo en **Protocolos compatibles**. Basta con hacerlo en uno de los extremos. El color y el protocolo principal no cambian.

Esta opción solo permite dibujar la conexión. Los niveles se siguen comprobando. **POWER hacia ANALOG no se comprueba.** Verifica tú el rango del ADC y añade un divisor si hace falta.

## Si el resultado es distinto {#checks}

- **Protocolos incompatibles.** Márcalo en un extremo solo si el circuito real lo permite.
- **Un lado del conversor muestra `? V`.** Falta conectar **VLV** o **VHV**.
- **Hay ✓ en el resumen, pero el ADC solo admite 1,1 V.** Las conexiones ANALOG quedan fuera del resumen.
