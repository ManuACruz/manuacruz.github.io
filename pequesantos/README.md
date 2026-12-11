# PequeSantos

Una app en español para que los niños recen el Rosario forma a forma y completen un álbum de stickers del Belén.

## Cómo se juega

- **Rosario.** Cada oración es una forma: círculo (Ave María), cruz (Padre Nuestro), rombo (Gloria) y corazón (Salve).
  - Abajo está el camino de formas en gris. La cámara sigue a la oración que toca, y esa forma late resaltada.
  - Arriba, la oración se va llenando de letras doradas. A la vez, la forma del centro se llena de líquido dorado.
  - Cuando la forma está llena, brilla. El niño la arrastra a su sitio en el camino (o la toca).
  - Antes de cada decena se presenta el misterio. Al terminar la decena, el tramo se ilumina.
  - Tras las cinco decenas, la línea se cierra en círculo y forma el rosario. Debajo aparecen los rezos finales: Padre Nuestro, tres Ave Marías, Gloria y Salve.
  - Los misterios se eligen según el día de la semana.
- **Álbum.** Rezar el Rosario completo da un sticker al día (13 en total). Los stickers se arrastran libremente sobre el Belén.
- **Ajustes** (⚙, en el inicio y durante el rezo): velocidad del texto, efectos tranquilos y empezar el Rosario de nuevo.
- **Modo debug** (en Ajustes, o con `?debug` en la dirección): desbloquear todos los stickers, vaciar el álbum, saltar decena y terminar el Rosario.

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
| `src/arrastre.js` | Arrastrar y tocar |
| `src/misterios.js` | Emblemas SVG de los 20 misterios |
| `src/belen.js`, `src/album.js` | Fondo, stickers y pantalla del álbum |
| `src/fx.js` | Tweens y partículas |
| `tools/check.mjs` | Comprobación de datos (`node tools/check.mjs`) |

## Ganchos de consola

- `?rapido` hace que el texto vaya 8 veces más rápido.
- `PS.rezar()` empieza o retoma el Rosario.
- `PS.completar()` termina la oración actual y la coloca en su sitio.
- `PS.saltarDecena()` y `PS.terminar()` saltan al final de la decena o del Rosario.
- `PS.pausa()` pausa el juego, y `PS.paso(seg)` avanza el tiempo con el juego en pausa.
- `PS.darSticker()` concede el sticker de hoy aunque ya se haya ganado.
- `PS.ir('album')` cambia de pantalla.
- `PS.S`, `PS.F`, `PS.camino` y `PS.album` dan acceso al estado.

En línea: https://manuacruz.github.io/pequesantos/ (sin enlace desde el portafolio).

Datos guardados: `localStorage` `pequesantos.progreso`, `pequesantos.album` y `pequesantos.ajustes`.
