# 38° Lab — Test de personalidad

Pantalla de acceso responsive con React, Vite y TypeScript. El formulario solicita nombre, apellido, correo corporativo, fecha de nacimiento, cargo y empresa. Incluye validación accesible y estados de foco, error y procesamiento.

## Requisitos y ejecución

Node.js 22.12 o posterior y npm.

```sh
npm ci
npm run dev
npm run lint
npm test
npm run build
npm run preview
```

Vite muestra la URL local al iniciar. Para otro puerto: `npm run dev -- --port 5175`.
El build genera `dist/`; su contenido se puede servir desde un hosting estático. No requiere un servidor Node en producción.

## Estructura

- `src/App.tsx`: pantalla y comportamiento del formulario.
- `src/validation.ts`: definición de campos, tipos y validaciones.
- `src/config.ts`: textos, logo y adaptador de inicio del test.
- `styles.css`: estilos responsive y accesibilidad visual.
- `assets/`: imágenes originales de la marca.
- `tests/`: pruebas de validación.
- `.github/workflows/ci.yml`: lint, pruebas y compilación para PR y ramas de trabajo.

## Integración pendiente

`startTest` es `null`: el código de preguntas y el almacenamiento todavía no están disponibles. No se persisten ni envían datos personales. Al enviar datos válidos, la interfaz informa esta limitación.

Para conectar el test, implementar en `src/config.ts` una función asíncrona que reciba `{ firstName, lastName, email, birthDate, jobTitle, company }`, conserve el perfil mediante el mecanismo autorizado del test y abra su primera pregunta. `birthDate` usa `YYYY-MM-DD`. Rechazar la promesa si falla el proceso.

## Flujo de contribución

- `main`: producción. Promover únicamente versiones verificadas y desplegadas mediante PR.
- `integracion`: integración y staging.
- Crear `feature/nombre-de-la-task` desde `integracion`; usar `bugfix/` o `hotfix/` según corresponda.
- No hacer push directo a `main` ni `integracion`.
- Usar Conventional Commits: `feat(acceso): agregar validacion de fecha`.
- Abrir PR hacia `integracion` con objetivo, identificador de tarea y evidencia.
- Obtener al menos una aprobación de un desarrollador o líder técnico antes del merge.
- Ejecutar lint, pruebas y build. Mantener el lockfile para instalaciones reproducibles.

El historial previo a la adopción de la guía se conserva. La rama inicial `main` es una base histórica, no evidencia de despliegue productivo. El test aún no está listo para producción.
