# Arquitectura

Página estática, sin framework, sin dependencias y sin compilación. Lo que está en el repositorio es lo que se publica.

## Archivos

- **`index.html`**: todo el contenido. La página se puede leer sin JavaScript.
- **`assets/css/styles.css`**: todos los estilos. El orden importa: hay reglas del final que pisan a otras anteriores (por ejemplo, las que empiezan con `#cat#cat`). Al cambiar un estilo, busque el selector en todo el archivo.
- **`assets/js/main.js`**: menú, sección activa, efectos de scroll, ventana de las tarjetas, paso al formulario y preguntas.
- **`assets/js/portada.js`**: animación de la portada. Es independiente: si se quita, el resto funciona igual.

Los dos scripts se cargan con `defer`, así que no frenan la lectura del HTML.

## Portada

La portada queda fija (`position: sticky`) y las demás secciones pasan por encima.

La nube de partículas se dibuja con WebGL. El movimiento de cada punto se calcula en la placa de video; JavaScript solo le pasa el tiempo en cada cuadro. Reglas que conviene mantener:

- Arranca después de pintar el texto.
- Se detiene cuando la portada queda tapada o hay una ventana abierta.
- Si el equipo no llega a unos 28 cuadros por segundo, reduce la cantidad de puntos a la mitad, hasta un octavo. Si ni así alcanza, queda como imagen fija.
- Sin WebGL, o con "reducir movimiento" activado en el sistema, se muestra una imagen fija.

## Scroll

Hay un solo manejador en `main.js`. Las medidas se toman al cargar y cuando cambia el tamaño, no en cada movimiento, y durante el scroll solo se escriben `transform` y `opacity`. Leer medidas o cambiar `width`, `top` o `filter` durante el scroll vuelve a trabar la página.

Por el mismo motivo se evita `backdrop-filter: blur()` en elementos fijos.

## Tarjetas

Cada tarjeta es un `<details>`. Con JavaScript, el clic copia su contenido a un único `<dialog>`. Sin JavaScript, la tarjeta se despliega en el lugar.

## Seguridad

`index.html` define una política de contenido (CSP) que solo permite scripts, estilos e imágenes de este mismo sitio, y envíos de formulario a Google Apps Script. En consecuencia:

- Un `<script>` escrito dentro del HTML no se ejecuta. El código va en `assets/js/`.
- Para sumar un servicio externo (analítica, fuentes, mapas, videos) hay que agregar su dominio a la CSP. Si no, el navegador lo bloquea y avisa en la consola.

El repositorio es público: no suba contraseñas, claves ni datos de clientes.

## Publicación

El sitio se sirve desde la raíz del repositorio con GitHub Pages. `.nojekyll` indica que los archivos se publican tal cual, sin procesarlos con Jekyll.

GitHub Pages guarda los archivos en caché unos 10 minutos, así que un cambio puede tardar en verse. Para comprobarlo antes, recargue con Ctrl + F5 (Cmd + Shift + R en Mac).

La dirección oficial, la que leen los buscadores, está en `index.html` en `<link rel="canonical">` y `og:url`. Hoy las dos apuntan a `https://bautistajoven.github.io/lumbre_pagina_principal/`. Si el sitio oficial pasa a ser este, o un dominio propio, hay que actualizar las dos.
