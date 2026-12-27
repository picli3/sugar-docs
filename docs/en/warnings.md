# Understanding voltage warnings

The **Voltages** button on the board summarizes the connections checked. Open it and choose a warning to go to the port. Any reader can use it. You need edit permission to fix things.

## Symbols {#symbols}

| Symbol | Meaning | What to do |
| --- | --- | --- |
| ✓ | Matching levels | Nothing |
| ? | A voltage or guarantee is missing | Add the value or supply |
| ⚠ | Missing level at one end, value outside range or electrical mismatch | Read the detail |
| ≠ | Level mismatch | Fix one end or use a [level shifter](./converters.md) |
| ⇄ | Conflicting supplies | Leave a single supply on that rail |
| ↻ | Supply cycle | Break the loop |
| ↳ | Voltage inherited from another port | For information only |

On any port, **Path to supply** shows where the value comes from. The first point without a value is usually the cause.

## The supply is missing {#missing}

Follow the [GPIO guide](./gpio.md). A removed wire leaves `? V` on every pin that inherited from it.

## Conflicting supplies {#conflict}

[Download conflict.yaml](/conflict.yaml)

1. Import the file. **LOAD** receives 5 V from **MAIN** and 3.3 V from **BACKUP**. **⇄ Conflicting supplies** appears.
2. Remove one of the wires. The warning disappears.

If your circuit selects between two supplies, draw the selector as a block with two inputs and a fixed-value output.

![Two different supplies connected to LOAD and their warning](/images/en/warnings.png)

## Cycle {#cycle}

[Download cycle.yaml](/cycle.yaml)

1. Import the file. **SW-A** and **SW-B** supply each other. **↻ Supply cycle** appears.
2. Remove the wire from **SW-B** to **SW-A**. The cycle becomes a pending voltage.
3. Connect a supply to the input of **SW-A** to get a value.

## Outside range {#range}

[Download battery.yaml](/battery.yaml)

1. Import the file. **LOAD · VIN** accepts 4.5 to 9 V and receives 6 V.
2. On **BAT · OUT**, change the voltage to 12 and apply. **VIN** becomes **Outside range**.
3. Go back to 6 V. Only widen the range if the datasheet allows it.

![A 12 V supply outside the range of LOAD](/images/en/warnings-range.png)

## New and existing connections {#existing}

Sugar applies different rules in each case:

- **A new wire or an imported file** is rejected if only one end has a level, a margin is negative or a range is exceeded. Different nominal levels require [sufficient electrical guarantees](./electrical.md).
- **An existing wire** is kept and flagged when a change elsewhere on the rail or in the electrical limits makes it incompatible. You can still save.
- **Two fixed values joined by one wire** must always be compatible. If you change one, Sugar rejects the change. Remove the wire first.

Sugar accepts and flags cycles and conflicts between POWER supplies. Resolve them before adding or importing a digital connection whose level depends on that rail.

## If your results differ {#checks}

- **✓ does not guarantee the circuit.** It means there are no issues in what was checked. ANALOG, current, load and timing are not checked. See [what is left out](./margins.md#outside).
- **The warning stays after you fix a block.** There may be others on the same rail. Follow the path from the supply.
