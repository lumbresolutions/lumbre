# Editar el contenido

Todos los textos están en `index.html`. No hace falta saber programar: busque el texto actual, reemplácelo y deje intactas las etiquetas que lo rodean (`<p>`, `<h3>`, etc.).

El sitio trata al visitante de **usted**. Mantenga ese trato en los textos nuevos.

## Dónde está cada sección

| Sección                   | Buscar en `index.html`                           |
| ------------------------- | ------------------------------------------------ |
| Título y texto de portada | `id="inicio"`                                    |
| Tarjetas de soluciones    | `id="soluciones"`                                |
| Casos de uso              | `id="casos"`                                     |
| Cómo trabajamos           | `id="proceso"`                                   |
| Preguntas frecuentes      | `id="preguntas"`                                 |
| Formulario                | `id="contacto"`                                  |
| Pie de página             | `<footer>`                                       |
| Título de la pestaña      | `<title>`                                        |
| Texto que muestra Google  | `<meta name="description"` (puede no respetarlo) |

## Tarjetas de soluciones

Cada tarjeta es un bloque `<details class="card">`:

| Parte                        | Etiqueta                              |
| ---------------------------- | ------------------------------------- |
| Título                       | `<h3>`                                |
| Descripción del frente       | `<p>` dentro de `<summary>`           |
| Frase de entrada del detalle | `<p class="lead">`                    |
| Problema                     | `<section class="tarjeta problema">`  |
| Nuestra solución             | `<section class="tarjeta solucion">`  |
| ¿Qué podemos ofrecer?        | `<section class="tarjeta ofrece">`    |
| Resultado esperado           | `<section class="tarjeta resultado">` |

La ventana de detalle se arma sola con ese contenido; no hay que escribirlo dos veces.

**Si cambia el título de una tarjeta**, cámbielo también en la lista desplegable del formulario (`<select name="solucion"`).

**Si agrega o quita una tarjeta**, el `data-interes` de su botón "Consultar por esto" tiene que coincidir con el `value` de una opción de esa lista. Por ejemplo, `data-interes="ia"` selecciona `<option value="ia">`.

## Datos de contacto

Aparecen en varios lugares. Use "buscar y reemplazar" en `index.html` para no olvidar ninguno:

- **WhatsApp:** `5491125901712` está en tres enlaces (formulario, pie y botón flotante). Va solo con números, con código de país. En el pie figura además como texto visible.
- **Correo:** `lumbresolutions@gmail.com` está en contacto y en el pie.
- **Teléfono:** el pie dice `[pendiente]`. Reemplácelo por el número o borre esa línea.

## Formulario

Las consultas se envían a un script de Google Apps Script. La dirección está en el atributo `action` de `<form id="form"`. El código de ese script no está en este repositorio.

Estos son los nombres de campo que recibe el script. No los cambie sin actualizarlo también allí: `nombre`, `empresa`, `email`, `solucion`, `mensaje` y `_honey` (campo oculto para detectar envíos automáticos).

## Logo e ícono

Reemplace los archivos de `assets/img/` conservando los nombres:

- `logo.webp`: 108 px de alto, fondo transparente.
- `favicon.png`: 64 × 64 px.

## Antes de subir el cambio

Siga la lista de verificación de [CONTRIBUTING.md](../CONTRIBUTING.md).
