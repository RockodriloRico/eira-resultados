# eira-resultados

Plataforma de entrega digital segura y trazable de resultados para EIRA Movimiento Rosa A.C.

> **Estado: etapas 0–3 completadas, sin desplegar.** El MVP funciona en local y los artefactos de despliegue
> (plantilla SAM, `config.json`, Cognito con PKCE, observabilidad y pipeline) están listos, pero **nada está
> desplegado en AWS**. El primer despliegue, en `demo`, requiere una autorización expresa e independiente.
> El proyecto usa exclusivamente **datos sintéticos**.

## Estructura

```
├── frontend/            # React + TypeScript + Vite (CSS Modules)
├── backend/             # AWS Lambda (Node.js 24, TypeScript)
├── packages/shared/     # Contratos y constantes compartidas (@eira/shared)
├── infrastructure/      # AWS SAM: plantilla, pruebas y DynamoDB Local (sin despliegue)
├── scripts/             # Utilidades locales (datos sintéticos)
├── docs/                # Arquitectura, modelo de datos, requisitos y ADRs
└── .github/workflows/   # CI sin despliegue
```

## Requisitos

- Node.js **24.x LTS** (ver `.nvmrc`) y npm ≥ 11.
- AWS SAM CLI 1.174.0, Python 3.10+ y Docker para la infraestructura (etapa 1).

Detalles e instalación: [docs/requirements.md](docs/requirements.md).

## Ejecución local

```bash
npm ci
npm run check                  # formato, lint, tipos, pruebas y build
npm run demo                   # demo completa (requiere Docker): http://127.0.0.1:5173
```

La demo levanta DynamoDB Local, la API local (`127.0.0.1:3001`, mismos handlers que las Lambdas) y
Vite (`127.0.0.1:5173`). Solo usa datos sintéticos, `MockSmsProvider` y el `demoPin` en pantalla;
no usa AWS ni credenciales.

- **Paciente:** `#/` con `Ana Prueba Sintética`, `1985-03-14`, `SINT-0001` (o `SINT-0002`:
  `Beatriz Ejemplo Ficticia`, `1990-11-02`).
- **Administración:** `#/admin`, con una identidad sintética que solo existe en el servidor local.
  En AWS la administración usa Cognito.

## Documentación

- [Índice de documentación](docs/README.md)
- [Arquitectura](docs/architecture.md)
- [Modelo de datos](docs/data-model.md)
- [Runbook de despliegue](docs/runbook-deploy.md) (propuesto, sin ejecutar)
- [Decisiones (ADR)](docs/adr/)

## Plan por etapas

| Etapa | Alcance                                                                                     | Estado             |
| ----- | ------------------------------------------------------------------------------------------- | ------------------ |
| 0     | Estructura base, lint, pruebas, CI                                                          | Completada (PR #1) |
| 1     | Plantilla AWS SAM sin desplegar, esqueletos Lambda, DynamoDB Local                          | Completada (PR #2) |
| 2     | Lógica de negocio, PIN, sesiones, descarga, administración, frontend y demo local           | Completada (PR #3) |
| 3     | Preparación para despliegue e integración con AWS (Cognito en frontend, observabilidad, CD) | Completada (PR #5) |

La corrección de seguridad posterior (PR #6) actualizó `cross-spawn` a 7.1.0 por
[GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m); solo es dependencia de desarrollo de `eslint`.

Ninguna etapa ha desplegado recursos en AWS. Pendiente:

- **Primer despliegue en `demo`:** requiere autorización expresa e independiente, además de crear antes el proveedor
  OIDC, los roles por fase y los environments ([deploy-pipeline.md](docs/deploy-pipeline.md)).
- **SMS real:** sin proveedor; `demo` usa `MockSmsProvider` y `prod` no es funcional para pacientes hasta integrar
  `AwsSnsSmsProvider` en una etapa posterior.
- **Validación en AWS:** Cognito (PKCE, TOTP, grupo `admins`), las URL firmadas de S3, la política del tema SNS,
  el WAF, el pipeline y la prueba de tiempos solo se han probado en local o con simulaciones
  ([runbook-deploy.md](docs/runbook-deploy.md)).

## Licencia

[MIT](LICENSE)
