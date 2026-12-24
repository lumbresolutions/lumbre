# Lumbre · página web

Sitio de presentación de **Lumbre AI & Tech Solutions**: software a medida, automatizaciones, integraciones, datos e inteligencia artificial para empresas.

**Ver el sitio:** https://lumbresolutions.github.io/lumbre/

Es un sitio estático de una sola página, en HTML, CSS y JavaScript, sin dependencias ni paso de compilación. Se publica con GitHub Pages.

## Verla en su computadora

Con Python instalado, desde la carpeta del proyecto:

```bash
python3 -m http.server 8000
```

Después abra http://localhost:8000 en el navegador. Para una mirada rápida también sirve abrir `index.html` con doble clic (probado en Chromium), pero antes de publicar conviene verla con el servidor, que se parece más a cómo queda en internet.

## Qué hay en cada lugar

```
index.html               Contenido y estructura de la página
assets/
  css/styles.css         Estilos
  js/main.js             Menú, scroll, ventanas de las tarjetas, preguntas
  js/portada.js          Nube de partículas de la portada
  img/                   Logo e ícono de la pestaña
docs/
  editar-contenido.md    Cómo cambiar textos, tarjetas y datos de contacto
  arquitectura.md        Cómo funciona por dentro y por qué
CONTRIBUTING.md          Cómo proponer y publicar un cambio
```

## Guías

| Quiero…                                       | Leer                                                 |
| --------------------------------------------- | ---------------------------------------------------- |
| Cambiar un texto, una tarjeta o el teléfono   | [docs/editar-contenido.md](docs/editar-contenido.md) |
| Entender el código antes de tocarlo           | [docs/arquitectura.md](docs/arquitectura.md)         |
| Subir un cambio sin romper el sitio publicado | [CONTRIBUTING.md](CONTRIBUTING.md)                   |

## Contacto

lumbresolutions@gmail.com
