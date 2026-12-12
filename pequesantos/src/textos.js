// Textos en español (España): oraciones, misterios e interfaz.

// Letanías de la Virgen (lauretanas), con las invocaciones añadidas en 2018 y 2020.
const ADVOCACIONES = [
  'Santa María', 'Santa Madre de Dios', 'Santa Virgen de las vírgenes',
  'Madre de Cristo', 'Madre de la Iglesia', 'Madre de la misericordia', 'Madre de la divina gracia',
  'Madre de la esperanza', 'Madre purísima', 'Madre castísima', 'Madre siempre virgen', 'Madre inmaculada',
  'Madre amable', 'Madre admirable', 'Madre del buen consejo', 'Madre del Creador', 'Madre del Salvador',
  'Virgen prudentísima', 'Virgen digna de veneración', 'Virgen digna de alabanza', 'Virgen poderosa',
  'Virgen clemente', 'Virgen fiel',
  'Espejo de justicia', 'Trono de la sabiduría', 'Causa de nuestra alegría', 'Vaso espiritual',
  'Vaso digno de honor', 'Vaso de insigne devoción', 'Rosa mística', 'Torre de David', 'Torre de marfil',
  'Casa de oro', 'Arca de la alianza', 'Puerta del cielo', 'Estrella de la mañana', 'Salud de los enfermos',
  'Refugio de los pecadores', 'Consuelo de los migrantes', 'Consuelo de los afligidos', 'Auxilio de los cristianos',
  'Reina de los ángeles', 'Reina de los patriarcas', 'Reina de los profetas', 'Reina de los apóstoles',
  'Reina de los mártires', 'Reina de los confesores', 'Reina de las vírgenes', 'Reina de todos los santos',
  'Reina concebida sin pecado original', 'Reina asunta a los cielos', 'Reina del santísimo Rosario',
  'Reina de la familia', 'Reina de la paz',
];

export const ORACIONES = {
  senal: {
    nombre: 'La señal de la cruz',
    texto:
      'Por la señal de la santa cruz, de nuestros enemigos líbranos, Señor, Dios nuestro. ' +
      'En el nombre del Padre, y del Hijo, y del Espíritu Santo. Amén.',
  },
  credo: {
    nombre: 'Credo',
    texto:
      'Creo en Dios, Padre todopoderoso, Creador del cielo y de la tierra. ' +
      'Creo en Jesucristo, su único Hijo, nuestro Señor, que fue concebido por obra y gracia del Espíritu Santo, ' +
      'nació de santa María Virgen, padeció bajo el poder de Poncio Pilato, fue crucificado, muerto y sepultado, ' +
      'descendió a los infiernos, al tercer día resucitó de entre los muertos, subió a los cielos ' +
      'y está sentado a la derecha de Dios, Padre todopoderoso. Desde allí ha de venir a juzgar a vivos y muertos. ' +
      'Creo en el Espíritu Santo, la santa Iglesia católica, la comunión de los santos, el perdón de los pecados, ' +
      'la resurrección de la carne y la vida eterna. Amén.',
  },
  jaculatoria: {
    nombre: 'Oh Jesús mío',
    texto:
      'Oh Jesús mío, perdona nuestros pecados, líbranos del fuego del infierno, ' +
      'lleva al cielo a todas las almas, especialmente a las más necesitadas de tu misericordia.',
  },
  letanias: {
    nombre: 'Letanías de la Virgen',
    texto:
      'Señor, ten piedad. Cristo, ten piedad. Señor, ten piedad. Cristo, óyenos. Cristo, escúchanos. ' +
      'Dios, Padre celestial, ten piedad de nosotros. Dios Hijo, Redentor del mundo, ten piedad de nosotros. ' +
      'Dios Espíritu Santo, ten piedad de nosotros. Santísima Trinidad, un solo Dios, ten piedad de nosotros. ' +
      ADVOCACIONES.map((a) => `${a}, ruega por nosotros.`).join(' ') + ' ' +
      'Cordero de Dios, que quitas el pecado del mundo, perdónanos, Señor. ' +
      'Cordero de Dios, que quitas el pecado del mundo, escúchanos, Señor. ' +
      'Cordero de Dios, que quitas el pecado del mundo, ten misericordia de nosotros. ' +
      'Ruega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. ' +
      'Te pedimos, Señor, que nosotros, tus siervos, gocemos siempre de salud de alma y cuerpo; ' +
      'y por la gloriosa intercesión de la bienaventurada siempre Virgen María, ' +
      'seamos librados de las tristezas presentes y disfrutemos de las alegrías eternas. Por Cristo nuestro Señor. Amén.',
  },
  pn: {
    nombre: 'Padre Nuestro',
    texto:
      'Padre nuestro, que estás en el cielo, santificado sea tu Nombre; venga a nosotros tu reino; ' +
      'hágase tu voluntad en la tierra como en el cielo. Danos hoy nuestro pan de cada día; ' +
      'perdona nuestras ofensas, como también nosotros perdonamos a los que nos ofenden; ' +
      'no nos dejes caer en la tentación, y líbranos del mal. Amén.',
  },
  am: {
    nombre: 'Ave María',
    texto:
      'Dios te salve, María, llena eres de gracia, el Señor es contigo. ' +
      'Bendita tú eres entre todas las mujeres, y bendito es el fruto de tu vientre, Jesús. ' +
      'Santa María, Madre de Dios, ruega por nosotros, pecadores, ahora y en la hora de nuestra muerte. Amén.',
  },
  gloria: {
    nombre: 'Gloria',
    texto:
      'Gloria al Padre, y al Hijo, y al Espíritu Santo. ' +
      'Como era en el principio, ahora y siempre, por los siglos de los siglos. Amén.',
  },
  salve: {
    nombre: 'Salve',
    texto:
      'Dios te salve, Reina y Madre de misericordia, vida, dulzura y esperanza nuestra; Dios te salve. ' +
      'A ti llamamos los desterrados hijos de Eva; a ti suspiramos, gimiendo y llorando, en este valle de lágrimas. ' +
      'Ea, pues, Señora, abogada nuestra, vuelve a nosotros esos tus ojos misericordiosos; ' +
      'y después de este destierro muéstranos a Jesús, fruto bendito de tu vientre. ' +
      '¡Oh clementísima, oh piadosa, oh dulce siempre Virgen María! ' +
      'Ruega por nosotros, santa Madre de Dios, para que seamos dignos de alcanzar las promesas de nuestro Señor Jesucristo. Amén.',
  },
};

// Misterios: título, una frase para niños, cita bíblica y fruto.
export const MISTERIOS = {
  gozosos: {
    nombre: 'Misterios Gozosos',
    lista: [
      { titulo: 'La Anunciación', frase: 'El ángel Gabriel visita a María y ella dice «sí» a Dios.', cita: 'Lc 1, 26-38', fruto: 'La humildad' },
      { titulo: 'La Visitación', frase: 'María va corriendo a ayudar a su prima Isabel.', cita: 'Lc 1, 39-56', fruto: 'El amor al prójimo' },
      { titulo: 'El Nacimiento de Jesús', frase: 'Jesús nace en un portal de Belén.', cita: 'Lc 2, 1-20', fruto: 'La pobreza de espíritu' },
      { titulo: 'La Presentación en el Templo', frase: 'María y José llevan al niño Jesús al Templo.', cita: 'Lc 2, 22-38', fruto: 'La obediencia' },
      { titulo: 'El Niño perdido y hallado en el Templo', frase: 'Jesús se queda en el Templo hablando de su Padre.', cita: 'Lc 2, 41-52', fruto: 'Buscar siempre a Jesús' },
    ],
  },
  luminosos: {
    nombre: 'Misterios Luminosos',
    lista: [
      { titulo: 'El Bautismo de Jesús', frase: 'Juan bautiza a Jesús en el río Jordán.', cita: 'Mt 3, 13-17', fruto: 'Vivir como hijos de Dios' },
      { titulo: 'Las Bodas de Caná', frase: 'Jesús convierte el agua en vino porque María se lo pide.', cita: 'Jn 2, 1-12', fruto: 'Confiar en María' },
      { titulo: 'El Anuncio del Reino de Dios', frase: 'Jesús enseña a todos que Dios nos ama y nos perdona.', cita: 'Mc 1, 14-15', fruto: 'Cambiar el corazón' },
      { titulo: 'La Transfiguración', frase: 'En el monte, Jesús brilla con una luz preciosa.', cita: 'Mt 17, 1-8', fruto: 'Escuchar a Jesús' },
      { titulo: 'La Institución de la Eucaristía', frase: 'En la Última Cena, Jesús se queda con nosotros en el pan.', cita: 'Lc 22, 14-20', fruto: 'Amar la Misa' },
    ],
  },
  dolorosos: {
    nombre: 'Misterios Dolorosos',
    lista: [
      { titulo: 'La Oración en el Huerto', frase: 'Jesús reza a su Padre en el huerto de los Olivos.', cita: 'Mt 26, 36-46', fruto: 'Rezar cuando estamos tristes' },
      { titulo: 'La Flagelación', frase: 'Jesús sufre con paciencia por amor a nosotros.', cita: 'Jn 19, 1', fruto: 'La paciencia' },
      { titulo: 'La Coronación de Espinas', frase: 'Le ponen a Jesús una corona de espinas y él no se enfada.', cita: 'Mt 27, 27-31', fruto: 'La mansedumbre' },
      { titulo: 'Jesús con la Cruz a cuestas', frase: 'Jesús lleva la cruz y Simón le ayuda.', cita: 'Lc 23, 26-32', fruto: 'Ayudar a los demás' },
      { titulo: 'La Crucifixión y Muerte de Jesús', frase: 'Jesús da su vida en la cruz para salvarnos.', cita: 'Lc 23, 33-46', fruto: 'El amor a Jesús' },
    ],
  },
  gloriosos: {
    nombre: 'Misterios Gloriosos',
    lista: [
      { titulo: 'La Resurrección', frase: '¡Jesús ha resucitado! El sepulcro está vacío.', cita: 'Mt 28, 1-8', fruto: 'La fe' },
      { titulo: 'La Ascensión', frase: 'Jesús sube al cielo y nos promete que estará siempre con nosotros.', cita: 'Hch 1, 6-11', fruto: 'La esperanza' },
      { titulo: 'La Venida del Espíritu Santo', frase: 'El Espíritu Santo llega como lenguas de fuego.', cita: 'Hch 2, 1-4', fruto: 'Los dones del Espíritu' },
      { titulo: 'La Asunción de María', frase: 'María sube al cielo en cuerpo y alma.', cita: 'Ap 12, 1', fruto: 'Ir al cielo con Jesús' },
      { titulo: 'La Coronación de María', frase: 'María es coronada Reina del cielo y de la tierra.', cita: 'Ap 12, 1', fruto: 'Querer mucho a María' },
    ],
  },
};

export const ORDINALES = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto'];

// Rezos finales (costumbre española): etiqueta que se muestra encima de cada oración.

export const UI = {
  rezar: 'Rezar el Rosario',
  continuar: 'Continuar el Rosario',
  album: 'Mi álbum',
  hoy: (set) => `Hoy rezamos los ${set}`,
  empezarDecena: 'Rezar',
  siguienteMisterio: 'Siguiente misterio',
  rezosFinales: 'Rezos finales',
  comienzo: 'Comienzo del Rosario',
  porElPapa: 'Por el Santo Padre',
  rosarioFormadoFrase: 'Para terminar, rezamos la Salve a la Virgen.',
  rezarSalve: 'Rezar la Salve',
  letaniasPregunta: '¿Rezamos las Letanías?',
  letaniasFrase: 'Son una lista de nombres bonitos de la Virgen. A cada uno le decimos: «ruega por nosotros».',
  letaniasSi: 'Sí, rezarlas',
  letaniasNo: 'No, seguir',
  papaPregunta: '¿Rezamos por el Papa?',
  papaFrase: 'Un Padre Nuestro, tres Ave Marías y un Gloria por las intenciones del Santo Padre, para ganar la indulgencia plenaria.',
  papaSi: 'Sí, por el Papa',
  terminar: 'Terminar',
  decenaHecha: '¡Decena completada!',
  rosarioFormado: '¡Ya tienes tu rosario!',
  finTitulo: '¡Has rezado el Rosario!',
  stickerNuevo: '¡Has conseguido un sticker para tu álbum!',
  stickerYa: 'Hoy ya ganaste tu sticker. ¡Gracias por rezar otra vez!',
  albumCompleto: '¡Tienes el Belén completo! Gracias por rezar cada día.',
  irAlbum: 'Ir al álbum',
  inicio: 'Inicio',
  arrastra: 'Arrastra la forma a su sitio',
  albumTitulo: 'El Belén',
  albumAyuda: 'Reza el Rosario cada día para conseguir más stickers. Arrástralos al Belén.',
  ajustes: 'Ajustes',
  velocidad: 'Velocidad del texto',
  velocidades: ['Despacio', 'Normal', 'Rápido'],
  efectos: 'Efectos',
  efectosOpc: ['Normales', 'Tranquilos'],
  reiniciar: 'Empezar el Rosario de nuevo',
  cerrar: 'Cerrar',
  registro: 'Mi registro',
  premioHoy: 'Hoy puedes conseguir…',
  premioYa: (n) => `Hoy has ganado: ${n}`,
  velas: (n) => (n === 1 ? '1 vela encendida' : `${n} velas encendidas`),
  heRezadoPor: 'He rezado por',
  nRosarios: (n) => (n === 1 ? '1 Rosario' : `${n} Rosarios`),
  miRosario: 'Mi rosario',
  miRosarioAyuda: 'Elige las cuentas de tu rosario. Rezando se consiguen más.',
  aLosN: (n) => `a los ${n} Rosarios`,
  registroTitulo: 'Mis rosarios',
  rosariosTotal: (n) => (n === 1 ? 'Has rezado 1 Rosario' : `Has rezado ${n} Rosarios`),
  diasMes: (n) => (n === 1 ? '1 día este mes' : `${n} días este mes`),
  sinRezos: 'Este día no hay rosarios.',
  intencionTitulo: '¿Por qué quieres rezar este Rosario?',
  intencionAyuda: 'Puedes ofrecerlo por alguien o por algo que te importe. No hace falta escribir nada.',
  intencionHueco: 'Por mi abuela, por la paz, para dar gracias…',
  intencionIdeas: ['Por mi familia', 'Por los enfermos', 'Por la paz', 'Para dar gracias', 'Por mis amigos'],
  empezarRezo: 'Empezar a rezar',
  sinIntencion: 'Saltar',
  rezasPor: 'Rezas por',
  hasRezadoPor: (t) => `Has rezado por: «${t}»`,
  meses: ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'],
  diasSemana: ['L', 'M', 'X', 'J', 'V', 'S', 'D'],
  servidor: 'PequeSantos necesita un servidor local.<br>Haz doble clic en <b>serve.cmd</b> y abre<br><b>http://localhost:8085</b>',
};
