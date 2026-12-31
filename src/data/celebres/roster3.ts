// Tercer grupo de célebres: el mundo entero (África, Asia, Medio Oriente, Mesoamérica), las áreas nuevas (Medicina,
// Deporte, Economía y Fe) y los inventos. Los inventos y descubrimientos sin autor (el fuego, la rueda, la escritura,
// la agricultura) son célebres ANÓNIMOS: alguien de su época, con un nombre que no lo delata («La que guardó la
// llama»). Nadie sabe quién fue; lo que importa es lo que cambió. Los que sí tienen autor (el celular, la imprenta)
// son célebres normales.
import { atk, buff, heal, st, SK, type CelebSpec } from './roster';

const dark = (light: string) => ({ sky: '#140c1e', fog: '#24142e', light });

export const CELEBS3: CelebSpec[] = [
  // ===================== INVENTOS SIN AUTOR =====================
  {
    id: 'primer_fuego', name: 'La que guardó la llama', title: 'Nadie sabe su nombre', years: 'hace ~1 000 000 años', area: 'tecnologia', role: 'apoyo', rarity: 'mito',
    model: { skin: SK.moreno, body: '#8a6a4a', legs: '#6a4a32', accent: '#5a3a20', hair: { style: 'messy', color: '#2a1a12' }, top: 'tunic', boots: SK.moreno, build: 'broad', brow: 'thick', mouth: 'serious', lashes: true, gear: { main: { shape: 'torch', color: '#ff8a2a' } } },
    bio: 'Nadie sabe su nombre. Humanos anteriores a nosotros aprendieron a guardar el fuego y, mucho después, a encenderlo. En la cueva de Wonderwerk (Sudáfrica) hay cenizas de fogatas de hace un millón de años. El fuego dio calor en la noche, espantó a las fieras y coció la comida, que así alimenta más. Alrededor de la fogata se contaron las primeras historias.',
    quote: 'Una brasa bien cuidada dura toda la noche.', corrupt: 'Que se apague. Que vuelva el frío y la oscuridad.', freed: 'Cuida la llama y no la dejes sola. Es la primera tecnología.',
    aura: { hp: 8, energy: 2 },
    abilities: [
      heal({ id: 'fogata', name: 'Fogata', description: 'Calor en la noche: te cura y te reanima.', power: 13, color: '#ffb347' }),
      atk('tecnologia', { id: 'antorcha', name: 'Antorcha', description: 'Espanta a las fieras: quema.', shape: 'single', range: 1, power: 7, fx: 'slash', color: '#ff8a2a', status: st('quemado', 0.6) }),
      atk('tecnologia', { id: 'chispa_pedernal', name: 'Chispa de pedernal', description: 'Piedra contra piedra: chispas alrededor.', shape: 'around', area: 1.4, power: 5, cooldown: 3, fx: 'aura', color: '#ffd23d', status: st('quemado', 0.35) }),
    ],
    special: { name: 'La primera fogata', shout: '¡Que arda, que alumbre!', color: '#ff8a2a', every: 11, steps: [
      { kind: 'zones', pattern: 'anillos', power: 7, color: '#ff8a2a', status: [{ id: 'quemado', turns: 2, chance: 0.5 }] }, { kind: 'heal', at: 1.4, amount: 0.05 } ] },
    phases: [
      { atHp: 0.66, name: 'La noche de las fieras', text: 'Alrededor de la llama brillan ojos en la oscuridad.', arena: dark('#ff8a2a'),
        model: { aura: '#ff8a2a', eyes: '#ffb347', accessories: ['fur_hood'], accessoryColor: '#6a4a32' },
        hazard: { name: 'Brasas', every: 4, count: 3, power: 6, color: '#ff6a2a', status: [{ id: 'quemado', turns: 2, chance: 0.5 }] } },
      { atHp: 0.33, name: 'Incendio', text: 'La llama se escapa de la mano: todo el suelo arde.', arena: dark('#ff4a2a'), haste: 1.15,
        model: { aura: '#ff4a2a', eyes: '#ffd23d', body: '#c8582a', pattern: { kind: 'flame', colors: ['#8a3a1a', '#ffb347'] } },
        special: { name: 'Fuego sin dueño', shout: '¡Ya nadie lo controla!', color: '#ff4a2a', every: 10, steps: [
          { kind: 'ring', count: 14, power: 6, waves: 2, gap: 0.7, color: '#ff6a2a' }, { kind: 'zones', at: 1.2, pattern: 'espiral', power: 8, color: '#ff4a2a' } ] } },
    ],
  },
  {
    id: 'alfarero_rueda', name: 'Quien hizo girar el barro', title: 'Un alfarero de Mesopotamia', years: 'c. 3500 a. C.', area: 'tecnologia', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.trigo, body: '#c8b08a', legs: '#a8906a', accent: '#8a6a4a', hair: { style: 'bald', color: '#1a120c' }, top: 'tunic', accessories: ['full_beard'], accessoryColor: '#1a120c', boots: '#8a6a4a', build: 'broad', mouth: 'neutral', gear: { main: { shape: 'wheel', color: '#a8784a' } } },
    bio: 'Nadie sabe su nombre. Hacia el 3500 a. C., en Mesopotamia, alguien puso un disco a girar para moldear vasijas: el torno de alfarero. Poco después la rueda bajó al suelo, con un eje, y llegaron los carros: una carga pesada se mueve con poco esfuerzo. La rueda de madera más vieja que se conserva, de Eslovenia, tiene unos 5000 años.',
    quote: 'Lo que gira, avanza.', corrupt: 'Que todo se arrastre. Que nada vuelva a rodar.', freed: 'Un eje y un círculo: con eso se mueve el mundo.',
    aura: { def: 2, hp: 6 },
    abilities: [
      atk('tecnologia', { id: 'rueda_maciza', name: 'Rueda maciza', description: 'Rueda hacia adelante y aplasta todo en la línea.', shape: 'line', range: 5, power: 7, fx: 'beam', color: '#a8784a' }),
      buff({ id: 'torno_alfarero', name: 'Torno de alfarero', description: 'Gira y da forma: te protege.' }, 'protegido'),
    ],
    special: { name: 'El primer carro', shout: '¡Abran paso, que rueda!', color: '#a8784a', every: 11, steps: [
      { kind: 'charge', times: 3, power: 8, color: '#a8784a' }, { kind: 'zones', at: 0.8, pattern: 'lineas', power: 6, color: '#c8a070' } ] },
    phases: [{ atHp: 0.5, name: 'El carro de guerra', text: 'Se sube a un carro de ruedas macizas: el eco embiste.', arena: dark('#c8a070'), haste: 1.15,
      model: { aura: '#c8a070', eyes: '#ffd23d', accessories: ['full_beard', 'wheel'], accessoryColor: '#1a120c', scale: 1.1 } }],
  },
  {
    id: 'escriba_uruk', name: 'El que contó con cuñas', title: 'Un escriba de Uruk', years: 'c. 3200 a. C.', area: 'economia', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.trigo, body: '#e8dcc0', legs: '#c8b898', accent: '#8a6a4a', hair: { style: 'bald', color: '#1a120c' }, top: 'tunic', boots: '#8a6a4a', mouth: 'serious', eyeShape: 'narrow', gear: { main: { shape: 'claytablet', color: '#b88a5a' } } },
    bio: 'Nadie sabe su nombre. Hacia el 3200 a. C., en Uruk (Mesopotamia), los escribas apretaban la punta de una caña en tablillas de barro para llevar la cuenta de la cebada y las ovejas del templo. Esas marcas con forma de cuña, la escritura cuneiforme, nacieron para hacer cuentas y terminaron guardando leyes, cartas y el poema de Gilgamesh.',
    quote: 'Lo que se escribe no se olvida.', corrupt: 'Borren las tablillas. Que nadie sepa cuánto se debe.', freed: 'Anota lo que importa. Tu memoria no es tan buena como el barro.',
    aura: { energy: 2, atk: 1 },
    abilities: [
      atk('economia', { id: 'cuna_cuneiforme', name: 'Cuña', description: 'Una marca afilada en el barro: disparo certero.', shape: 'single', range: 5, power: 7, fx: 'bolt', color: '#b88a5a' }),
      atk('economia', { id: 'libro_cuentas', name: 'Libro de cuentas', description: 'Cada deuda anotada pesa: ralentiza en un área.', shape: 'area', range: 5, area: 1.2, power: 5, cooldown: 3, fx: 'blast', color: '#d8b888', status: st('ralentizado', 0.5) }),
    ],
    special: { name: 'Tablillas de Uruk', shout: '¡Todo queda anotado!', color: '#b88a5a', every: 11, steps: [
      { kind: 'rain', count: 9, power: 6, radius: 4, spread: 2, color: '#b88a5a' }, { kind: 'zones', at: 0.7, pattern: 'ajedrez', power: 6, color: '#d8b888' } ] },
    phases: [{ atHp: 0.5, name: 'La epopeya', text: 'Las cuentas se vuelven historia: Gilgamesh sale de la tablilla.', arena: dark('#d8b888'),
      model: { aura: '#d8b888', eyes: '#ffd23d', cape: '#2a4a8a', accessories: ['diadem'], accessoryColor: '#e8c040' },
      hazard: { name: 'Lluvia de barro', every: 3.5, count: 3, power: 6, color: '#b88a5a', status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] } }],
  },
  {
    id: 'sembradora', name: 'La que esperó la cosecha', title: 'Una sembradora del Creciente Fértil', years: 'c. 9500 a. C.', area: 'ciencia', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.moreno, body: '#a87a4a', legs: '#8a6038', accent: '#e8c870', hair: { style: 'braids', color: '#2a1a12' }, top: 'dress', boots: SK.moreno, lashes: true, mouth: 'smile', gear: { main: { shape: 'sickle', color: '#d8d0b8' } } },
    bio: 'Nadie sabe su nombre. Hace unos 11 000 años, en el Creciente Fértil (del Nilo al golfo Pérsico), la gente empezó a guardar las mejores semillas de trigo y cebada para sembrarlas. Cosecha tras cosecha, las plantas cambiaron: fue la primera selección hecha a propósito. Con la agricultura llegaron las aldeas, los graneros y el tiempo para inventar todo lo demás.',
    quote: 'Guarda la mejor semilla, aunque tengas hambre.', corrupt: 'Que se coman todas las semillas. Que no haya otra cosecha.', freed: 'Sembrar es confiar en el futuro. Tú también puedes.',
    aura: { hp: 10, def: 1 },
    abilities: [
      atk('ciencia', { id: 'hoz_pedernal', name: 'Hoz de pedernal', description: 'Siega alrededor como en la cosecha.', shape: 'around', area: 1.5, power: 6, fx: 'slash', color: '#e8c870' }),
      buff({ id: 'granero', name: 'Granero', description: 'Lo guardado te sostiene: regeneras.' }, 'regenerando'),
    ],
    special: { name: 'Tiempo de cosecha', shout: '¡Lo que se siembra, se cosecha!', color: '#e8c870', every: 11, steps: [
      { kind: 'zones', pattern: 'lineas', power: 7, color: '#e8c870' }, { kind: 'heal', at: 1.5, amount: 0.06 } ] },
    phases: [{ atHp: 0.5, name: 'El campo de trigo', text: 'El suelo se llena de espigas doradas que cortan.', arena: dark('#e8c870'),
      model: { aura: '#e8c870', eyes: '#ffd23d', accessories: ['flowers'], accessoryColor: '#e8c870' },
      hazard: { name: 'Espigas', every: 4, count: 4, power: 5, color: '#e8c870' } }],
  },

  // ===================== INVENTOS CON AUTOR =====================
  {
    id: 'gutenberg', name: 'Johannes Gutenberg', title: 'El de la imprenta', years: 'c. 1400-1468', area: 'tecnologia', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.claro, body: '#6a2a2a', legs: '#3a2420', accent: '#c8a050', hair: { style: 'long', color: '#5a3a24' }, top: 'robe', accessories: ['long_beard', 'hat'], accessoryColor: '#5a3a24', boots: '#3a2a20', mouth: 'neutral', brow: 'thick', gear: { main: { shape: 'book', color: '#8a5a32' } } },
    bio: 'Orfebre alemán de Maguncia. Hacia 1450 juntó tipos móviles de metal (una letra por pieza, que se ordenan y se vuelven a usar), una tinta al aceite y una prensa de vino. Imprimió unas 180 Biblias hacia 1455. Los libros se volvieron baratos, las ideas viajaron rápido y más gente aprendió a leer.',
    quote: 'Letra por letra, cualquier libro.', corrupt: 'Que cada libro se copie a mano. Que solo lean unos pocos.', freed: 'Las ideas se multiplican cuando se imprimen. Compártelas.',
    aura: { def: 2, energy: 2 },
    abilities: [
      atk('tecnologia', { id: 'tipos_moviles', name: 'Tipos móviles', description: 'Una lluvia de letras de metal: tres golpes.', shape: 'single', range: 4, power: 3, hits: 3, cooldown: 2, fx: 'bolt', color: '#c8c8d0' }),
      atk('tecnologia', { id: 'prensa', name: 'La prensa', description: 'Baja con todo su peso: aturde alrededor.', shape: 'around', area: 1.3, power: 5, cooldown: 3, fx: 'aura', color: '#8a5a32', status: st('aturdido', 0.2) }),
    ],
    special: { name: 'Mil páginas por día', shout: '¡A imprimir!', color: '#e8e0c8', every: 13, steps: [
      { kind: 'ring', count: 10, power: 5, color: '#e8e0c8' }, { kind: 'zones', at: 0.9, pattern: 'cruz', power: 6, color: '#3a3a3a' } ] },
    phases: [{ atHp: 0.5, name: 'La Biblia de 42 líneas', text: 'Las páginas impresas vuelan por el taller.', arena: dark('#e8e0c8'),
      model: { aura: '#e8e0c8', eyes: '#ffd23d', body: '#e8e0c8', pattern: { kind: 'check', colors: ['#e8e0c8', '#3a3a3a'] } },
      hazard: { name: 'Páginas sueltas', every: 4.5, count: 3, power: 5, color: '#e8e0c8' } }],
  },
  {
    id: 'cooper', name: 'Martin Cooper', title: 'El de la primera llamada celular', years: '1928', area: 'tecnologia', role: 'tirador', rarity: 'epico',
    model: { skin: SK.claro, body: '#3a3a42', legs: '#2a2a32', accent: '#c8c8d0', hair: { style: 'receding', color: '#d8d4cc' }, top: 'suit', accessories: ['glasses', 'goatee'], accessoryColor: '#d8d4cc', mouth: 'smile', gear: { main: { shape: 'phone', color: '#d8d0c0' } } },
    bio: 'Ingeniero de Motorola. El 3 de abril de 1973, en una calle de Nueva York, hizo la primera llamada pública desde un teléfono celular de mano, el DynaTAC: pesaba más de un kilo, aguantaba 30 minutos de llamada y tardaba 10 horas en cargar. Llamó a su rival de los Laboratorios Bell para contarle.',
    quote: 'Te llamo desde un celular. Uno de verdad, de mano.', corrupt: 'Sin señal. Sin señal. Nadie contesta.', freed: 'Un teléfono es para la persona, no para la casa. Llama a alguien hoy.',
    aura: { energy: 2, atk: 1 },
    abilities: [
      atk('tecnologia', { id: 'llamada', name: 'Llamada entrante', description: 'Una onda de radio que no se puede ignorar.', shape: 'line', range: 6, power: 6, fx: 'beam', color: '#5aff8a', status: st('confundido', 0.35) }),
      atk('tecnologia', { id: 'dynatac', name: 'DynaTAC', description: 'Un kilo de teléfono: golpe que aturde.', shape: 'single', range: 1, power: 8, fx: 'slash', color: '#d8d0c0', status: st('aturdido', 0.3) }),
    ],
    special: { name: 'Celdas', shout: '¡Cada antena cubre su celda!', color: '#5aff8a', every: 11, steps: [
      { kind: 'zones', pattern: 'ajedrez', power: 7, color: '#5aff8a' }, { kind: 'beams', at: 0.8, count: 3, power: 5, turn: 0.6, duration: 2.5, color: '#5aff8a' } ] },
  },

  // ===================== MEDICINA =====================
  {
    id: 'ibn_sina', name: 'Ibn Sina (Avicena)', title: 'El príncipe de los médicos', years: '980-1037', area: 'medicina', role: 'apoyo', rarity: 'legendario',
    model: { skin: SK.trigo, body: '#2a5a8a', legs: '#1e3a5a', accent: '#e8c040', hair: { style: 'flat', color: '#1a120c' }, top: 'robe', accessories: ['turban', 'full_beard'], accessoryColor: '#f4f0e8', boots: '#5a3a20', mouth: 'neutral', gear: { main: { shape: 'book', color: '#8a2a2a' } } },
    bio: 'Médico y filósofo persa, nacido cerca de Bujará. A los 18 años ya curaba a reyes. Su «Canon de medicina» reunió lo que se sabía en Grecia, Persia y la India, y se estudió en las universidades de Europa durante unos 600 años. Propuso probar los remedios con cuidado y aislar a los enfermos contagiosos.',
    quote: 'La medicina conserva la salud y, cuando se pierde, la devuelve.', corrupt: 'Borro el Canon. Que cada quien se cure como pueda.', freed: 'Observa al enfermo y prueba con cuidado. Así se aprende a curar.',
    aura: { hp: 10, energy: 1 },
    abilities: [
      heal({ id: 'canon_medicina', name: 'Canon de medicina', description: 'El remedio justo, del libro: te cura mucho.', power: 15 }),
      atk('medicina', { id: 'cuarentena', name: 'Cuarentena', description: 'Aísla al enfermo: un área que frena.', shape: 'area', range: 5, area: 1.3, power: 5, cooldown: 3, fx: 'blast', color: '#6fdc8c', status: st('ralentizado', 0.6) }),
    ],
    special: { name: 'Los cuarenta días', shout: '¡Que nadie salga hasta sanar!', color: '#6fdc8c', every: 11, steps: [
      { kind: 'zones', pattern: 'cruz', power: 7, color: '#6fdc8c' }, { kind: 'heal', at: 1.4, amount: 0.07 } ] },
    phases: [{ atHp: 0.5, name: 'El Canon', text: 'Los cinco libros del Canon giran a su alrededor y lo curan.', arena: dark('#6fdc8c'), heal: 0.08,
      model: { aura: '#6fdc8c', eyes: '#6fdc8c', cape: '#e8c040', accessories: ['turban', 'full_beard', 'halo'], accessoryColor: '#f4f0e8' },
      hazard: { name: 'Fiebre', every: 4, count: 3, power: 5, color: '#ff6a7a', status: [{ id: 'corroido', turns: 2, chance: 0.4 }] } }],
  },
  {
    id: 'carrion', name: 'Daniel Alcides Carrión', title: 'El mártir de la medicina peruana', years: '1857-1885', area: 'medicina', role: 'atacante', rarity: 'raro',
    model: { skin: SK.trigo, body: '#2a2a30', legs: '#1e1e24', accent: '#f4f4f0', hair: { style: 'slick', color: '#1a120c' }, top: 'suit', accessories: ['mustache', 'bowtie'], accessoryColor: '#1a120c', mouth: 'serious', gear: { main: { shape: 'flask', color: '#c23c3a' } } },
    bio: 'Estudiante de medicina de Cerro de Pasco. En 1885 se inoculó la sangre de una verruga peruana para entender la enfermedad, y anotó sus síntomas hasta el final. Así probó que la verruga y la fiebre de la Oroya eran la misma enfermedad. Murió a los 28 años; el día de su muerte, el 5 de octubre, es el Día de la Medicina Peruana.',
    quote: 'Ahora les toca a ustedes terminar la obra comenzada.', corrupt: 'Que nadie anote nada. Que nadie entienda la fiebre.', freed: 'Anota lo que ves, aunque cueste. Hoy no hace falta arriesgarse así: hay ética.',
    aura: { atk: 2 },
    abilities: [
      atk('medicina', { id: 'inoculacion', name: 'Inoculación', description: 'Una aguja certera que corroe.', shape: 'single', range: 1, power: 7, fx: 'slash', color: '#c23c3a', status: st('corroido', 0.5) }),
      buff({ id: 'diario_sintomas', name: 'Diario de síntomas', description: 'Anota y entiende: te potencia.' }, 'potenciado'),
    ],
    special: { name: 'Fiebre de la Oroya', shout: '¡Es la misma enfermedad!', color: '#c23c3a', every: 12, steps: [
      { kind: 'rain', count: 6, power: 6, radius: 3, spread: 2, color: '#c23c3a', status: [{ id: 'corroido', turns: 2, chance: 0.4 }] } ] },
  },

  // ===================== DEPORTE =====================
  {
    id: 'owens', name: 'Jesse Owens', title: 'Cuatro oros en Berlín', years: '1913-1980', area: 'deporte', role: 'atacante', rarity: 'legendario',
    model: { skin: SK.oscuro, body: '#f4f4f0', legs: '#f4f4f0', accent: '#1a2a6a', hair: { style: 'buzz', color: '#1a120c' }, top: 'shirt', boots: '#1e1e24', build: 'slim', mouth: 'smile', emblem: '#1a2a6a' },
    bio: 'Atleta estadounidense, nieto de esclavizados. En los Juegos Olímpicos de Berlín de 1936, organizados por el régimen nazi para mostrar su idea de una «raza superior», ganó cuatro medallas de oro: 100 m, 200 m, salto largo y relevo 4 × 100. Su rival alemán Luz Long lo ayudó en el salto y se hicieron amigos. De vuelta en casa, todavía tuvo que entrar a los hoteles por la puerta de servicio.',
    quote: 'Los sueños se cumplen con determinación, disciplina y esfuerzo.', corrupt: 'Para qué correr. La carrera ya está decidida.', freed: 'Corre por ti y por los que no pudieron. Y dale la mano a tu rival.',
    aura: { spd: 2, atk: 1 },
    abilities: [
      atk('deporte', { id: 'cien_metros', name: '100 metros', description: 'Diez segundos y ya estás al otro lado: embestida en línea.', shape: 'line', range: 6, power: 8, fx: 'beam', color: '#ffd23d' }),
      atk('deporte', { id: 'salto_largo', name: 'Salto largo', description: 'Cae lejos y fuerte: onda alrededor.', shape: 'around', area: 1.4, power: 6, cooldown: 3, fx: 'aura', color: '#e8c870', status: st('aturdido', 0.3) }),
    ],
    special: { name: 'Relevo 4 × 100', shout: '¡Pasa el testigo!', color: '#ffd23d', every: 10, steps: [
      { kind: 'charge', times: 4, power: 7, color: '#ffd23d' } ] },
    phases: [{ atHp: 0.5, name: 'Berlín, 1936', text: 'Cuatro medallas de oro le cuelgan del cuello: más rápido que nunca.', arena: dark('#ffd23d'), haste: 1.25,
      model: { aura: '#ffd23d', eyes: '#ffd23d', accessories: ['medal', 'laurel'], accessoryColor: '#ffd23d' } }],
  },
  {
    id: 'pele', name: 'Pelé', title: 'O Rei', years: '1940-2022', area: 'deporte', role: 'atacante', rarity: 'legendario',
    model: { skin: SK.oscuro, body: '#ffd23d', legs: '#2a4aa8', accent: '#2a8a3a', hair: { style: 'buzz', color: '#1a120c' }, top: 'shirt', boots: '#1e1e24', mouth: 'grin', emblem: '#2a8a3a', gear: { main: { shape: 'ball', color: '#f4f4f0' } } },
    bio: 'Edson Arantes do Nascimento, futbolista brasileño. Jugó su primer Mundial a los 17 años y es el único que ganó tres (1958, 1962 y 1970). Hizo más de mil goles. Creció pobre en Bauru y practicaba con una media rellena de papel. Hizo del fútbol un juego bonito que se vio en todo el mundo.',
    quote: 'El éxito no es un accidente: es trabajo duro, aprendizaje y amor por lo que haces.', corrupt: 'Se acabó el juego bonito. Solo patadas.', freed: 'Juega bonito y juega con otros. Así se ganan los partidos.',
    aura: { atk: 2, spd: 1 },
    abilities: [
      atk('deporte', { id: 'chalaca', name: 'Chilena', description: 'De espaldas y por el aire: golpe que aturde.', shape: 'single', range: 1, power: 8, fx: 'slash', color: '#ffd23d', status: st('aturdido', 0.2) }),
      atk('deporte', { id: 'tiro_libre', name: 'Tiro libre', description: 'Pelota con efecto, desde lejos.', shape: 'single', range: 5, power: 6, cooldown: 2, fx: 'bolt', color: '#f4f4f0' }),
    ],
    special: { name: 'Jogo bonito', shout: '¡Gooool!', color: '#2a8a3a', every: 11, steps: [
      { kind: 'clones', count: 2, duration: 6 }, { kind: 'ring', at: 0.6, count: 10, power: 6, waves: 2, gap: 0.6, color: '#f4f4f0' } ] },
    phases: [{ atHp: 0.5, name: 'Tricampeón', text: 'Levanta la copa de 1970: la cancha entera juega para él.', arena: dark('#2a8a3a'), haste: 1.05,
      model: { aura: '#ffd23d', eyes: '#ffd23d', accessories: ['crown'], accessoryColor: '#ffd23d' },
      special: { name: 'Mil goles', shout: '¡Uno más!', color: '#ffd23d', every: 10, steps: [{ kind: 'rain', count: 7, power: 5, radius: 4, spread: 2, color: '#f4f4f0' }] } }],
  },

  // ===================== ECONOMÍA Y EXPLORACIÓN =====================
  {
    id: 'mansa_musa', name: 'Mansa Musa', title: 'El rey del oro de Malí', years: 'c. 1280-1337', area: 'economia', role: 'defensor', rarity: 'legendario',
    model: { skin: SK.oscuro, body: '#e8c040', legs: '#c8a030', accent: '#2a1a10', hair: { style: 'buzz', color: '#1a120c' }, top: 'robe', cape: '#5a2a8a', accessories: ['crown', 'full_beard'], accessoryColor: '#ffd23d', boots: '#5a3a20', build: 'broad', mouth: 'neutral', gear: { main: { shape: 'staff', color: '#ffd23d' } } },
    bio: 'Emperador de Malí, en África occidental, el reino del oro y la sal. En 1324 peregrinó a La Meca con una caravana enorme y regaló tanto oro en El Cairo que su precio bajó allí por años. A la vuelta hizo de Tombuctú una ciudad de mezquitas, escuelas y bibliotecas. Un mapa de 1375, el Atlas catalán, lo dibuja con su corona y una pepita de oro.',
    quote: 'El oro se gasta; lo que se aprende en Tombuctú, no.', corrupt: 'Todo el oro, todo junto, hasta que no valga nada.', freed: 'Si regalas todo sin pensar, lo que regalas pierde valor. Invierte en saber.',
    aura: { def: 2, hp: 8 },
    abilities: [
      atk('economia', { id: 'caravana_oro', name: 'Caravana de oro', description: 'Una fila de camellos cargados avanza: golpea en línea.', shape: 'line', range: 5, power: 7, fx: 'beam', color: '#ffd23d' }),
      buff({ id: 'tombuctu', name: 'Tombuctú', description: 'Bibliotecas y escuelas: te protegen.' }, 'protegido'),
    ],
    special: { name: 'Inflación en El Cairo', shout: '¡Oro para todos!', color: '#ffd23d', every: 11, steps: [
      { kind: 'rain', count: 12, power: 5, radius: 5, spread: 3, color: '#ffd23d' }, { kind: 'slow', at: 1.2, duration: 2 } ] },
    phases: [{ atHp: 0.5, name: 'El Atlas catalán', text: 'Se sienta en su trono con la pepita de oro en la mano: el oro lo protege.', arena: dark('#ffd23d'),
      model: { aura: '#ffd23d', eyes: '#ffd23d', body: '#ffd23d', pattern: { kind: 'fade', colors: ['#c8a030', '#fff0a0'] } },
      guard: { points: 3, breakBy: ['rayo', 'estallido'] } }],
  },
  {
    id: 'zheng_he', name: 'Zheng He', title: 'El almirante de la flota del tesoro', years: '1371-1433', area: 'exploracion', role: 'tirador', rarity: 'legendario',
    model: { skin: '#e8c09a', body: '#c23c3a', legs: '#8a2a2a', accent: '#e8c040', hair: { style: 'topknot', color: '#1a120c' }, top: 'hanfu', accessories: ['hat'], accessoryColor: '#1a1a1e', boots: '#1e1e24', build: 'broad', mouth: 'serious', gear: { main: { shape: 'compass', color: '#e8c040' } } },
    bio: 'Almirante chino de la dinastía Ming. Entre 1405 y 1433 dirigió siete viajes con la flota del tesoro: cientos de barcos y miles de marineros, algunos juncos más grandes que cualquier barco europeo de su tiempo. Llegó a la India, Arabia y la costa este de África, y volvió con una jirafa para el emperador. Se orientaba con la brújula, un invento chino.',
    quote: 'El mar une lo que la tierra separa.', corrupt: 'Quemen los barcos. Que nadie vuelva a zarpar.', freed: 'Viaja para conocer, no para conquistar.',
    aura: { atk: 1, energy: 2 },
    abilities: [
      atk('exploracion', { id: 'flota_tesoro', name: 'Flota del tesoro', description: 'Cañonazos desde los juncos, a distancia.', shape: 'single', range: 5, power: 4, hits: 2, cooldown: 2, fx: 'bolt', color: '#c23c3a' }),
      atk('exploracion', { id: 'brujula_china', name: 'Brújula', description: 'Señala el sur y confunde al que se pierde.', shape: 'area', range: 5, area: 1.2, power: 5, cooldown: 3, fx: 'blast', color: '#e8c040', status: st('confundido', 0.4) }),
    ],
    special: { name: 'Siete viajes', shout: '¡Velas al viento!', color: '#c23c3a', every: 11, steps: [
      { kind: 'beams', count: 4, power: 5, turn: 0.5, duration: 3, color: '#e8c040' }, { kind: 'ring', at: 0.8, count: 10, power: 5, color: '#c23c3a' } ] },
    phases: [{ atHp: 0.5, name: 'La jirafa del emperador', text: 'El junco del tesoro aparece detrás: el mar sube.', arena: dark('#5ac8ff'),
      model: { aura: '#5ac8ff', eyes: '#e8c040', cape: '#e8c040', accessories: ['hat'], accessoryColor: '#e8c040', scale: 1.1 },
      hazard: { name: 'Olas', every: 4, count: 4, power: 5, color: '#5ac8ff', status: [{ id: 'ralentizado', turns: 1, chance: 0.5 }] } }],
  },

  // ===================== FE Y ESPIRITUALIDAD =====================
  {
    id: 'rumi', name: 'Rumi', title: 'El poeta que giraba', years: '1207-1273', area: 'fe', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.trigo, body: '#f0ece0', legs: '#e8e4d8', accent: '#8a6a4a', hair: { style: 'flat', color: '#3a2a20' }, top: 'robe', cape: '#5a3a24', accessories: ['turban', 'long_beard'], accessoryColor: '#a8845a', boots: '#5a3a20', mouth: 'smile', eyeShape: 'closed', gear: { main: { shape: 'scroll', color: '#e8dcc0' } } },
    bio: 'Poeta y maestro sufí (una corriente mística del islam), nacido en Balj y asentado en Konya, en la actual Turquía. Su gran obra, el Masnavi, cuenta en verso historias sobre el amor y la búsqueda interior. Sus seguidores fundaron a los derviches giratorios, que rezan girando con faldas blancas. Hoy se lo lee en todo el mundo.',
    quote: 'Lo que buscas te está buscando.', corrupt: 'Que nadie gire. Que nadie busque nada.', freed: 'Escucha a la flauta de caña: hasta la tristeza tiene música.',
    aura: { energy: 2, hp: 4 },
    abilities: [
      heal({ id: 'masnavi', name: 'Masnavi', description: 'Un verso que consuela: te cura.', power: 12, color: '#f4e8b0' }),
      atk('fe', { id: 'giro_derviche', name: 'Giro del derviche', description: 'Gira y gira: todo alrededor se marea.', shape: 'around', area: 1.5, power: 5, cooldown: 3, fx: 'aura', color: '#f4e8b0', status: st('confundido', 0.45) }),
    ],
    special: { name: 'La danza', shout: '¡Gira, que el mundo gira!', color: '#f4e8b0', every: 11, steps: [
      { kind: 'beams', count: 4, power: 5, turn: 1, duration: 3, color: '#f4e8b0' }, { kind: 'heal', at: 1.2, amount: 0.05 } ] },
  },
  {
    id: 'hildegarda', name: 'Hildegarda de Bingen', title: 'La abadesa del verdor', years: '1098-1179', area: 'fe', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.claro, body: '#1e1e24', legs: '#1e1e24', accent: '#f4f4f0', hair: { style: 'bald', color: '#1e1e24' }, top: 'dress', accessories: ['headscarf'], accessoryColor: '#1e1e24', mouth: 'smile', lashes: true, gear: { main: { shape: 'book', color: '#2a6a3a' } } },
    bio: 'Abadesa benedictina alemana. Compuso música (es de las primeras compositoras de las que se sabe el nombre), escribió sobre plantas y remedios, cartas a reyes y papas, y libros con sus visiones. Hablaba de la «viriditas», el verdor: la fuerza de lo que crece. En una época en que casi nadie escuchaba a las mujeres, la escucharon.',
    quote: 'Hay un verdor en todo lo que vive.', corrupt: 'Que se seque todo. Que no haya más música.', freed: 'Canta, cuida tu huerto y escribe lo que ves. Todo eso sana.',
    aura: { hp: 6, def: 1 },
    abilities: [
      heal({ id: 'viriditas', name: 'Viriditas', description: 'El verdor de lo que crece: te cura.', power: 12, color: '#6fdc8c' }),
      atk('fe', { id: 'canto_llano', name: 'Canto llano', description: 'Una nota larga que atraviesa en línea.', shape: 'line', range: 5, power: 5, fx: 'beam', color: '#f4e8b0', status: st('ralentizado', 0.4) }),
    ],
    special: { name: 'Sinfonía de las visiones', shout: '¡Escuchen la luz!', color: '#6fdc8c', every: 11, steps: [
      { kind: 'zones', pattern: 'anillos', power: 6, color: '#6fdc8c' }, { kind: 'heal', at: 1.3, amount: 0.05 } ] },
  },

  // ===================== FILOSOFÍA, MATEMÁTICAS Y CIENCIA =====================
  {
    id: 'nezahualcoyotl', name: 'Nezahualcóyotl', title: 'El rey poeta de Texcoco', years: '1402-1472', area: 'filosofia', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.moreno, body: '#f4f0e8', legs: SK.moreno, accent: '#2ac8b8', hair: { style: 'pageboy', color: '#1a120c' }, top: 'tunic', cape: '#2aa8a0', accessories: ['diadem', 'earrings'], accessoryColor: '#2ac8b8', boots: '#8a6a4a', mouth: 'neutral', gear: { main: { shape: 'scroll', color: '#e8dcc0' } } },
    bio: 'Gobernante (tlatoani) de Texcoco, junto al lago del valle de México. Escribió poemas en náhuatl que se preguntan qué queda de nosotros («flor y canto»). También fue ingeniero: hizo construir un dique de 16 km que separaba el agua dulce de la salada en el lago y un acueducto que llevaba agua a Tenochtitlan.',
    quote: 'No para siempre en la tierra: solo un poco aquí.', corrupt: 'Si nada dura, que nada valga.', freed: 'Que dure poco no le quita lo bonito. Haz flor y canto.',
    aura: { energy: 2, def: 1 },
    abilities: [
      buff({ id: 'flor_y_canto', name: 'Flor y canto', description: 'Un poema que da fuerzas: te potencia.' }, 'potenciado'),
      atk('filosofia', { id: 'albarradon', name: 'Albarradón', description: 'Un dique que se levanta en línea y frena.', shape: 'line', range: 5, power: 5, fx: 'beam', color: '#2ac8b8', status: st('ralentizado', 0.5) }),
    ],
    special: { name: 'El dique de Texcoco', shout: '¡Agua dulce de un lado, salada del otro!', color: '#2ac8b8', every: 11, steps: [
      { kind: 'zones', pattern: 'lineas', power: 6, color: '#2ac8b8' }, { kind: 'pull', at: 0.6, duration: 1.4, strength: 1.2 } ] },
  },
  {
    id: 'ramanujan', name: 'Srinivasa Ramanujan', title: 'El que conocía a los números', years: '1887-1920', area: 'matematicas', role: 'tirador', rarity: 'epico',
    model: { skin: SK.moreno, body: '#2a2a30', legs: '#f0ece0', accent: '#f4f4f0', hair: { style: 'slick', color: '#1a120c' }, top: 'jacket', mouth: 'neutral', eyeShape: 'round', gear: { main: { shape: 'chalk', color: '#ffffff' } } },
    bio: 'Matemático indio que aprendió casi solo, con un libro viejo de fórmulas. En 1913 le escribió una carta llena de resultados al matemático inglés G. H. Hardy, que lo invitó a Cambridge. Encontró series infinitas para calcular π y patrones en los números que todavía se estudian. Murió a los 32 años y dejó cuadernos con miles de fórmulas.',
    quote: 'Una ecuación no tiene sentido para mí si no expresa un pensamiento.', corrupt: '1729 es un número aburrido. Todos los números son aburridos.', freed: '1729 es el número más chico que es suma de dos cubos de dos maneras. ¡Nada es aburrido!',
    aura: { atk: 2, energy: 1 },
    abilities: [
      atk('matematicas', { id: 'serie_infinita', name: 'Serie infinita', description: 'Suma tras suma: cuatro disparos que se acercan a π.', shape: 'single', range: 5, power: 2, hits: 4, cooldown: 2, fx: 'bolt', color: '#ffd23d' }),
      atk('matematicas', { id: 'taxi_1729', name: 'Taxi 1729', description: '1729 = 1³ + 12³ = 9³ + 10³: dos golpes en un área.', shape: 'area', range: 5, area: 1.2, power: 4, hits: 2, cooldown: 3, fx: 'blast', color: '#ffe680' }),
    ],
    special: { name: 'Los cuadernos', shout: '¡Miles de fórmulas!', color: '#ffd23d', every: 11, steps: [
      { kind: 'rain', count: 8, power: 6, radius: 4, spread: 2, color: '#ffd23d' }, { kind: 'zones', at: 0.8, pattern: 'espiral', power: 6, color: '#ffe680' } ] },
  },
  {
    id: 'maathai', name: 'Wangari Maathai', title: 'La que plantó millones de árboles', years: '1940-2011', area: 'ciencia', role: 'apoyo', rarity: 'epico',
    model: { skin: SK.oscuro, body: '#e86a2a', legs: '#2a8a3a', accent: '#2a8a3a', hair: { style: 'cropcurl', color: '#1a120c' }, top: 'dress', pattern: { kind: 'zigzag', colors: ['#e86a2a', '#2a8a3a'] }, accessories: ['headscarf'], accessoryColor: '#e8a030', mouth: 'smile', lashes: true, gear: { main: { shape: 'sapling', color: '#3ec84a' } } },
    bio: 'Bióloga keniana, la primera mujer de África oriental con un doctorado. En 1977 fundó el Movimiento Cinturón Verde: mujeres de los pueblos plantaron más de 50 millones de árboles para frenar la erosión y tener leña y agua. Por defender el bosque y la democracia la encarcelaron. En 2004 fue la primera africana en ganar el Nobel de la Paz.',
    quote: 'Hasta que no plantas un árbol y lo haces crecer, solo estás hablando.', corrupt: 'Talen todo. Total, es solo un árbol.', freed: 'Empieza por algo chico: un árbol. Después otro.',
    aura: { hp: 8, energy: 1 },
    abilities: [
      heal({ id: 'cinturon_verde', name: 'Cinturón verde', description: 'Los árboles dan sombra y agua: te curan.', power: 12, color: '#3ec84a' }),
      atk('ciencia', { id: 'raices', name: 'Raíces', description: 'Las raíces sujetan el suelo… y al enemigo.', shape: 'area', range: 5, area: 1.2, power: 5, cooldown: 3, fx: 'blast', color: '#5a3a20', status: st('ralentizado', 0.6) }),
    ],
    special: { name: 'Cincuenta millones de árboles', shout: '¡Planten!', color: '#3ec84a', every: 11, steps: [
      { kind: 'zones', pattern: 'ajedrez', power: 6, color: '#3ec84a' }, { kind: 'heal', at: 1.3, amount: 0.05 } ] },
  },
  {
    id: 'homero', name: 'Homero', title: 'El aedo ciego', years: 'c. siglo VIII a. C.', area: 'arte', role: 'apoyo', rarity: 'legendario',
    model: { skin: SK.medio, body: '#ece2cc', legs: SK.medio, accent: '#8a2a1a', hair: { style: 'long', color: '#e8e4dc' }, top: 'toga', accessories: ['long_beard', 'headband'], accessoryColor: '#8a2a1a', boots: '#8a6a4a', eyeShape: 'closed', mouth: 'smile', gear: { main: { shape: 'staff', color: '#8a6a3a' } } },
    bio: 'Poeta griego al que se atribuyen la Ilíada y la Odisea, los poemas más antiguos de Europa. La tradición lo pinta como un aedo ciego de Jonia que cantaba de memoria; siete ciudades decían ser su cuna. Tal vez fue uno solo, tal vez muchos.',
    quote: 'Canta, oh diosa, la cólera de Aquiles.', corrupt: 'Que nadie recuerde. Que nadie cante.', freed: 'Canta lo que viste. Así no muere.',
    aura: { energy: 2, hp: 4 },
    abilities: [
      atk('arte', { id: 'colera_aquiles', name: 'La cólera de Aquiles', description: 'El canto empieza con furia: golpes en línea.', shape: 'line', range: 6, power: 5, hits: 2, cooldown: 2, fx: 'beam', color: '#d84a3a' }),
      buff({ id: 'canto_aedo', name: 'El canto del aedo', description: 'Un canto que da valor a los héroes: potenciado.' }, 'potenciado'),
    ],
    special: { name: 'El catálogo de las naves', shout: '¡Mil naves negras sobre el mar!', color: '#8a2a5a', every: 10, steps: [
      { kind: 'beams', count: 3, power: 6, len: 7, turn: 0.9, duration: 2.6, color: '#8a2a5a' }, { kind: 'rain', at: 1.2, count: 8, power: 5, radius: 4, spread: 2, color: '#ffd86a' } ] },
  },
  {
    id: 'euclides', name: 'Euclides', title: 'El de los Elementos', years: 'c. 300 a. C.', area: 'matematicas', role: 'tirador', rarity: 'legendario',
    model: { skin: SK.medio, body: '#f0ece0', legs: SK.medio, accent: '#2a8a6a', hair: { style: 'receding', color: '#8a8478' }, top: 'toga', accessories: ['full_beard'], accessoryColor: '#8a8478', boots: '#8a6a4a', mouth: 'serious', brow: 'thick', gear: { main: { shape: 'compass', color: '#c8963a' }, off: { shape: 'scroll', color: '#e8dcb8' } } },
    bio: 'Matemático griego que enseñó en Alejandría en tiempos del primer Ptolomeo. Escribió los Elementos, trece libros que parten de unos pocos postulados y lo demuestran todo paso a paso: se usaron para enseñar geometría durante más de dos mil años. De su vida casi no se sabe nada.',
    quote: 'No hay camino real a la geometría.', corrupt: 'Que nada se demuestre. Que todo sea opinión.', freed: 'Lo que se demuestra, queda.',
    aura: { atk: 1, energy: 2 },
    abilities: [
      atk('matematicas', { id: 'regla_compas', name: 'Regla y compás', description: 'Una recta exacta entre dos puntos: un rayo que no se desvía.', shape: 'line', range: 7, power: 6, cooldown: 2, fx: 'beam', color: '#2a8a6a' }),
      buff({ id: 'lo_que_habia', name: 'Lo que había que demostrar', description: 'Cada paso con su razón: protegido.' }, 'protegido'),
    ],
    special: { name: 'Los cinco postulados', shout: '¡De cinco verdades, todas las demás!', color: '#2a8a6a', every: 10, steps: [
      { kind: 'zones', pattern: 'lineas', power: 5, color: '#2a8a6a' }, { kind: 'zones', at: 1.2, pattern: 'anillos', power: 5, color: '#d8f0e4' } ] },
  },
  {
    id: 'hipocrates', name: 'Hipócrates', title: 'El médico de Cos', years: 'c. 460-c. 370 a. C.', area: 'medicina', role: 'apoyo', rarity: 'legendario',
    model: { skin: SK.medio, body: '#f4eee0', legs: SK.medio, accent: '#c8503e', hair: { style: 'horseshoe', color: '#c8c0b0' }, top: 'toga', accessories: ['full_beard'], accessoryColor: '#c8c0b0', boots: '#8a6a4a', mouth: 'smile', brow: 'thick', gear: { main: { shape: 'staff', color: '#7a5230' }, off: { shape: 'scroll', color: '#e8dcb8' } } },
    bio: 'Médico griego de la isla de Cos. A él y a sus discípulos se les debe la idea de que las enfermedades tienen causas naturales y de que hay que observar al enfermo y anotar cada caso. Unos sesenta libros llevan su nombre, pero los escribieron varios médicos. El juramento que se le atribuye todavía se recuerda, en versiones nuevas, al recibirse de médico.',
    quote: 'La vida es breve; el arte, largo.', corrupt: 'Que nadie cuide a nadie. Que la enfermedad sea un castigo.', freed: 'Ayudar o, al menos, no hacer daño.',
    aura: { hp: 10, def: 1 },
    abilities: [
      heal({ id: 'tisana_hipocrates', name: 'Tisana de cebada', description: 'Reposo y una bebida tibia: te cura mucho.', power: 15 }),
      atk('medicina', { id: 'ocasion_fugaz', name: 'La ocasión, fugaz', description: 'El momento justo: un golpe certero que frena.', shape: 'single', range: 5, power: 7, fx: 'bolt', color: '#ff8a70', status: st('ralentizado', 0.4) }),
    ],
    special: { name: 'Los días críticos', shout: '¡Al séptimo día se decide!', color: '#ff8a70', every: 10, steps: [
      { kind: 'zones', pattern: 'cruz', power: 6, color: '#ff8a70' }, { kind: 'heal', at: 1.4, amount: 0.06 } ] },
  },
];
