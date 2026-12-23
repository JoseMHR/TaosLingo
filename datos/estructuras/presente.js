/* Estructuras · El presente de los verbos clave */
LINGO.tema('presente', {
  claves: {
    en: 'La única marca visible del presente simple es la -s de la tercera persona: he goes, she does, it rains.',
    de: 'La segunda persona suele acabar en -st y la tercera en -t; los modales y sein/haben no siguen del todo la regla.',
    ja: 'El verbo no cambia por persona: 私もあなたも彼も行きます. La persona se entiende por el contexto.',
    ko: 'El verbo tampoco cambia por persona: 제가, 친구가 o 우리가 llevan exactamente la misma forma 가요.',
    zh: 'No hay conjugación: 是, 有, 去, 做, 想 y 能 no cambian jamás por persona.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pres-ser', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'ser: soy, eres, es',
      es: { t: 'soy · eres · es', nota: 'Tres formas distintas para yo, tú y él/ella; ser es irregular.' },
      en: { t: 'am · are · is', nota: 'Totalmente irregular: I am, you are, he/she/it is.' },
      fr: { t: 'suis · es · est', nota: 'Irregular: je suis, tu es, il/elle est.' },
      it: { t: 'sono · sei · è', nota: 'Irregular: io sono, tu sei, lui/lei è.' },
      de: { t: 'bin · bist · ist', nota: 'Muy irregular: ich bin, du bist, er/sie/es ist.' },
      ja: { t: '～です', rom: '~desu', nota: 'です es la cópula cortés tras nombre y no cambia por persona; no es un verbo exactamente paralelo a ser.' },
      ko: { t: '～이에요/예요', rom: '~ieyo/yeyo', nota: '이에요 tras consonante y 예요 tras vocal; tampoco cambia por persona. Formal: 입니다.' },
      zh: { t: 'sujeto + 是 + nombre', rom: '~ shì ~', nota: '是 identifica, pero normalmente no se usa delante de adjetivos: 我很高, no 我是很高.' },
      ejemplos: [
        {
          es: 'Es lunes', en: 'It\'s Monday', fr: 'C\'est lundi', it: 'È lunedì', de: 'Es ist Montag',
          ja: { t: '月曜日です', lec: 'げつようびです', rom: 'getsuyōbi desu' },
          ko: { t: '월요일이에요', rom: 'woryoirieyo' },
          zh: { t: '今天是星期一', rom: 'jīntiān shì xīngqīyī' }
        }
      ]
    },
    {
      id: 'pres-tener', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'tener: tengo, tienes, tiene',
      es: { t: 'tengo · tienes · tiene', nota: 'Irregular: la primera persona es tengo y hay cambio de raíz e→ie en tienes/tiene.' },
      en: { t: 'have · have · has', nota: 'Solo cambia la tercera persona: he/she/it has.' },
      fr: { t: 'ai · as · a', nota: 'Irregular: j\'ai, tu as, il/elle a.' },
      it: { t: 'ho · hai · ha', nota: 'Irregular y con h ortográfica: io ho, tu hai, lui/lei ha.' },
      de: { t: 'habe · hast · hat', nota: 'Ojo a du hast y er hat: desaparece la b en 2ª y 3ª persona.' },
      ja: { t: '～があります · ～がいます', lec: '～があります · ～がいます', rom: '~ga arimasu · ~ga imasu', nota: 'La posesión se dice como existencia: あります para cosas y plantas, います para personas y animales. Para objetos que llevas también es natural 持っています.' },
      ko: { t: '～이/가 있어요', rom: '~i/ga isseoyo', nota: 'Literalmente, la cosa «existe» para el poseedor; no cambia por persona.' },
      zh: { t: 'sujeto + 有', rom: '~ yǒu', nota: '有 funciona de forma cercana a «tener» y nunca se conjuga. Ojo: se niega con 没 (没有), nunca con 不.' },
      ejemplos: [
        {
          es: 'Tengo tiempo', en: 'I have time', fr: 'J\'ai le temps', it: 'Ho tempo', de: 'Ich habe Zeit',
          ja: { t: '時間があります', lec: 'じかんがあります', rom: 'jikan ga arimasu' },
          ko: { t: '시간이 있어요', rom: 'sigani isseoyo' },
          zh: { t: '我有时间', rom: 'wǒ yǒu shíjiān' }
        }
      ]
    },
    {
      id: 'pres-ir', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'ir: voy, vas, va',
      es: { t: 'voy · vas · va', nota: 'Irregular de raíz: no parece salir de «ir».' },
      en: { t: 'go · go · goes', nota: 'La tercera persona añade -es: he/she/it goes.' },
      fr: { t: 'vais · vas · va', nota: 'Irregular: je vais, tu vas, il/elle va.' },
      it: { t: 'vado · vai · va', nota: 'Irregular: io vado, tu vai, lui/lei va.' },
      de: { t: 'gehe · gehst · geht', nota: 'Regular en presente: ich gehe, du gehst, er/sie/es geht.' },
      ja: { t: '行きます', lec: 'いきます', rom: 'ikimasu', nota: 'Una sola forma cortés para yo, tú, él o nosotros.' },
      ko: { t: '가요', rom: 'gayo', nota: 'Una sola forma cortés para todas las personas.' },
      zh: { t: '去', rom: 'qù', nota: 'Sin personas ni terminaciones: 我去, 你去, 他去.' },
      ejemplos: [
        {
          es: 'Voy al supermercado', en: 'I go to the supermarket', fr: 'Je vais au supermarché', it: 'Vado al supermercato', de: 'Ich gehe zum Supermarkt',
          ja: { t: 'スーパーに行きます', lec: 'スーパーにいきます', rom: 'sūpā ni ikimasu' },
          ko: { t: '슈퍼에 가요', rom: 'syupeoe gayo' },
          zh: { t: '我去超市', rom: 'wǒ qù chāoshì' }
        }
      ]
    },
    {
      id: 'pres-hacer', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'hacer: hago, haces, hace',
      es: { t: 'hago · haces · hace', nota: 'Irregular solo en primera persona: hago.' },
      en: { t: 'do · do · does', nota: 'Tercera persona does; además, make cubre gran parte del español «hacer».' },
      fr: { t: 'fais · fais · fait', nota: 'Irregular: je fais, tu fais, il/elle fait.' },
      it: { t: 'faccio · fai · fa', nota: 'Irregular: io faccio, tu fai, lui/lei fa.' },
      de: { t: 'mache · machst · macht', nota: 'Regular: ich mache, du machst, er/sie/es macht.' },
      ja: { t: 'します', rom: 'shimasu', nota: 'する/します es «hacer» en actividades y sustantivos verbales; para fabricar se usa 作る (tsukuru).' },
      ko: { t: '해요', rom: 'haeyo', nota: '하다/해요 sirve para muchísimas actividades y sustantivos verbales.' },
      zh: { t: '做', rom: 'zuò', nota: 'Sin conjugación; con algunas actividades el chino usa verbos más específicos.' },
      ejemplos: [
        {
          es: 'Hago los deberes', en: 'I do my homework', fr: 'Je fais mes devoirs', it: 'Faccio i compiti', de: 'Ich mache meine Hausaufgaben',
          ja: { t: '宿題をします', lec: 'しゅくだいをします', rom: 'shukudai o shimasu' },
          ko: { t: '숙제를 해요', rom: 'sukjereul haeyo' },
          zh: { t: '我做作业', rom: 'wǒ zuò zuòyè' }
        }
      ]
    },
    {
      id: 'pres-querer', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'querer: quiero, quieres, quiere',
      es: { t: 'quiero · quieres · quiere', nota: 'Cambio de raíz e→ie en las tres personas del singular.' },
      en: { t: 'want · want · wants', nota: 'Solo la tercera persona añade -s: he/she/it wants.' },
      fr: { t: 'veux · veux · veut', nota: 'Irregular: je veux, tu veux, il/elle veut.' },
      it: { t: 'voglio · vuoi · vuole', nota: 'Irregular: io voglio, tu vuoi, lui/lei vuole.' },
      de: { t: 'will · willst · will', nota: 'Modal irregular: ich will sin -e final y er will sin -t final. Para pedir con cortesía se usa möchte.' },
      ja: { t: '～たいです', rom: '~tai desu', nota: 'Para «querer hacer» se usa la base de ます + たい; 欲しい es querer una cosa.' },
      ko: { t: '～고 싶어요', rom: '~go sipeoyo', nota: 'La forma habitual de «querer hacer»; no cambia por persona.' },
      zh: { t: '想 / 要', rom: 'xiǎng / yào', nota: '想 es pensar en o tener ganas de; 要 es más decidido y también sirve para pedir.' },
      ejemplos: [
        {
          es: 'Quiero dormir', en: 'I want to sleep', fr: 'Je veux dormir', it: 'Voglio dormire', de: 'Ich will schlafen',
          ja: { t: '寝たいです', lec: 'ねたいです', rom: 'netai desu' },
          ko: { t: '자고 싶어요', rom: 'jago sipeoyo' },
          zh: { t: '我想睡觉', rom: 'wǒ xiǎng shuìjiào' }
        }
      ]
    },
    {
      id: 'pres-poder', tipo: 'regla', nivel: 1, grupo: 'Los verbos clave en presente', sentido: 'poder: puedo, puedes, puede',
      es: { t: 'puedo · puedes · puede', nota: 'Cambio de raíz o→ue en las tres personas del singular.' },
      en: { t: 'can · can · can', nota: 'Modal sin -s de tercera persona. Su pasado es could, pero aquí importa el presente.' },
      fr: { t: 'peux · peux · peut', nota: 'Irregular: je peux, tu peux, il/elle peut. En preguntas formales con inversión: puis-je… ?' },
      it: { t: 'posso · puoi · può', nota: 'Irregular: io posso, tu puoi, lui/lei può.' },
      de: { t: 'kann · kannst · kann', nota: 'Modal irregular: ich kann sin -e y er kann sin -t.' },
      ja: { t: 'forma potencial: 行けます', lec: 'いけます', rom: 'ikemasu', nota: 'El verbo cambia a potencial: 行きます→行けます. También existe ～ことができます.' },
      ko: { t: '～(으)ㄹ 수 있어요', rom: '~(eu)l su isseoyo', nota: 'La posibilidad se añade al final: 갈 수 있어요, 먹을 수 있어요.' },
      zh: { t: '能 · 可以 · 会', rom: 'néng · kěyǐ · huì', nota: '能 capacidad, 可以 permiso y 会 habilidad aprendida; ninguno se conjuga.' },
      ejemplos: [
        {
          es: 'Puedo nadar', en: 'I can swim', fr: 'Je peux nager', it: 'Posso nuotare', de: 'Ich kann schwimmen',
          ja: { t: '泳げます', lec: 'およげます', rom: 'oyogemasu' },
          ko: { t: '수영할 수 있어요', rom: 'suyeonghal su isseoyo' },
          zh: { t: '我会游泳', rom: 'wǒ huì yóuyǒng' }
        }
      ]
    }
  ]
});
