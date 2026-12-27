# Logic levels

Digital signals such as GPIO, I²C, SPI or UART have a logic level. Both ends of a wire must use the same one, unless you declare [electrical limits](./electrical.md).

## Fixed or inherited level {#set}

Select the block, expand the port and choose under **Logic voltage**:

- **A fixed value**, such as **3.3 V**, if it does not depend on a supply in the diagram.
- **↳** followed by a port, inside **Inherit from POWER**, if the pin follows **VCC**, **VDD** or **VIO**.

Inheriting is better when you draw the supply. If you change the rail, the level changes too. If you disconnect it, `? V` appears, as in the [GPIO guide](./gpio.md).

Choose the pin that supplies the interface. On a chip with a 1.8 V **VDD** and a 3.3 V **VIO**, digital ports follow **VIO**.

## I²C at 3.3 V {#i2c}

[Download i2c.yaml](/i2c.yaml)

1. Import the file.
2. Select the wire. Both ends show 3.3 V and **Matching levels**.
3. Open the **YAML** tab. Each block has a port like this one:

```yaml [i2c.yaml]
- { id: i2c, label: I2C, protocol: I2C, direction: bidirectional, logicVoltage: 3.3 }
```

I²C is bidirectional. One wire stands for both SDA and SCL. To add another device, connect it to any device already on the bus.

The nominal level does not check pull-up resistors. To include them, see [open drain](./electrical.md#open-drain).

![I²C wire with both ends at 3.3 V](/images/en/logic.png)

## If your results differ {#checks}

- **“Set the logic voltage … before connecting”.** Only one end has a level. Fill in the other. If neither has one, the connection is allowed and stays pending.
- **Level mismatch.** Check the datasheet or add a [level shifter](./converters.md).
- **“Inherit from POWER” is missing.** The block has no POWER ports. Add them in the **YAML** tab.
