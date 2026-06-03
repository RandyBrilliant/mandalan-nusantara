# Wireframe: Auth

## Screens

- Register
- Login
- Forgot password (Phase 2)

## Register layout

```text
[ Logo ]
[ Email        ]
[ Username     ]
[ Password     ]
[ Register btn ]
→ Login link
```

## API (Phase 1)

| Method | Path | Schema |
|--------|------|--------|
| POST | `/v1/auth/register` | `registerRequestSchema` |
| POST | `/v1/auth/login` | `loginRequestSchema` |

## State

- Form: local React state
- Session: httpOnly refresh + access in memory (TanStack Query)

## Use case

`RegisterUser`, `LoginUser`
