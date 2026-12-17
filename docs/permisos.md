# Permisos (OAuth)

Apps Script detecta automáticamente los permisos a partir de los servicios que usa el código. Esta tabla resume qué se pide y para qué. La justificación completa, presentada para la verificación de Google, está en [politicas/justificacion-permisos.pdf](politicas/justificacion-permisos.pdf).

| Servicio | Para qué se usa | Modelo |
|---|---|---|
| Google Drive (`DriveApp`) | Crear la carpeta "Portal Gestión", mover formularios y hojas, compartir la hoja de Resultados | Ambos |
| Google Forms (`FormApp`) | Crear los formularios y actualizar sus listas desplegables | Ambos |
| Google Sheets (`SpreadsheetApp`) | Hoja de Resultados, fórmulas, protecciones y cierre mensual | Ambos |
| Envío de correo (`MailApp`) | Avisar al usuario sobre el cierre de mes y los informes | Ambos |
| Correo del usuario (`Session.getActiveUser`) | Saber a quién enviar esos avisos | Ambos |
| Triggers (`ScriptApp`) | Instalación diferida y trigger `onFormSubmit` | Ambos |
| Google Calendar (`CalendarApp`) | Agendar las fechas de prestación de un servicio | Prestador de servicios |

`appsscript.json` **no fija `oauthScopes`** a propósito. Si se fijan a mano y falta alguno, la app falla en tiempo de ejecución. Antes de hacerlo, conviene probarlo en un proyecto de prueba.
