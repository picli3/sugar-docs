# Leer los márgenes

Un margen es la distancia entre lo que garantiza la salida y lo que necesita la entrada. Si es negativo, la conexión no está garantizada. Cualquier lector puede consultarlos.

## Consultar un ejemplo {#read}

[Descargar margins.yaml](/margins.yaml)

1. Importa el archivo y selecciona el cable.
2. En **Propiedades**, busca **Márgenes con los datos declarados**.

Son [valores didácticos](./electrical.md), no de un componente real:

| Margen | Cálculo | Resultado |
| --- | --- | --- |
| VOH mín. − VIH mín. | 2,7 − 2 | 0,7 V |
| VIL máx. − VOL máx. | 0,8 − 0,2 | 0,6 V |
| Límite inferior | 0 − 0 | 0 V |
| Límite superior | 3,6 − 3,3 | 0,3 V |
| Mínimo absoluto | 0 − (−0,3) | 0,3 V |
| Máximo absoluto | 4 − 3,3 | 0,7 V |

Cero cumple el límite, pero no deja reserva.

![Los seis márgenes del cable de ejemplo](/images/es/margins.png)

## Provocar y corregir un margen negativo {#negative}

1. En **RECEIVER · A**, cambia **VIH min** de 2 a 3 y pulsa **Aplicar límites**.
2. El cable muestra **Incompatibilidad eléctrica**. El margen alto es 2,7 − 3 = −0,3 V.
3. Vuelve a 2. En un circuito real no cambies el dato. Elige otra pieza o añade un [conversor](./converters.md).

El cable ya existía, así que se conserva con el aviso. Si importas un archivo con ese margen negativo, Sugar lo rechaza.

![Margen alto de −0,3 V marcado como incompatibilidad](/images/es/margins-negative.png)

## Recomendado y absoluto {#limits}

- El **rango recomendado** indica dónde funciona el componente según la hoja de datos.
- El **máximo absoluto** indica a partir de dónde puede dañarse. No es un valor de trabajo.

Un margen absoluto positivo no compensa un margen recomendado negativo.

## Datos que faltan {#missing}

**Sin datos** indica que no se pudo calcular ese margen. Si los niveles nominales coinciden, el cable puede seguir mostrando ✓. Si no coinciden, muestra **Faltan garantías** hasta que completes los límites necesarios.

## Qué queda fuera {#outside}

Sugar compara valores fijos en voltios. No calcula corriente ni consumo, caída en cables, carga, resistencia del pull-up, tiempo de subida, velocidad, ruido, secuencia de encendido ni temperatura. Tampoco comprueba los puertos ANALOG. Confírmalo con la hoja de datos y mediciones.

## Si el resultado es distinto {#checks}

- **No aparecen márgenes.** Ninguno de los extremos tiene límites declarados.
- **Los valores no coinciden.** Comprueba que lees el sentido correcto. En puertos bidireccionales se calculan ambos.
