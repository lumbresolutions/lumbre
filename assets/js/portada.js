/*
 * Portada: nube de partículas (canvas #red).
 *
 * El movimiento de cada punto se calcula en la placa de video (WebGL), así el
 * hilo principal queda libre para el scroll y los clics. La nube se detiene
 * cuando la portada no se ve y baja sola la cantidad de puntos si el equipo no
 * llega a una velocidad fluida. Sin WebGL, o si la persona pidió menos
 * movimiento, se dibuja una imagen fija.
 */
function iniciarPortada() {
  const canvas = document.getElementById("red");
  const portada = document.getElementById("inicio");
  if (!canvas || !portada) return;

  const PUNTOS = innerWidth < 700 ? 5500 : 13000;
  const PUNTOS_MINIMOS = PUNTOS / 8;
  const VELOCIDAD = 0.3;
  const DPR_MAXIMO = 2;
  const COLORES = [
    [0, 95, 196],
    [0, 113, 227],
    [10, 123, 232],
    [47, 140, 255],
  ];

  // Cada punto: posición x, y, z sobre una esfera irregular, fase y tono (0 a 3).
  const datos = new Float32Array(PUNTOS * 5);
  for (let i = 0; i < PUNTOS; i++) {
    const altura = Math.random() * 2 - 1;
    const angulo = Math.random() * Math.PI * 2;
    const ancho = Math.sqrt(1 - altura * altura);
    const radio = i % 3 ? 0.85 + 0.2 * Math.random() : Math.cbrt(Math.random());
    datos.set(
      [
        radio * ancho * Math.cos(angulo),
        radio * altura,
        radio * ancho * Math.sin(angulo),
        Math.random() * Math.PI * 2,
        i % 4,
      ],
      i * 5,
    );
  }

  const VERTICES = `
    attribute vec4 punto;
    attribute float tono;
    uniform float t, lado;
    uniform vec3 colores[4];
    varying vec3 color;
    void main() {
      float a = punto.x, b = punto.y, d = punto.z;
      float onda = 1.0 + 0.22 * sin(a * 3.0 + t * 2.3) * sin(b * 3.0 - t * 1.7)
                 + 0.16 * sin(d * 4.0 + t * 2.9) + 0.05 * sin(t * 4.0 + punto.w);
      float giro = t * 0.35 + sin(b * 2.4 + t * 1.3) * 0.9;
      float c = cos(giro), s = sin(giro);
      float x = (a * c - d * s) * onda;
      float z = (a * s + d * c) * onda;
      float y = b * onda + 0.1 * sin(t * 2.0 + a * 5.0);
      float cerca = 3.0 / (3.0 + z);
      gl_Position = vec4(0.66 * x * cerca, -0.66 * y * cerca, 0.0, 1.0);
      gl_PointSize = 3.0 * (1.0 + tono * 0.35) * cerca * cerca * lado / 430.0;
      color = tono < 0.5 ? colores[0] : tono < 1.5 ? colores[1] : tono < 2.5 ? colores[2] : colores[3];
    }`;

  // Un núcleo nítido en el tercio central y un halo tenue alrededor.
  const FRAGMENTOS = `
    precision mediump float;
    varying vec3 color;
    void main() {
      vec2 p = abs(gl_PointCoord - 0.5) * 3.0;
      float nucleo = 1.0 - smoothstep(0.42, 0.58, max(p.x, p.y));
      float halo = 0.16 * max(0.0, 1.0 - length(p) / 1.5);
      float alfa = max(nucleo, halo);
      gl_FragColor = vec4(color * alfa, alfa);
    }`;

  let gl = null;
  let uTiempo, uLado;

  function prepararGL() {
    gl = canvas.getContext("webgl", { antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return false;
    const programa = gl.createProgram();
    for (const [tipo, codigo] of [
      [gl.VERTEX_SHADER, VERTICES],
      [gl.FRAGMENT_SHADER, FRAGMENTOS],
    ]) {
      const shader = gl.createShader(tipo);
      gl.shaderSource(shader, codigo);
      gl.compileShader(shader);
      gl.attachShader(programa, shader);
    }
    gl.linkProgram(programa);
    if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return false;
    gl.useProgram(programa);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, datos, gl.STATIC_DRAW);
    const punto = gl.getAttribLocation(programa, "punto");
    const tono = gl.getAttribLocation(programa, "tono");
    gl.enableVertexAttribArray(punto);
    gl.vertexAttribPointer(punto, 4, gl.FLOAT, false, 20, 0);
    gl.enableVertexAttribArray(tono);
    gl.vertexAttribPointer(tono, 1, gl.FLOAT, false, 20, 16);

    uTiempo = gl.getUniformLocation(programa, "t");
    uLado = gl.getUniformLocation(programa, "lado");
    gl.uniform3fv(
      gl.getUniformLocation(programa, "colores"),
      COLORES.flat().map((v) => v / 255),
    );
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // las luces se suman donde se superponen
    return true;
  }

  let puntos = PUNTOS;
  let lado = 0;
  let t = 0;

  function dibujar() {
    gl.viewport(0, 0, lado, lado);
    gl.uniform1f(uTiempo, t);
    gl.uniform1f(uLado, lado);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, puntos);
  }

  // Imagen fija para navegadores sin WebGL.
  function dibujarFija() {
    const x = canvas.getContext("2d");
    if (!x) return;
    x.globalCompositeOperation = "lighter";
    for (let i = 0; i < PUNTOS; i++) {
      const [a, b, d, , tono] = datos.subarray(i * 5, i * 5 + 5);
      const cerca = 3 / (3 + d);
      const tam = ((1 + tono * 0.35) * cerca * cerca * lado) / 430;
      x.fillStyle = `rgb(${COLORES[tono]})`;
      x.fillRect(lado * (0.5 + 0.33 * a * cerca), lado * (0.5 + 0.33 * b * cerca), tam, tam);
    }
  }

  function medir() {
    const nuevo = Math.round(canvas.clientWidth * Math.min(devicePixelRatio || 1, DPR_MAXIMO));
    if (!nuevo || nuevo === lado) return; // en el celular, la barra del navegador dispara "resize" sin cambiar el ancho
    lado = canvas.width = canvas.height = nuevo;
    if (gl) dibujar();
    else dibujarFija();
  }

  const conGL = prepararGL();
  if (!conGL) gl = null;
  medir();
  addEventListener("resize", medir);
  if (!conGL) return;

  // ----- Animación -----
  const menosMovimiento = matchMedia("(prefers-reduced-motion: reduce)");
  const modal = document.getElementById("modal");
  let cuadro = 0; // id de requestAnimationFrame; 0 = detenida
  let anterior = 0;
  let suma = 0;
  let cuenta = 0;
  let rendida = false; // el equipo no llega ni con el mínimo: queda fija

  function ajustarCalidad(ms) {
    if (ms > 250) return; // cambio de pestaña o pausa, no es lentitud
    suma += ms;
    if (++cuenta < 40) return;
    const promedio = suma / cuenta;
    suma = cuenta = 0;
    if (promedio > 60 && puntos <= PUNTOS_MINIMOS) rendida = true;
    else if (promedio > 36) puntos = Math.max(PUNTOS_MINIMOS, puntos >> 1);
  }

  function paso(ahora) {
    const ms = anterior ? ahora - anterior : 0;
    anterior = ahora;
    if (!modal?.open) {
      t += Math.min(ms / 1000, 0.05) * VELOCIDAD;
      ajustarCalidad(ms);
      dibujar();
    }
    cuadro = rendida ? 0 : requestAnimationFrame(paso);
  }

  function control() {
    // La portada queda fija detrás de las secciones: se ve hasta scrollear su alto.
    const seVe = scrollY < portada.offsetHeight;
    const corre = seVe && !menosMovimiento.matches && !rendida && !gl.isContextLost();
    if (corre && !cuadro) {
      anterior = 0;
      cuadro = requestAnimationFrame(paso);
    } else if (!corre && cuadro) {
      cancelAnimationFrame(cuadro);
      cuadro = 0;
    }
  }

  addEventListener("scroll", control, { passive: true });
  menosMovimiento.addEventListener("change", control);
  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    control();
  });
  canvas.addEventListener("webglcontextrestored", () => {
    prepararGL();
    dibujar();
    control();
  });
  control();
}

// Primero se pinta el texto; recién después se prepara la nube.
requestAnimationFrame(() => setTimeout(iniciarPortada));
