# Setting electrical limits

If both ends have the same nominal level, you do not need these settings. Use them to check datasheet thresholds or to connect different nominal levels when both chips allow it.

::: warning Example values
The numbers in these examples do not belong to any component. Always use those from your part’s datasheet, at the same supply and temperature.
:::

## Input and output thresholds {#thresholds}

[Download margins.yaml](/margins.yaml)

1. Import the file and select **RECEIVER**.
2. Expand port **A** and **Advanced electrical settings**.
3. Find the fields in the table. Only enter those the datasheet guarantees.
4. Click **Apply limits** and review the [margins](./margins.md).

| Field | YAML | What it means |
| --- | --- | --- |
| VOH min, VOL max | `vohMin`, `volMax` | Worst high and low output level |
| VIH min, VIL max | `vihMin`, `vilMax` | Input thresholds |
| VOUT min, VOUT max | `outputMin`, `outputMax` | Extremes the output can reach |
| VIN min, VIN max | `inputMin`, `inputMax` | Recommended input range |
| VIN abs min, VIN abs max | `absoluteMin`, `absoluteMax` | Limit beyond which the input may be damaged |

Input fields only appear on `in` and `bidirectional` ports. Output fields appear on `out` and `bidirectional`.

![Threshold and limit fields for port A](/images/en/electrical.png)

## Schmitt input {#schmitt}

Use **VT+ max** and **VT− min** instead of VIH and VIL. They cannot be combined. The high level must exceed VT+ and the low level must stay below VT−.

## Open drain and pull-up {#open-drain}

[Download open-drain.yaml](/open-drain.yaml)

On I²C, devices only pull the line low. The pull-up provides the high level.

```yaml [open-drain.yaml]
- id: i2c
  label: I2C0
  protocol: I2C
  direction: bidirectional
  logicVoltage: 3.3
  electrical: { drive: openDrain, pullUp: 3.3, volMax: 0.4, outputMin: 0, vihMin: 2.3, vilMax: 0.9, inputMin: 0, inputMax: 3.6 }
```

1. Under **Output drive**, choose **Open drain** on every device on the bus.
2. Set the pull-up on only one. Enter its voltage, or under **Reference** choose the POWER port it connects to.
3. Leave out VOH min and VOUT max. With open drain they depend on the pull-up.

A push-pull output on that bus is flagged as an error. So are two pull-ups at different voltages.

## Conditions {#conditions}

In **Reference logic voltage (V)**, enter the supply at which the datasheet guarantees the limits. If the pin works at another voltage, Sugar does not calculate margins and shows **Voltage differs from datasheet condition**. The text in **Load, temperature and source** is for information only.

## If your results differ {#checks}

- **“Check” followed by two fields.** They are in the wrong order or exclude each other. For example, VIL max must be lower than VIH min.
- **“Apply limits” is disabled.** Nothing has changed or an error remains.
- **You want to remove the limits.** Click **Clear fields**, then **Apply limits**.
