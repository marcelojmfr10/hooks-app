# 05-hook-app

Demostración de hooks de React y custom hooks.

## Stack

- React 19.3.1
- Vite 6.2.0
- React Router 7.3.0
- Jest 29.7.0

## Arquitectura

- `main.jsx` monta el ejemplo activo; el de context usa React Router.

### Estructura

| Ruta | Contenido |
|---|---|
| `src/01-useState/ … 09-context/` | Un ejemplo por carpeta |
| `src/hooks/` | useCounter, useFetch, useForm, useTodo |

## Puesta en marcha

```bash
yarn install
yarn dev
```

## Scripts

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `vite build` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |
