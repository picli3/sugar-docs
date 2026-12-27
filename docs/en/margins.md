# Reading margins

A margin is the distance between what the output guarantees and what the input needs. If it is negative, the connection is not guaranteed. Any reader can see them.

## Check an example {#read}

[Download margins.yaml](/margins.yaml)

1. Import the file and select the wire.
2. In **Properties**, find **Margins from declared limits**.

These are [example values](./electrical.md), not those of a real component:

| Margin | Calculation | Result |
| --- | --- | --- |
| VOH min − VIH min | 2.7 − 2 | 0.7 V |
| VIL max − VOL max | 0.8 − 0.2 | 0.6 V |
| Lower limit | 0 − 0 | 0 V |
| Upper limit | 3.6 − 3.3 | 0.3 V |
| Absolute minimum | 0 − (−0.3) | 0.3 V |
| Absolute maximum | 4 − 3.3 | 0.7 V |

Zero meets the limit but leaves nothing to spare.

![The six margins of the example wire](/images/en/margins.png)

## Cause and fix a negative margin {#negative}

1. On **RECEIVER · A**, change **VIH min** from 2 to 3 and click **Apply limits**.
2. The wire shows **Electrical mismatch**. The high margin is 2.7 − 3 = −0.3 V.
3. Change it back to 2. In a real circuit, do not alter the value. Choose another part or add a [level shifter](./converters.md).

The wire already existed, so it stays with a warning. If you import a file with that negative margin, Sugar rejects it.

![High margin of −0.3 V flagged as a mismatch](/images/en/margins-negative.png)

## Recommended and absolute {#limits}

- The **recommended range** is where the component works according to its datasheet.
- The **absolute maximum** is the point beyond which it may be damaged. It is not an operating value.

A positive absolute margin does not make up for a negative recommended one.

## Missing values {#missing}

**No data** means that margin could not be calculated. If nominal levels match, the wire can still show ✓. If they do not, it shows **Missing guarantees** until you fill in the limits needed.

## What is left out {#outside}

Sugar compares fixed values in volts. It does not calculate current or consumption, wire drop, load, pull-up resistance, rise time, speed, noise, power-up sequence or temperature. It does not check ANALOG ports either. Confirm those with the datasheet and measurements.

## If your results differ {#checks}

- **There are no margins.** Neither end has declared limits.
- **The values do not match.** Check that you are reading the right direction. Bidirectional ports calculate both.
