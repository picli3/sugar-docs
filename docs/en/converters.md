# Level shifters and compatible protocols

Use this guide when two ends work at different levels or when a POWER rail reaches a GPIO or ANALOG pin.

## 1.8 V to 3.3 V level shifter {#shifter}

[Download level-shifter.yaml](/level-shifter.yaml)

1. Import the file. **SENSOR** uses 1.8 V and **MCU** uses 3.3 V.
2. Select **SHIFT**. **LV** inherits from **VLV** and **HV** inherits from **VHV**.
3. Open **Voltages**. There should be no errors.

These are the ports of the level shifter:

```yaml [level-shifter.yaml]
- { id: vlv, label: VLV, protocol: POWER, direction: in }
- { id: vhv, label: VHV, protocol: POWER, direction: in }
- { id: lv, label: LV, protocol: I2C, direction: bidirectional, logicVoltageFrom: vlv }
- { id: hv, label: HV, protocol: I2C, direction: bidirectional, logicVoltageFrom: vhv }
```

Without it, Sugar rejects a direct wire between 1.8 V and 3.3 V. The diagram does not confirm that the level shifter suits the speed or type of bus. Check its datasheet.

![Level shifter between a 1.8 V sensor and a 3.3 V MCU](/images/en/converters.png)

## Regulator, switch and gate {#switch}

[Download switch.yaml](/switch.yaml)

The switch output supplies the gate and also reaches two MCU pins: a digital one that detects power and an analog one that measures it.

1. Import the file and select **SW**.
2. Expand **VOUT**. **Compatible protocols** includes **GPIO** and **ANALOG**.
3. Check for 3.3 V at **GATE · Y** and **MCU · PG**.
4. Remove the wire between **LDO** and **SW**. Pins that depended on the rail change to `? V`.

A POWER output connected to GPIO uses its output voltage as the logic level. You do not set it separately.

## Accept another protocol {#compatible}

Expand the port and click the protocol under **Compatible protocols**. Doing this on one end is enough. The color and main protocol do not change.

This option only lets you draw the connection. Levels are still checked. **POWER to ANALOG is not checked.** Verify the ADC range yourself and add a divider if needed.

## If your results differ {#checks}

- **Incompatible protocols.** Select it on one end only if the real circuit allows it.
- **One side of the level shifter shows `? V`.** **VLV** or **VHV** is not connected.
- **The summary shows ✓, but the ADC only accepts 1.1 V.** ANALOG connections are left out of the summary.
