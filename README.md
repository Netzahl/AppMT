# Máquina de Turing — Práctica 9

Aplicación web que lee desde un archivo TXT la descripción formal de una **Máquina de Turing determinista de una cinta** y la ejecuta paso a paso.

**Demo en línea:** [URL de GitHub Pages]

## Integrantes · Grupo 302

- López Návarez Mario David
- Soto Campos Yahir Agustin
- Velazquez Gaxiola Marco Antonio
- Mendoza Gutierrez Cesar Oswaldo

## Qué hace

- Carga el TXT con la definición formal M = (Q, Σ, T, δ, q0, B, F), desde un archivo o pegándolo en el cuadro de texto.
- Valida la definición antes de ejecutar: estados fuera de Q, símbolos fuera de T/Σ/B y transiciones duplicadas (no determinismo).
- Ejecuta con **Paso, Atrás, Auto y Reiniciar**, con velocidad ajustable.
- Muestra la cinta con el cabezal resaltado, el estado actual, la posición del cabezal y el símbolo leído.
- Registra el **procesamiento estado por estado**: transición aplicada y contenido de la cinta en cada paso.
- Si no existe transición para el estado y el símbolo leídos, lo indica claramente y rechaza.
- Soporta movimientos `R`, `L` y `S` (sin movimiento). La cinta es infinita en ambas direcciones.
- Ninguna máquina está escrita en el código: todo viene del TXT.

## Formato del archivo TXT

```
###Comentario (las líneas que empiezan con # se ignoran)###
Q={q0,q1,q2}
Σ={0,1}
T={0,1,X}
q0=q0
B=%
F={q2}
δ (q0,0)=(q1,X,R)
δ (q1,%)=(q2,%,S)
```

- `B` es el símbolo blanco; en el diagrama se dibuja como □.
- Cada transición se escribe `δ (estado,símbolo)=(nuevoEstado,escribe,movimiento)`.
- Los símbolos deben ser de **un solo carácter** y la coma no puede ser símbolo.
- Dos ejemplos listos en `src/examples/`: complemento a 2 y verificación de `w$w`.

## Ejecutar en local

Requiere Node.js 20 o superior.

```
npm install
npm run dev
```

## Despliegue

El workflow de `.github/workflows/deploy.yml` publica en GitHub Pages con cada push a `main`. Requiere repo público y Settings → Pages → Source: GitHub Actions.

## Estructura

```
src/tm.js        Parser del TXT y simulador
src/App.jsx      Interfaz React
src/examples/    Máquinas de ejemplo en TXT
```