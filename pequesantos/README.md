# PequeSantos

Una app en español para que los niños recen el Rosario forma a forma y completen un álbum de stickers del Belén.

## Cómo se juega

- **Rosario.** Cada oración es una forma: círculo (Ave María), cruz (Padre Nuestro), rombo (Gloria), corazón (Salve), cruz griega (señal de la cruz), triángulo (Credo), llama (jaculatoria «Oh Jesús mío») y estrella (Letanías).
  - Comienzo, en el colgante del rosario y de abajo arriba: señal de la cruz, Credo, Padre Nuestro, tres Ave Marías (por la fe, la esperanza y la caridad) y Gloria.
  - Cada decena: Padre Nuestro, diez Ave Marías, Gloria y la jaculatoria de Fátima.
  - Abajo está el camino de formas en gris. La cámara sigue a la oración que toca, y esa forma late resaltada.
  - Arriba, la oración se va llenando de letras doradas. A la vez, la forma del centro se llena de líquido dorado.
  - La pantalla tiene tres franjas (texto, gota de oración y huecos) que cambian de tamaño según el momento: el texto manda mientras se reza, los huecos cuando toca colocar.
  - Mantener pulsada la gota mientras se reza acelera la oración.
  - Cuando la forma está llena, brilla. El niño la arrastra a su sitio en el camino (o la toca).
  - Arrastrando en horizontal sobre los huecos se ve todo el camino; vuelve solo a la oración actual. Una rayita separa cada decena.
  - Antes de cada decena se presenta el misterio. Al terminar la decena, el tramo se ilumina.
  - Tras las cinco decenas, la línea se cierra en círculo y forma el rosario, con el colgante debajo. Luego se reza la Salve, en el centro del círculo.
  - Después se ofrecen, opcionales, las Letanías de la Virgen y un Padre Nuestro, tres Ave Marías y un Gloria por el Papa (indulgencia plenaria).
  - El comienzo y el final usan la misma pantalla que las decenas: la cámara se acerca a sus formas y esconde el resto del rosario.
  - Los misterios se eligen según el día de la semana.
- **Progreso.** Mientras se reza una decena solo se ven sus 13 huecos. Encima hay cinco medallones, uno por misterio: el de la decena actual se va pintando, un trozo por cada Ave María.
- **Inicio.** Una vela por cada día rezado de la semana (sin rachas) y el sticker que se puede ganar hoy, en silueta.
- **Intención.** Al empezar un Rosario nuevo se puede escribir por qué o por quién se reza (opcional). Se ve durante el rezo y al final.
- **Mi registro.** Cuántos Rosarios llevas y un calendario: los días rezados salen en dorado, y al tocar un día se ven la hora, los misterios y la intención.
- **Mi rosario.** En el registro se elige el estilo de las cuentas (oro, nácar, madera de olivo, cristal azul, rosa); se desbloquean a los 3, 7, 15 y 30 Rosarios. Las intenciones ya usadas aparecen primero al empezar, y el registro cuenta los Rosarios rezados por cada una.
- **Álbum.** Rezar el Rosario completo da un sticker al día (13 en total). Los stickers se arrastran libremente sobre el Belén.
- **Ajustes** (⚙, en el inicio y durante el rezo): velocidad del texto, efectos tranquilos y empezar el Rosario de nuevo.
- **Modo debug** (en Ajustes, o con `?debug` en la dirección): desbloquear todos los stickers, vaciar el álbum, añadir rezos de prueba al registro, saltar decena y terminar el Rosario.

El progreso a mitad del Rosario se guarda y se retoma el mismo día.

## Ejecutar

Haz doble clic en `serve.cmd` y abre `http://localhost:8085`. También sirve en un móvil o tablet conectado a la misma Wi-Fi.

## Archivos

| Archivo | Qué hay |
|---|---|
| `index.html`, `style.css` | Pantallas y estilos |
| `src/main.js` | Flujo del rezo, pantallas, guardado y `window.PS` |
| `src/rosario.js` | Reglas puras: secuencia, misterios del día y tiempos de lectura |
| `src/textos.js` | Oraciones, misterios y textos de la interfaz |
| `src/camino.js` | Camino de formas, cámara y paso de línea a círculo |
| `src/liquido.js` | Shader WebGL del líquido dorado |
| `src/formas.js` | Las cuatro formas, en versión canvas |
| `src/subtitulo.js` | Letras doradas de la oración |
| `src/misterios.js` | Emblemas SVG de los 20 misterios |
| `src/registro.js` | Registro: calendario de velas, intenciones y estilos de cuentas |
| `src/cuentas.js` | Estilos de las cuentas y cuándo se desbloquean |
| `src/belen.js`, `src/album.js` | Fondo, stickers y pantalla del álbum |
| `src/fx.js` | Tweens y partículas |
| `tools/check.mjs` | Comprobación de datos (`node tools/check.mjs`) |

## Ganchos de consola

- `?rapido` hace que el texto vaya 8 veces más rápido.
- `PS.rezar(intencion)` empieza (sin pasar por la pantalla de intención) o retoma el Rosario.
- `PS.completar()` termina la oración actual y la coloca en su sitio.
- `PS.saltarDecena()` completa el tramo actual (el comienzo, la decena o el final) y `PS.terminar()` salta al final del Rosario.
- `PS.pausa()` pausa el juego, y `PS.paso(seg)` avanza el tiempo con el juego en pausa.
- `PS.darSticker()` concede el sticker de hoy aunque ya se haya ganado.
- `PS.ir('album')` cambia de pantalla.
- `PS.S`, `PS.F`, `PS.camino`, `PS.album` y `PS.registro` dan acceso al estado.

En línea: https://manuacruz.github.io/pequesantos/ (sin enlace desde el portafolio).

Datos guardados: `localStorage` `pequesantos.progreso`, `pequesantos.album` y `pequesantos.ajustes`.
