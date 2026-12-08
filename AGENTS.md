# AGENTS.md — 05-hook-app

Demostración de hooks de React y custom hooks.

## Stack

- React 18.2.0
- Vite 6.2.0
- React Router 7.3.0
- Jest 29.7.0

## Comandos

Gestor de paquetes: `yarn`.

| Comando | Ejecuta |
|---|---|
| `yarn dev` | `vite` |
| `yarn build` | `vite build` |
| `yarn lint` | `eslint .` |
| `yarn preview` | `vite preview` |
| `yarn test` | `jest --watchAll` |

## Estructura

| Ruta | Contenido |
|---|---|
| `src/01-useState/ … 09-context/` | Un ejemplo por carpeta |
| `src/hooks/` | useCounter, useFetch, useForm, useTodo |

## Arquitectura

- `main.jsx` monta el ejemplo activo; el de context usa React Router.

## Convenciones

- JSX en JavaScript, componentes funcionales con named exports.
- Tests con Jest + Testing Library en `tests/` replicando `src/`.
- Hooks reutilizables en `src/hooks` exportados por `index.js`.

Más detalle en [README.md](./README.md).
