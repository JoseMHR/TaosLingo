/* Estructuras · Lo, la, le: pronombres de objeto (A2) */
LINGO.tema('pronombres-objeto', {
  claves: {
    es: 'Le o les + lo se convierte en se: se lo doy (✗ le lo doy). En España se oye «le» por «lo» con hombres (le vi): es el leísmo, admitido solo para un hombre en singular (✗ les vi a ellos).',
    en: 'El pronombre nunca se calla ni se adelanta: I like it, I want to see it (✗ I like, ✗ I it see).',
    fr: 'En passé composé el pronombre va delante del auxiliar y el participio concuerda con él: je les ai achetés.',
    it: 'A él, a ella o a usted + lo = glielo, todo junto: glielo do. Y con cantidades, ne es obligatorio: ne ho due.',
    de: 'Los pronombres tienen caso (ihn, ihm) y siguen el género de la palabra: der Schlüssel → ihn, aunque sea una cosa.',
    ja: 'Lo normal es no decir nada: 見ました vale por lo vi, la vi o los vi. Ojo: 彼 y 彼女 también significan «novio» y «novia».',
    ko: 'Como en japonés, lo que ya se sabe se calla. 그 y 그녀 son de libro; hablando, 그 사람 (esa persona).',
    zh: 'Con personas se dice 他/她 detrás del verbo (我认识他); con cosas, 它 suele sobrar y se calla.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'pronombre-lo-la', tipo: 'regla', nivel: 1, sentido: '¿el pasaporte? lo tengo: sustituir el objeto directo',
      ver: ['particula-objeto'],
      nota: 'Las lenguas europeas repiten el objeto con un pronombre; japonés y coreano lo callan, y el chino solo lo dice con personas.',
      es: { t: 'lo/la/los/las + verbo conjugado', nota: 'Concuerda con lo que sustituye: ¿el libro? Lo tengo; ¿las llaves? Las tengo. A usted: lo o la, según sea hombre o mujer (la veo mañana, señora).' },
      en: { t: 'verbo + it/him/her/them', nota: 'Siempre detrás del verbo y nunca se omite: I have it (✗ I have). It para cosas; him/her solo para personas (y mascotas).' },
      fr: { t: 'le/la/les + verbo', nota: 'Delante del verbo, como en español; ante vocal, l\': je l\'ai. El género es el de la palabra francesa: la clé → je la cherche.' },
      it: { t: 'lo/la/li/le + verbo', nota: 'Trampa: «las» es le y «los» es li. Ante vocal, l\': l\'ho visto. En passato prossimo el participio concuerda: l\'ho vista, li ho visti.' },
      de: { t: 'verbo + ihn/sie/es', nota: 'Detrás del verbo conjugado y con el género de la palabra: der Pass → ihn, die Tasche → sie (✗ es para todas las cosas). A usted: Sie.' },
      ja: { t: 'se omite · それを + verbo', rom: 'Ø · sore o + ~', nota: 'Si se sabe de qué se habla, se calla: 持っています (lo tengo). それを existe, pero suena insistente.' },
      ko: { t: 'se omite · 그거를/그걸 + verbo', rom: 'Ø · geugeoreul/geugeol + ~', nota: 'Igual que en japonés: 가지고 있어요 (lo tengo). Si hace falta señalar, 그거 (eso), no un pronombre átono.' },
      zh: { t: 'verbo + 他/她 (personas) · cosas: se calla', rom: 'verbo + tā', nota: 'Detrás del verbo, como en inglés. Con personas se dice (我认识他); con cosas lo normal es callarlo: 我找不到 (no lo encuentro).' },
      ejemplos: [
        {
          es: '¿Las llaves? No las encuentro', en: 'The keys? I can\'t find them', fr: 'Les clés ? Je ne les trouve pas', it: 'Le chiavi? Non le trovo', de: 'Die Schlüssel? Ich finde sie nicht',
          ja: { t: '鍵？見つかりません', lec: 'かぎ？みつかりません', rom: 'kagi? mitsukarimasen', nota: 'Sin objeto: el verbo es intransitivo («no aparecen»).' },
          ko: { t: '열쇠요? 못 찾겠어요', rom: 'yeolsoeyo? mot chatgesseoyo' },
          zh: { t: '钥匙？我找不到', rom: 'yàoshi? wǒ zhǎo bu dào' }
        },
        {
          es: 'Lo conozco', en: 'I know him', fr: 'Je le connais', it: 'Lo conosco', de: 'Ich kenne ihn',
          ja: { t: '知っています', lec: 'しっています', rom: 'shitte imasu', nota: 'Sin pronombre: ya se sabe de quién se habla.' },
          ko: { t: '알아요', rom: 'arayo', nota: 'Si hay que nombrarlo: 그 사람 알아요.' },
          zh: { t: '我认识他', rom: 'wǒ rènshi tā', nota: 'Con personas, el chino sí dice el pronombre.' }
        }
      ]
    },
    {
      id: 'te-lo-doy', tipo: 'regla', nivel: 1, sentido: 'te lo doy, se lo digo: dos pronombres juntos',
      nota: 'Juntar «a quién» y «qué» en dos pronombres es cosa de las lenguas europeas; en japonés, coreano y chino la dirección la da el verbo y la cosa se calla.',
      es: { t: 'me/te/se/nos/os + lo/la/los/las + verbo', nota: 'Primero a quién, después qué: te lo doy. Le o les + lo se convierte en se: se lo doy (✗ le lo doy).' },
      en: { t: 'verbo + it + to + persona', nota: 'La cosa va primero y la persona con to: I\'ll give it to you. Con sustantivo, sin to: I\'ll give you the book.' },
      fr: { t: 'me/te/nous/vous + le/la/les · le/la/les + lui/leur', nota: 'Me, te, nous y vous van antes de le/la/les (je te le donne); lui y leur, después (je le lui donne). No hay «se» como el nuestro.' },
      it: { t: 'me lo · te lo · glielo + verbo', nota: 'Mi, ti, ci, vi pasan a me, te, ce, ve ante lo/la: te lo do. A él, a ella o a usted: glielo, en una sola palabra.' },
      de: { t: 'es + mir/dir/ihm/ihr (dativo)', nota: 'A quién va en dativo: mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen. Con dos pronombres, el acusativo primero (Ich gebe es dir); si la cosa es un sustantivo, la persona va primero (Ich gebe dir das Buch).' },
      ja: { t: 'あげます · くれます (sin pronombres)', rom: 'agemasu · kuremasu', nota: 'Nadie dice «te lo»: el verbo indica la dirección. あげる, de mí hacia otro; くれる, de otro hacia mí. A un superior, 差し上げます (さしあげます).' },
      ko: { t: '줄게요 · 주세요 (sin pronombres)', rom: 'julgeyo · juseyo', nota: '주다 vale en las dos direcciones; a alguien de más edad o rango, 드리다: 드릴게요 (se lo doy).' },
      zh: { t: '给 + persona (la cosa se calla)', rom: 'gěi + ~', nota: '我给你 = te lo doy. Para nombrar la cosa delante del verbo se usa 把: 我把书给你 (te doy el libro).' },
      ejemplos: [
        {
          es: 'Te lo doy mañana', en: 'I\'ll give it to you tomorrow', fr: 'Je te le donne demain', it: 'Te lo do domani', de: 'Ich gebe es dir morgen',
          ja: { t: '明日あげます', lec: 'あしたあげます', rom: 'ashita agemasu' },
          ko: { t: '내일 줄게요', rom: 'naeil julgeyo' },
          zh: { t: '我明天给你', rom: 'wǒ míngtiān gěi nǐ' }
        },
        {
          es: 'Ya se lo he dicho', en: 'I\'ve already told him', fr: 'Je le lui ai déjà dit', it: { t: 'Gliel\'ho già detto', nota: 'glielo + ho = gliel\'ho.' }, de: 'Ich habe es ihm schon gesagt',
          ja: { t: 'もう彼に言いました', lec: 'もうかれにいいました', rom: 'mō kare ni iimashita' },
          ko: { t: '그 사람한테 벌써 말했어요', rom: 'geu saramhante beolsseo malhaesseoyo' },
          zh: { t: '我已经跟他说了', rom: 'wǒ yǐjīng gēn tā shuō le' }
        }
      ]
    },
    {
      id: 'donde-va-el-pronombre', tipo: 'regla', nivel: 1, sentido: 'lo quiero ver, quiero verlo, dímelo: dónde se coloca el pronombre',
      es: { t: 'lo + verbo conjugado · infinitivo/gerundio/imperativo + lo', nota: 'Delante del verbo conjugado; pegado detrás del infinitivo, el gerundio y el imperativo afirmativo: dímelo. Con querer, poder, ir a…, las dos: lo quiero ver = quiero verlo.' },
      en: { t: 'siempre detrás del verbo', nota: 'No se mueve nunca: I want to see it, tell me.' },
      fr: { t: 'pronombre + infinitivo · imperativo-pronombre', nota: 'Va delante del verbo del que depende: je veux le voir (✗ je le veux voir). En imperativo afirmativo, detrás y con guion (dis-le-moi); en negativo, vuelve delante: ne le dis pas.' },
      it: { t: 'lo + verbo conjugado · infinitivo/imperativo + lo', nota: 'Como en español: vederlo (el infinitivo pierde la -e), dimmi, fallo (con imperativos de una sílaba, la consonante se dobla). Con modales, las dos: lo voglio vedere = voglio vederlo.' },
      de: { t: 'pronombre justo detrás del verbo conjugado', nota: 'Los pronombres se adelantan a casi todo (Ich habe es gestern gekauft) y nunca se pegan al verbo; el infinitivo se va al final: Ich will ihn sehen.' },
      ja: { t: 'objeto + を delante del verbo (si se dice)', rom: '~ o + verbo', nota: 'Si se nombra, va como cualquier objeto: それを見たい. Lo normal es callarlo: 見たいです (quiero verlo).' },
      ko: { t: 'objeto + 을/를 delante del verbo (si se dice)', rom: '~ eul/reul + verbo', nota: 'Lo normal es callarlo: 보고 싶어요 (quiero verlo o verla).' },
      zh: { t: 'verbo + 他/她/它', rom: 'verbo + tā', nota: 'Detrás del verbo, como en inglés, también en imperativo: 告诉我 (dímelo, literalmente «dime»).' },
      ejemplos: [
        {
          es: '¿La película? Quiero verla', en: 'The movie? I want to see it', fr: 'Le film ? Je veux le voir', it: 'Il film? Voglio vederlo', de: 'Der Film? Ich will ihn sehen',
          ja: { t: 'その映画？見たいです', lec: 'そのえいが？みたいです', rom: 'sono eiga? mitai desu' },
          ko: { t: '그 영화요? 보고 싶어요', rom: 'geu yeonghwayo? bogo sipeoyo' },
          zh: { t: '那部电影？我想看', rom: 'nà bù diànyǐng? wǒ xiǎng kàn' }
        },
        {
          es: { t: 'Dímelo', nota: 'Con usted: dígamelo.' }, en: 'Tell me', fr: 'Dis-le-moi', it: 'Dimmelo', de: 'Sag es mir',
          ja: { t: '教えて', lec: 'おしえて', rom: 'oshiete' },
          ko: { t: '말해 줘', rom: 'malhae jwo' },
          zh: { t: '告诉我吧', rom: 'gàosu wǒ ba' }
        }
      ]
    },
    {
      id: 'pronombre-en-ne', tipo: 'regla', nivel: 2, sentido: 'tengo dos, quiero un poco: el pronombre de cantidad (en, ne)',
      nota: 'Solo el francés y el italiano tienen un pronombre obligatorio para «de eso»; los demás idiomas dicen la cantidad a secas.',
      es: { t: 'cantidad sin pronombre', aprox: true, nota: '¿Tienes hijos? Tengo dos. Sin nada que sustituya a «hijos».' },
      en: { t: 'cantidad · some · one', aprox: true, nota: 'I have two; I\'d like some. Para un contable con adjetivo, one: a big one.' },
      fr: { t: 'en + verbo + cantidad', nota: 'Obligatorio: j\'en ai deux (✗ j\'ai deux). Sustituye a de + algo: du café ? Oui, j\'en veux.' },
      it: { t: 'ne + verbo + cantidad', nota: 'Como en francés y también obligatorio: ne ho due (✗ ho due). Ne voglio un po\'.' },
      de: { t: 'cantidad · welche', aprox: true, nota: 'Ich habe zwei. Para «quiero (de eso)», hablando: Ich nehme welche (plural o sin contar).' },
      ja: { t: 'número + contador, sin pronombre', rom: '~ + josūshi', nota: 'El contador basta: 二人います (tengo dos, personas), 二つあります (tengo dos, cosas).' },
      ko: { t: 'número + contador, sin pronombre', rom: '~ + gae/myeong…', nota: 'Igual: 둘 있어요, 두 개 있어요 (tengo dos).' },
      zh: { t: 'número + clasificador, sin sustantivo', rom: '~ + ge…', nota: 'El clasificador basta: 我有两个 (tengo dos).' },
      ejemplos: [
        {
          es: '¿Tienes hijos? —Sí, tengo dos', en: 'Do you have kids? —Yes, I have two', fr: 'Tu as des enfants ? —Oui, j\'en ai deux', it: 'Hai figli? —Sì, ne ho due', de: 'Hast du Kinder? —Ja, ich habe zwei',
          ja: { t: '子どもいる？うん、二人いる', lec: 'こどもいる？うん、ふたりいる', rom: 'kodomo iru? un, futari iru' },
          ko: { t: '아이 있어? 응, 둘 있어', rom: 'ai isseo? eung, dul isseo' },
          zh: { t: '你有孩子吗？有，我有两个', rom: 'nǐ yǒu háizi ma? yǒu, wǒ yǒu liǎng ge' }
        },
        {
          es: '¿Quieres café? —Sí, un poco', en: 'Do you want some coffee? —Yes, just a little', fr: 'Tu veux du café ? —Oui, j\'en veux bien un peu', it: 'Vuoi del caffè? —Sì, ne voglio un po\'', de: 'Möchtest du Kaffee? —Ja, ein bisschen',
          ja: { t: 'コーヒー飲む？うん、少しだけ', lec: 'コーヒーのむ？うん、すこしだけ', rom: 'kōhī nomu? un, sukoshi dake' },
          ko: { t: '커피 마실래? 응, 조금만', rom: 'keopi masillae? eung, jogeumman' },
          zh: { t: '你要咖啡吗？要一点儿', rom: 'nǐ yào kāfēi ma? yào yìdiǎnr' }
        }
      ]
    },
    {
      id: 'callar-el-objeto', tipo: 'regla', nivel: 2, sentido: 'por qué japonés, coreano y chino no dicen «lo»',
      nota: 'En japonés, coreano y chino lo que ya se sabe por el contexto se calla: sujeto, objeto o los dos. Repetir el pronombre suena insistente o a traducción.',
      es: { t: 'lo obligatorio con objeto concreto', nota: '¿Has comprado los billetes? Sí, los he comprado (✗ sí, he comprado). Con objeto sin artículo sí se calla: ¿Tienes coche? Sí, tengo.' },
      en: { t: 'pronombre obligatorio o elipsis con auxiliar', nota: 'Yes, I bought them, o la respuesta corta: Yes, I have / Yes, I did. Nunca el verbo solo.' },
      fr: { t: 'pronombre obligatorio', nota: 'Oui, je les ai achetés. Con objeto sin artículo, en: une voiture ? Oui, j\'en ai une.' },
      it: { t: 'pronombre obligatorio', nota: 'Sì, li ho comprati. Con objeto sin artículo, ne: sì, ne ho una.' },
      de: { t: 'pronombre obligatorio', nota: 'Ja, ich habe sie gekauft. Hablando, muy frecuente el demostrativo delante: Ja, die hab ich gekauft.' },
      ja: { t: 'verbo solo', rom: 'verbo', nota: 'うん、買った basta: decir 私はそれを買いました suena a libro de texto.' },
      ko: { t: 'verbo solo', rom: 'verbo', nota: '응, 샀어 basta; con 그것을 suena traducido.' },
      zh: { t: 'verbo solo (+ 了)', rom: 'verbo + le', nota: 'La respuesta afirmativa repite el verbo: 买了. Sin pronombre ni «sí».' },
      ejemplos: [
        {
          es: '¿Has comprado los billetes? —Sí, los he comprado', en: 'Have you bought the tickets? —Yes, I have', fr: 'Tu as acheté les billets ? —Oui, je les ai achetés', it: 'Hai comprato i biglietti? —Sì, li ho comprati', de: 'Hast du die Tickets gekauft? —Ja, ich habe sie gekauft',
          ja: { t: 'チケット、買った？うん、買った', lec: 'チケット、かった？うん、かった', rom: 'chiketto, katta? un, katta' },
          ko: { t: '표 샀어? 응, 샀어', rom: 'pyo sasseo? eung, sasseo' },
          zh: { t: '票买了吗？买了', rom: 'piào mǎi le ma? mǎi le' }
        }
      ]
    }
  ]
});
