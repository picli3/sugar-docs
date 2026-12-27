# Niveles lógicos

Las señales digitales, como GPIO, I²C, SPI o UART, llevan un nivel lógico. Los dos extremos de un cable deben usar el mismo, salvo que declares [límites eléctricos](./electrical.md).

## Nivel fijo o heredado {#set}

Selecciona el bloque, despliega el puerto y elige en **Nivel lógico**:

- **Un valor fijo**, como **3.3 V**, si no depende de la alimentación del diagrama.
- **↳** seguido de un puerto, dentro de **Heredar de POWER**, si el pin sigue a **VCC**, **VDD** o **VIO**.

Heredar es preferible cuando dibujas la alimentación. Si cambias el riel, cambia también el nivel. Si la desconectas, aparece `? V`, como en la [guía de GPIO](./gpio.md).

Elige el pin que alimenta la interfaz. En un chip con **VDD** de 1,8 V y **VIO** de 3,3 V, los puertos digitales siguen a **VIO**.

## I²C a 3,3 V {#i2c}

[Descargar i2c.yaml](/i2c.yaml)

1. Importa el archivo.
2. Selecciona el cable. Ambos extremos muestran 3,3 V y **Niveles compatibles**.
3. Abre la pestaña **YAML**. Cada bloque tiene un puerto como este:

```yaml [i2c.yaml]
- { id: i2c, label: I2C, protocol: I2C, direction: bidirectional, logicVoltage: 3.3 }
```

I²C es bidireccional. Un cable representa SDA y SCL a la vez. Para añadir otro dispositivo, conéctalo a cualquiera de los que ya están en el bus.

El nivel nominal no comprueba las resistencias de pull-up. Para incluirlas, consulta [drenador abierto](./electrical.md#open-drain).

![Cable I²C con ambos extremos a 3,3 V](/images/es/logic.png)

## Si el resultado es distinto {#checks}

- **«Define el nivel lógico … antes de conectar».** Solo un extremo tiene nivel. Completa el otro. Si ninguno lo tiene, la conexión se permite y queda pendiente.
- **Niveles incompatibles.** Revisa la hoja de datos o añade un [conversor](./converters.md).
- **No aparece «Heredar de POWER».** El bloque no tiene puertos POWER. Añádelos en la pestaña **YAML**.
