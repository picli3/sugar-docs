# POWER supplies

A POWER output provides a voltage. An input receives it through the wire and can limit which values it accepts. You need edit permission to change the examples.

## 6 V battery {#battery}

[Download battery.yaml](/battery.yaml)

1. Import the file and open **Voltages**. You will see **No issues on checked connections**.
2. Select **LOAD** and expand **VIN**. It reads 6 V, inherited from **BAT** through **SENSE**.

The value does not have to be a logic level. For POWER you can enter any voltage greater than zero.

![6 V path from LOAD back to the battery](/images/en/power.png)

## Set the supply and range {#source}

Under **Properties → Ports**:

| Port | Field | Example |
| --- | --- | --- |
| Output | **Output source: Manual value** and **Output voltage (V)** | 6 |
| Input | **Input range**, with minimum and maximum | 4.5 to 9 |
| Bidirectional | **Automatic (from wire)**, or the fields above | |

Click **Apply voltage**. To remove a value, clear its fields and apply.

The range does not set the voltage. An input without a supply still shows `? V`, even if it has a range.

## Follow another port {#inherit}

A load switch outputs whatever it receives. On its output, choose **↳ VIN** under **Output source**. In YAML:

```yaml [switch.yaml]
- { id: vout, label: VOUT, protocol: POWER, direction: out, voltageFrom: vin, compatibleWith: [GPIO, ANALOG] }
```

A regulator does not follow its input. Give it a **Manual value** with its output voltage.

## Bidirectional POWER {#bidirectional}

A sense resistor or a connector passes the rail through. Use a single bidirectional port set to automatic, like **RAIL** in the example. The voltage enters on one side and leaves on the other unchanged.

## If your results differ {#checks}

- **`? V` on an input.** Follow **Path to supply** and check the first port without a value.
- **Outside range.** Compare the supply with the limits. See [warnings](./warnings.md#range).
- **Conflicting supplies.** Two different voltages reach the same rail. Sugar does not choose one.
