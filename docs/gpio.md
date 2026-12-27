# GPIO sin alimentación

Si un GPIO muestra **`? V`**, Sugar desconoce su nivel lógico. Eso no equivale a 0 V. En este ejemplo, el cable de señal sigue conectado y la avería está en la alimentación de U1.

## Importar el ejemplo {#example}

[Descargar gpio.yaml](/gpio.yaml)

Necesitas una cuenta **dev** o **Admin**. En **Proyectos**, elige **Importar YAML** y abre el archivo descargado. Sugar crea un proyecto llamado **GPIO 3.3 V**. Si ya tienes una copia compartida, necesitas permiso de edición para modificarla.

| Conexión | Qué comprobar |
| --- | --- |
| DC · OUT → U1 · VCC | La fuente entrega 3,3 V. VCC admite de 1,8 a 3,6 V. |
| U1 · Y → U2 · A | Y hereda 3,3 V de VCC. A tiene un nivel fijo de 3,3 V. |

## Reproducir el aviso {#warning}

1. Selecciona el cable **DC · OUT → U1 · VCC**. En **Propiedades**, pulsa **Quitar conexión**. Deja conectado el cable GPIO.
2. Observa que **Y** muestra `? V` y **A** conserva `3.3 V`.
3. Abre **Voltajes**. Verás **Falta un nivel** en la conexión entre Y y A. El intervalo que aparece en VCC indica qué admite la entrada. Por sí solo no determina el voltaje que recibe.

![Aviso Falta un nivel entre U1 · Y y U2 · A](/images/es/gpio.png)

## Rastrear y reconectar {#trace}

1. Selecciona **U1**. En **Propiedades → Puertos**, despliega **Y**.
2. Lee **Recorrido hasta la fuente**. El recorrido termina en **VCC** porque falta el cable que lo alimenta.
3. Arrastra desde el conector **OUT** de **DC** hasta **VCC** de **U1**. Vuelve a abrir **Y** si se cerró el panel.
4. Comprueba que el recorrido ahora llega a **DC · OUT**, que **Y** vuelve a mostrar `↳ 3.3 V` y que **Voltajes** muestra ✓. Guarda si quieres conservar la revisión.

![Recorrido de Y hasta la fuente DC a través de VCC](/images/es/gpio-trace.png)

## Si el resultado es distinto {#checks}

- **Y sigue en 3,3 V al desconectar.** Revisa que quitaste el cable POWER. En el YAML de Y debe figurar `logicVoltageFrom: vcc`. Un valor fijo en `logicVoltage` oculta la pérdida de alimentación.
- **Falta el aviso entre Y y A.** Si quitaste el cable GPIO, vuelve a conectar primero la alimentación y después la señal. Sugar puede rechazar una conexión nueva entre un extremo sin nivel y otro con nivel fijo.
