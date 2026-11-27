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

## Cuestionario y resultados

Al validar el formulario se abre el cuestionario de 16 preguntas. Permite retroceder y cambiar respuestas, consultar resultados, copiar un informe y usar la impresión del navegador para guardar un PDF. Al terminar, la aplicación intenta guardar la evaluación mediante la API local de Google Sheets. Informa si el guardado se confirmó o permite reintentar. La configuración y las limitaciones se describen en [Google Sheets](docs/google-sheets.md).

Cada respuesta suma un punto al temperamento asociado en `src/questions.ts`. Los textos de los cuatro perfiles se definen en `src/profiles.ts`. La clave de asociación entre opciones y temperamentos requiere revisión antes de producción. Total: 16 puntos, porcentajes exactos con hasta dos decimales. Se muestra complemento solo cuando el segundo puntaje está a uno o dos puntos del dominante.

Desempate: mayor puntuación entre los empatados en las preguntas 1, 4, 9 y 13; luego mayor puntuación en el bloque de problemas/decisiones (1 y 9). Si persiste, se presenta una pregunta adicional limitada a los perfiles finalistas. No añade puntos ni altera los porcentajes. Todos los perfiles con el mismo segundo puntaje elegible se muestran como complementarios.

`startTest` en `src/config.ts` conserva el adaptador opcional para una integración externa; cuando es `null`, se usa el cuestionario incorporado. Las vistas personal y para Dirección utilizan los textos de los cuatro perfiles. Copiar e imprimir requieren una acción explícita del usuario.

## Flujo de contribución

- `main`: producción. Promover únicamente versiones verificadas y desplegadas mediante PR.
- `integracion`: integración y staging.
- Crear `feature/nombre-de-la-task` desde `integracion`; usar `bugfix/` o `hotfix/` según corresponda.
- No hacer push directo a `main` ni `integracion`.
- Usar Conventional Commits: `feat(acceso): agregar validacion de fecha`.
- Abrir PR hacia `integracion` con objetivo, identificador de tarea y evidencia.
- Obtener al menos una aprobación de un desarrollador o líder técnico antes del merge.
- Ejecutar lint, pruebas y build. Mantener el lockfile para instalaciones reproducibles.

El historial previo a la adopción de la guía se conserva. La rama inicial `main` es una base histórica, no evidencia de despliegue productivo.
