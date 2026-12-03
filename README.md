# Práctica 9 — Máquina de Turing (React)
Lee un TXT con la descripción formal (Q, Σ, T, q0, B, F, δ) y ejecuta una MT determinista de una cinta paso a paso (cinta, estado, cabezal, tabla de procesamiento). Soporta R, L y S; `#` abre comentarios; sin transición definida = rechazo explícito.
## Uso local
`npm install && npm run dev`
## Despliegue (GitHub Pages)
Repo **público** → Settings → Pages → Source: **GitHub Actions** → push a `main`. Alternativa: Vercel/Netlify (build `npm run build`, salida `dist`).
## Formato TXT
Ver `src/examples/`. Límite: símbolos de un solo carácter, sin la coma como símbolo.
