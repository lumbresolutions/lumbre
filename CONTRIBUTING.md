# Cómo proponer y publicar un cambio

Lo que llega a la rama `main` se publica en el sitio. Por eso los cambios se preparan en otra rama y se revisan antes.

## Pasos

1. Cree una rama con un nombre que diga qué cambia: `textos-tarjetas`, `arreglo-menu-celular`.
2. Haga el cambio y véalo en su computadora (ver [README](README.md#verla-en-su-computadora)).
3. Repase la lista de verificación.
4. Abra un pull request hacia `main` y cuente qué cambió y por qué. Si es visual, agregue una captura de antes y otra de después.
5. Cuando esté aprobado, únalo a `main`. El sitio se actualiza en unos minutos.

Evite subir archivos sueltos con "Add files via upload" sobre `main`: se publican sin revisión y el historial no dice qué cambió. Si sube un `index.html` anterior a esta estructura, se pierden los cambios hechos desde entonces.

## Lista de verificación

- [ ] Se ve bien en celular (390 px de ancho) y en computadora.
- [ ] El menú, las seis tarjetas y las preguntas abren y cierran.
- [ ] "Consultar por esto" lleva al formulario con la solución elegida.
- [ ] Se puede recorrer con la tecla Tab y siempre se ve dónde está el foco.
- [ ] La consola del navegador (F12) no muestra errores.
- [ ] No hay textos provisorios, como `[pendiente]`.

## Mensajes de commit

En español, en infinitivo y diciendo qué cambia:

- Sí: `Actualizar los textos de la tarjeta de automatización`
- No: `cambios`, `Add files via upload`

## Estilo del código

- Sangría de 2 espacios y líneas de hasta 120 caracteres (`.editorconfig` lo configura en la mayoría de los editores).
- Nombres y comentarios en español, como el resto del código.
- Sin dependencias nuevas, salvo que resuelvan algo que no se pueda hacer de forma simple.
