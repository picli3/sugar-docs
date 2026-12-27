# GPIO without power

When a GPIO shows **`? V`**, Sugar cannot determine its logic level. This does not mean 0 V. In this example the signal wire is still connected, but U1 has lost its supply.

## Import the example {#example}

[Download gpio.yaml](/gpio.yaml)

Use a **dev** or **Admin** account. In **Projects**, choose **Import YAML** and open the downloaded file. Sugar creates a project called **GPIO 3.3 V**. If you already have a shared copy, you need permission to edit it.

| Connection | What to check |
| --- | --- |
| DC · OUT → U1 · VCC | The supply delivers 3.3 V. VCC accepts 1.8 to 3.6 V. |
| U1 · Y → U2 · A | Y inherits 3.3 V from VCC. A has a fixed logic level of 3.3 V. |

## Reproduce the warning {#warning}

1. Select the **DC · OUT → U1 · VCC** wire. In **Properties**, click **Remove connection**. Keep the GPIO wire connected.
2. Check that **Y** shows `? V` while **A** still shows `3.3 V`.
3. Open **Voltages**. The connection between Y and A reports **Missing level**. The range on VCC tells you what the input accepts. It cannot tell you what the supply delivers.

![Missing level warning between U1 · Y and U2 · A](/images/en/gpio.png)

## Trace and reconnect {#trace}

1. Select **U1**. In **Properties → Ports**, expand **Y**.
2. Read **Path to supply**. The path stops at **VCC** because its supply wire is missing.
3. Drag from **OUT** on **DC** to **VCC** on **U1**. Expand **Y** again if the panel closed.
4. Check that the path now reaches **DC · OUT**, **Y** shows `↳ 3.3 V` again and **Voltages** shows ✓. Save if you want to keep the revision.

![Path from Y to the DC supply through VCC](/images/en/gpio-trace.png)

## If your results differ {#checks}

- **Y stays at 3.3 V after disconnection.** Check that you removed the POWER wire. The YAML for Y should contain `logicVoltageFrom: vcc`. A fixed `logicVoltage` hides the loss of power.
- **No warning between Y and A.** If you removed the GPIO wire, restore power first, then reconnect the signal. Sugar may reject a new connection between an unrated port and one with a fixed level.
