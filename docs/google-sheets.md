# Analítica en Google Sheets (entorno local)

Destino: `1w4cW84aAUWxrOSHfHk05KDZof9CDNLlJysspoehoSGQ`. Pestaña: `Evaluaciones`.

## Activación pendiente

1. Restringir el acceso general de la hoja antes de registrar información personal.
2. Habilitar Google Sheets API en un proyecto de Google Cloud y crear una cuenta de servicio sin roles generales de administración.
3. Compartir únicamente esta hoja como editor con el correo de la cuenta de servicio.
4. Guardar su archivo JSON localmente en `.secrets/google-service-account.json`, fuera de Git. No pegar claves en el chat ni en variables `VITE_`.
5. Copiar `.env.example` a `.env` y verificar la ruta de credenciales.
6. En una terminal ejecutar `npm run dev:api`; en otra, `npm run dev`.

El servidor escucha exclusivamente en 127.0.0.1:3001 y Vite reenvía `/api`. No se ha desplegado ni realizado una escritura real en Google. Requiere configurar las credenciales para completar la prueba con una evaluación sintética.

## Registro

Una fila por evaluación: UUID, fecha UTC del servidor, versión del test, seis campos del participante, respuestas 1–16 (opciones numeradas del 1 al 4), respuesta de desempate, cuatro puntajes, cuatro proporciones numéricas, perfil dominante y complementarios. Las proporciones pueden formatearse como porcentaje en Sheets. La clave de preguntas está en `src/questions.ts`; actualizar la versión del registro si se modifica el instrumento.

El servidor valida los datos y recalcula los resultados. Usa entradas RAW para evitar ejecutar fórmulas introducidas como texto. Crea una pestaña propia y verifica sus encabezados antes de escribir; no reemplaza pestañas existentes. No expone una ruta de lectura de respuestas.

El navegador confirma guardado solo tras respuesta positiva de Google. Si falla, conserva el resultado en memoria y permite reintentar con el mismo UUID. El servidor comprueba UUID existentes y serializa las escrituras en un único proceso local. Esta garantía no se extiende a múltiples instancias: antes de desplegar se deben resolver concurrencia distribuida, autenticación y control de abuso.

No se guardan credenciales ni respuestas en localStorage. Cerrar o recargar antes de confirmar el guardado puede perder la evaluación. Copiar e imprimir siguen disponibles.

## Analítica

Las columnas permiten construir tablas dinámicas por empresa, cargo, fecha y perfil; medias de puntajes y distribución por respuesta. Mantener los datos individuales restringidos y compartir por separado los agregados necesarios.

Referencias: [autenticación de servicio](https://developers.google.com/identity/protocols/oauth2/service-account), [escritura de filas](https://developers.google.com/workspace/sheets/api/reference/rest/v4/spreadsheets.values/append).
