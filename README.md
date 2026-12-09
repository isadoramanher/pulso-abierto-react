# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
## Mejora de mantenibilidad

- **Problema identificado:** el formateo del precio con `Intl.NumberFormat` estaba repetido en `CryptoCard.tsx`.
- **Cambio realizado:** se creó `src/utils/formatPrice.ts` con una única función `formatPrice` y se usa desde `CryptoCard.tsx`.
- **Comprobación:** ejecuté `npm run build`, `npm run test` y `npm run preview`; la aplicación carga y los precios se muestran igual que antes, sin errores.
## Verificación final

- **Fecha de verificación:** 8 de diciembre de 2026
- **Pruebas ejecutadas:** `npm.cmd run test` — sin fallos
- **Build generado correctamente:** `npm.cmd run build` — sin errores
- **Preview comprobado:** la aplicación carga, se consultan los precios y funciona la navegación
- **Despliegue realizado:** Vercel en estado Ready
- **URL publicada:** https://pulso-abierto-react-2ajaxrqun-isadora-9efe.vercel.app