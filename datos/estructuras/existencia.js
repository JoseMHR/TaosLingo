/* Estructuras · Hay y está */
LINGO.tema('existencia', {
  claves: {
    ja: 'La gran división no es singular/plural sino animado/inanimado: います para personas y animales, あります para cosas y plantas.',
    ko: '있다 sirve para existir, estar y tener; su opuesto directo 없다 cubre «no hay» y «no tener».',
    zh: '有 y 在 no se mezclan: 有 dice que algo existe o se posee; 在 dice dónde está algo concreto.'
  },
  rev: { es: 'repasado', en: 'repasado', fr: 'repasado', it: 'repasado', de: 'repasado', ja: 'repasado', ko: 'repasado', zh: 'repasado' },
  items: [
    {
      id: 'hay-estar', tipo: 'regla', nivel: 1, sentido: 'hay / está: existencia y ubicación',
      es: { t: 'hay = existe · estar en = ubicación', nota: 'Hay una farmacia cerca (existe); la farmacia está al lado (dónde está).' },
      en: { t: 'there is/are = existence · be in/at = location', nota: 'There is a pharmacy nearby; the pharmacy is next door.' },
      fr: { t: 'il y a = existencia · être = ubicación', nota: 'Il y a une pharmacie; la pharmacie est à côté.' },
      it: { t: 'c\'è/ci sono = existencia · essere/stare = ubicación', nota: 'C\'è una farmacia; la farmacia è accanto.' },
      de: { t: 'es gibt = existencia · sein/liegen = ubicación', nota: 'Es gibt eine Apotheke; die Apotheke ist nebenan.' },
      ja: { t: '～があります · ～がいます', lec: '～があります · ～がいます', rom: '~ga arimasu · ~ga imasu', nota: 'Primero cosas y plantas (あります), luego personas y animales (います). Existencia: lugar に + X が あります; ubicación: X は + lugar に あります.' },
      ko: { t: '～에 ～이/가 있어요', rom: '~e ~i/ga isseoyo', nota: '있다 sirve para existir, estar en un lugar y tener; no cambia por animado o inanimado.' },
      zh: { t: '有 = existencia/posesión · 在 = ubicación', rom: 'yǒu · zài', nota: '有 introduce que algo existe; 在 sitúa algo concreto.' },
      ejemplos: [
        {
          es: 'Hay un hospital cerca', en: 'There is a hospital nearby', fr: 'Il y a un hôpital près d\'ici', it: 'C\'è un ospedale qui vicino', de: 'Es gibt ein Krankenhaus in der Nähe',
          ja: { t: '近くに病院があります', lec: 'ちかくにびょういんがあります', rom: 'chikaku ni byōin ga arimasu' },
          ko: { t: '근처에 병원이 있어요', rom: 'geuncheoe byeongwoni isseoyo' },
          zh: { t: '附近有一家医院', rom: 'fùjìn yǒu yì jiā yīyuàn' }
        },
        {
          es: 'Hay un gato en el jardín', en: 'There is a cat in the garden', fr: 'Il y a un chat dans le jardin', it: 'C\'è un gatto in giardino', de: { t: 'Im Garten ist eine Katze', nota: 'Para algo concreto y pasajero se usa sein; es gibt suena a existencia general.' },
          ja: { t: '庭に猫がいます', lec: 'にわにねこがいます', rom: 'niwa ni neko ga imasu', nota: 'います porque el gato está animado; あります sería incorrecto.' },
          ko: { t: '정원에 고양이가 있어요', rom: 'jeongwone goyangiga isseoyo' },
          zh: { t: '花园里有一只猫', rom: 'huāyuán lǐ yǒu yì zhī māo' }
        }
      ]
    },
    {
      id: 'estar-en-lugar', tipo: 'regla', nivel: 1, sentido: 'estar en un lugar: いる/ある vs 在 vs 있다',
      es: { t: 'estar + en + lugar', nota: 'El mismo verbo vale para personas y cosas: mi hermano está en casa, mis llaves están en la mesa.' },
      en: { t: 'be + in/at/on + place', nota: 'Un solo verbo be; la preposición sí cambia según el lugar.' },
      fr: { t: 'être + à/dans/sur + lieu', nota: 'Un solo verbo être; las preposiciones hacen el trabajo fino.' },
      it: { t: 'essere + a/in/su + luogo', nota: 'Para ubicación se usa essere: le chiavi sono sul tavolo.' },
      de: { t: 'sein/liegen + in/auf + lugar', nota: 'Sein es seguro; liegen/stehen/sitzen añaden postura del objeto y son muy naturales.' },
      ja: { t: '～にいます · ～にあります', rom: '~ni imasu · ~ni arimasu', nota: 'Primero personas y animales (います), luego cosas (あります). ¡La elección depende de quién está, no de estar dentro, encima o al lado!' },
      ko: { t: '～에 있어요', rom: '~e isseoyo', nota: 'Misma forma para personas, animales y cosas; 에 marca el lugar estático.' },
      zh: { t: 'sujeto + 在 + lugar', rom: '~ zài ~', nota: '在 es aquí el verbo de ubicación; también puede ser preposición antes de otro verbo: 我在家工作.' },
      ejemplos: [
        {
          es: 'Mis llaves están en la mesa', en: 'My keys are on the table', fr: 'Mes clés sont sur la table', it: 'Le mie chiavi sono sul tavolo', de: 'Meine Schlüssel liegen auf dem Tisch',
          ja: { t: '鍵はテーブルの上にあります', lec: 'かぎはテーブルのうえにあります', rom: 'kagi wa tēburu no ue ni arimasu', nota: 'あります porque las llaves son cosas.' },
          ko: { t: '열쇠가 탁자 위에 있어요', rom: 'yeolsoega takja wie isseoyo' },
          zh: { t: '钥匙在桌子上', rom: 'yàoshi zài zhuōzi shàng' }
        },
        {
          es: 'Mi hermano está en casa', en: 'My brother is at home', fr: 'Mon frère est à la maison', it: 'Mio fratello è a casa', de: 'Mein Bruder ist zu Hause',
          ja: { t: '弟は家にいます', lec: 'おとうとはいえにいます', rom: 'otōto wa ie ni imasu', nota: 'います porque es una persona.' },
          ko: { t: '동생이 집에 있어요', rom: 'dongsaengi jibe isseoyo' },
          zh: { t: '我弟弟在家', rom: 'wǒ dìdi zài jiā' }
        }
      ]
    },
    {
      id: 'no-haber', tipo: 'regla', nivel: 1, sentido: 'no hay / no tener: ない / 없다 / 没有',
      es: { t: 'no hay · no tengo', nota: '«No hay agua» niega la existencia; «no tengo tiempo», la posesión o disponibilidad.' },
      en: { t: 'there isn\'t/aren\'t · don\'t/doesn\'t have', nota: 'Para existencia se usa there is/are negado; para posesión, have negado.' },
      fr: { t: 'il n\'y a pas de · je n\'ai pas', nota: 'Tras la negación, un/une/des pasa a de: il n\'y a pas d\'eau.' },
      it: { t: 'non c\'è · non ho', nota: 'La negación va delante: non c\'è acqua, non ho tempo.' },
      de: { t: 'es gibt kein · ich habe kein', nota: 'kein se flexiona según género, número y caso: keine Zeit, kein Wasser.' },
      ja: { t: '～がない · ～がありません', rom: '~ga nai · ~ga arimasen', nota: 'ない es la forma simple de no existir/no tener cosas; ありません es la cortés. Con personas y animales: いない/いません.' },
      ko: { t: '～이/가 없어요', rom: '~i/ga eopseoyo', nota: '없다 es el verbo negativo directo: vale para no hay y no tengo.' },
      zh: { t: '没有', rom: 'méiyǒu', nota: 'Nota de oro: nunca se niega 有 con 不. Se dice 没有, aunque al hablar puede caer el 有 y quedar 没时间.' },
      ejemplos: [
        {
          es: 'Aquí no hay agua', en: 'There is no water here', fr: 'Il n\'y a pas d\'eau ici', it: 'Qui non c\'è acqua', de: 'Hier gibt es kein Wasser',
          ja: { t: 'ここには水がありません', lec: 'ここにはみずがありません', rom: 'koko ni wa mizu ga arimasen' },
          ko: { t: '여기는 물이 없어요', rom: 'yeogineun muri eopseoyo' },
          zh: { t: '这里没有水', rom: 'zhèlǐ méiyǒu shuǐ' }
        },
        {
          es: 'No tengo tiempo', en: 'I don\'t have time', fr: 'Je n\'ai pas le temps', it: 'Non ho tempo', de: 'Ich habe keine Zeit',
          ja: { t: '時間がありません', lec: 'じかんがありません', rom: 'jikan ga arimasen' },
          ko: { t: '시간이 없어요', rom: 'sigani eopseoyo' },
          zh: { t: '我没有时间', rom: 'wǒ méiyǒu shíjiān' }
        }
      ]
    }
  ]
});
