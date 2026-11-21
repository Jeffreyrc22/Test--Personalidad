# Acceso · 38 Grados

Implementación local en HTML, CSS y JavaScript sin dependencias. El repositorio remoto estaba vacío al clonarlo: no existía framework, rutas, preguntas, logotipo ni mecanismo de almacenamiento que conservar.

## Ejecución

Con Node.js 22 o posterior:

```sh
npm run dev
```

Abrir http://127.0.0.1:5173. No se requiere instalar dependencias.

```sh
npm test
npm run build
```

El build genera archivos estáticos en `dist/`.

## Integración pendiente

- Adjuntar la captura de referencia para verificar la fidelidad visual; solo se recibió el texto de requisitos.
- Proporcionar el código del test. Sustituir `startTest = null` en `src/config.js` por una función asíncrona que reciba `{ firstName, lastName, email, birthDate, jobTitle, company }`, conserve esos datos mediante el mecanismo del test y navegue a su primera pregunta. Debe rechazar la promesa si falla.
- No existe almacenamiento: la vista previa no persiste ni envía datos personales. Se propone utilizar el estado de sesión del test existente cuando esté disponible; cualquier persistencia adicional debe definirse antes de implementarla.

Título y descripción editables en `src/config.js`. Se incorporó el logotipo 38° Lab proporcionado por el usuario en `assets/logo-38grados.png`, conservando el archivo original y ajustando sus márgenes blancos mediante CSS. El formulario incluye validación accesible, enfoque al primer error, distribución de dos columnas en escritorio y una en móvil, y estado de carga para el futuro adaptador real.

Rama de desarrollo: `feature/acceso-38grados`. Subir el código a GitHub no despliega automáticamente el sitio.

## Ajuste visual y verificación

Se ajustó la implementación existente a una tarjeta de 520 px, radio de 24 px y padding horizontal de 46 px. El encabezado muestra únicamente el último logotipo proporcionado, centrado en un espacio de 72 × 78 px; sus márgenes blancos se ocultan con CSS sin reducir la resolución del archivo. `assets/logo-38grados.png` también se usa como fondo centrado con `cover` y una capa blanca para reducir la competencia visual. El banner alternativo se conserva como recurso, pero no se muestra. Si se dispone de una imagen corporativa distinta para fondo, debe reemplazarse esa referencia en `styles.css`.

Se eliminó el aviso permanente de vista previa. Al enviar datos válidos se informa que falta conectar el test, sin guardar ni enviar información.

Verificado en navegador a 1440 px y en móvil a 390 y 320 px: dos columnas en escritorio, una en móvil, sin desbordamiento horizontal, errores de campos vacíos y mensaje de integración pendiente. Consola sin errores ni advertencias durante la revisión. Las tres pruebas automatizadas y el build pasan. La comparación con las capturas de Xertica queda pendiente porque no están disponibles en los adjuntos recibidos.
