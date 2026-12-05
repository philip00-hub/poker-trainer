/* =====================================================================
   POKER TRAINER — 24 MAINS COMPLÈTES (4 ORBITES 6-MAX)
   Fidèle à la Bible de Philip (Ch. 1 à 4, charts Upswing, 5 leaks,
   et corrections de l'audit C1–C9 / P1–P9).
   Rotation exacte du bouton : BTN → CO → HJ → LJ → BB → SB (×4).
   ===================================================================== */

window.POKER_HANDS = [

  /* ===================================================================
     ORBITE 1 (MAINS 1 À 6) : BTN → CO → HJ → LJ → BB → SB
     =================================================================== */

  /* === MAIN 1 : BTN · Micros 6-max · SRP Agresseur IP (A♠ Q♦) [Leaks #3, #5] === */
  {
    id: "h1",
    orbit: 1,
    pos: "BTN",
    title: "BTN · SRP Agresseur IP — Value et discipline river",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♠", "Q♦"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Avec TPTK IP sur board sec, value bet flop et turn (ne laisse pas de cartes gratuites quand les draws s'ouvrent). Mais face à un check-raise river d'un joueur passif aux micros, le fold discipliné sauve ton winrate (Leak #3).",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tout le monde folde jusqu'à toi au BTN avec `A♠ Q♦`. Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♠", "Q♦"], heroStack: "100 bb", pot: "1,5 bb", street: "PREFLOP",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "Passif micros", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 2,5 bb au BTN, SB folde, BB call (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Open Raise à 2,5 bb",
            verdict: "best",
            bien: "Open pur du haut de ta range au BTN avec un sizing standard unique (2 à 2,5 bb) qui garde ta range illisible et bâtit le pot en position.",
            attention: "Prépare déjà ton plan si un reg agressif en blind te 3-bet : en position, `AQo` a une défense confortable (call ou 4-bet selon son 3-bet %).",
            pourquoi: "Au BTN, ta range d'open offsuit commence à `A5o+` (`Ch. 2, section 8`) et tu utilises une seule taille d'open par position (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Open Raise à 4 bb pour protéger AQ",
            verdict: "warn",
            bien: "Tu prends l'initiative agressivement et isoles souvent la BB.",
            attention: "Changer ta taille d'open selon la force de ta main te rend lisible online et te coûte plus cher quand tu te fais 3-bet.",
            pourquoi: "La règle online est une taille unique (2 à 2,5 bb au BTN) pour toute ta range (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, section 5"
          },
          {
            label: "Limp 1 bb pour piéger les blinds",
            verdict: "bad",
            bien: "Tu investis le minimum preflop et gardes un petit pot.",
            attention: "Tu renonces à l'initiative, à la fold equity et tu laisses la SB et la BB voir un flop gratuit avec des mains qui peuvent te craquer.",
            pourquoi: "Jamais d'open-limp (sauf stratégie dédiée SB vs BB) : `A♠ Q♦` veut bâtir un pot en position (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `Q♣ 8♠ 4♦` (sec). La BB checke. Tu as top pair top kicker (Catégorie 1) en position. Quelle action ?",
        table: {
          heroPos: "BTN", heroHand: ["A♠", "Q♦"], heroStack: "97,5 bb", pot: "5,5 bb", spr: "17,7", street: "FLOP · SRP IP",
          board: { flop: ["Q♣", "8♠", "4♦"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Passif micros", stack: "97,5 bb", bet: "Check" }
          }
        },
        recap: "Flop Q♣ 8♠ 4♦ : BB check, tu c-bet 3 bb (~55 %), BB call (pot 11,5 bb · reste 94,5 bb).",
        options: [
          {
            label: "C-bet 33 à 55 % (2 à 3 bb)",
            verdict: "best",
            bien: "Tu prends de la value dès le flop contre tous ses `Qx` dominés, `8x`, `99–TT` et gutshots, sans chasser sa range de call.",
            attention: "Sur un board très sec, évite de dépasser 60 % avec une simple top pair pour ne pas faire folder ses paires moyennes (`8x`, `77`).",
            pourquoi: "Catégorie 1 sur board sec IP (`Ch. 4, sections 6, 12 et 13`) : aux micros, fastplay tes bonnes mains (environ 50–60 % selon BlackRain, 33–50 % en théorie).",
            ref: "Ch. 4 · Flop, sections 6, 12 et 13"
          },
          {
            label: "Check-back pour slowplay sur board sec",
            verdict: "bad",
            bien: "Tu protèges légèrement ta range de check-back si tu affrontais un reg agressif.",
            attention: "Aux micros, un joueur passif va rarement bluffer la turn à ta place : tu perds une street entière de value et offres une turn gratuite à ses overcards/backdoors.",
            pourquoi: "Aux micros, on ne slowplay que quads ou mieux quand on a l'initiative (`Ch. 4, section 13` : *make fastplay the new slowplay*).",
            ref: "Ch. 4 · Flop, section 13"
          },
          {
            label: "Overbet 125 % (7 bb)",
            verdict: "warn",
            bien: "Tu mets une grosse pression sur ses paires faibles et nies toute son equity.",
            attention: "Trop gros pour une simple top pair : tu fais folder les mains pires qui t'auraient payé (`8x`, `QT`, `Q9`) et tu t'isoles contre le haut de sa range.",
            pourquoi: "Une main de value solide mais battable préfère une taille petite à moyenne sur board sec (`Ch. 3, section 13` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 13 · Ch. 4, sec. 6"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `J♥`. Des tirages quinte (`KT`, `T9`) et deux paires (`QJ`, `J8`) s'ouvrent. La BB checke encore. Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♠", "Q♦"], heroStack: "94,5 bb", pot: "11,5 bb", street: "TURN · IP",
          board: { flop: ["Q♣", "8♠", "4♦"], turn: "J♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Passif micros", stack: "94,5 bb", bet: "Check" }
          }
        },
        recap: "Turn J♥ : BB check, tu 2e barrel 7,5 bb (66 %), BB call (pot 26,5 bb · reste 87 bb).",
        options: [
          {
            label: "2e barrel 66 % (7,5 bb)",
            verdict: "best",
            bien: "Value + protection idéale : tu fais payer tous ses `Qx` moins bons (`KQ`, `QT`, `Q9`), `Jx` (`KJ`, `JT`) et tirages quinte (`KT`, `T9`) au mauvais prix.",
            attention: "Si la BB passif te check-raise dès cette turn, méfie-toi immédiatement de `QJ`, `J8` ou `T9` : réévalue ton TPTK.",
            pourquoi: "Avec TPTK vulnérable sur un board à draws, **bet la turn par défaut** (`Ch. 4, section 4` : *Optimizing AK* qualifie le check turn de désastre ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 4 · Flop, section 4 (source PDF, à valider Ch. 5)"
          },
          {
            label: "Check-back pour contrôler le pot",
            verdict: "warn",
            bien: "Tu gardes le pot petit si la BB a touché deux paires (`QJ`, `J8`) ou `T9`.",
            attention: "Tu laisses une carte gratuite à tous ses tirages quinte (`KT`, `T9`) et tu manques une grosse street de value contre `Qx` et `Jx`.",
            pourquoi: "Checker TPTK à la turn ne se garde que contre un vilain agressif qui va bluffer gros la river — pas contre un passif des micros (`Ch. 4, section 4`).",
            ref: "Ch. 4 · Flop, section 4"
          },
          {
            label: "Petit bet 25 % (3 bb)",
            verdict: "warn",
            bien: "Tu prends un peu de value mince contre `8x` et `Jx`.",
            attention: "Tu donnes des cotes directes trop généreuses (17 % requis) à ses gutshots et open-ended (`KT`, `T9`) et perds de la value sur `Qx`.",
            pourquoi: "Quand le board devient plus dynamique à la turn, une taille moyenne à forte protège et valorise mieux TPTK (`principe Ch. 3, section 6` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3 · Postflop, section 6 (à valider Ch. 5)"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `3♣` (brique). La BB checke ; tu fais un value bet de 15 bb (~56 %)... et la BB (profil passif des micros) te **check-raise à 48 bb** ! Tu dois ajouter 33 bb dans un pot de 89,5 bb.",
        table: {
          heroPos: "BTN", heroHand: ["A♠", "Q♦"], heroStack: "72 bb", heroBet: "Bet 15 bb", pot: "89,5 bb", street: "RIVER · CHECK-RAISÉ",
          board: { flop: ["Q♣", "8♠", "4♦"], turn: "J♥", river: "3♣" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Passif micros", stack: "39 bb", bet: "Check-raise 48 bb" }
          }
        },
        recap: "River 3♣ : tu value bet 15 bb, BB passif check-raise à 48 bb → fold discipliné.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Excellente discipline : tu évites un call perdant de 33 bb face à une ligne massivement orientée value aux micros.",
            attention: "Contre un maniaque capable de check-raise river ses `KT` ratés, le spot changerait — mais sans read précis contre un passif, overfold est l'exploit gagnant.",
            pourquoi: "C'est directement ton **Leak #3** : face à un check-raise river d'un joueur passif sans main très forte ni read, sa range est presque toujours `T9`, deux paires (`QJ`, `Q8`, `J8`) ou set (`principe Ch. 3, sections 7 et 10` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, secs. 7 & 10 · Leak #3 (à valider Ch. 6)"
          },
          {
            label: "Call 33 bb « pour voir » : j'ai TPTK",
            verdict: "bad",
            leak: 3,
            bien: "Tu attrapes un rarissime bluff raté (`KT`) si le vilain se met soudainement à sur-bluffer.",
            attention: "Il te faut 27 % d'equity (`33 ÷ 122,5`), mais un passif des micros ne check-raise presque jamais river en bluff après avoir check-call deux streets.",
            pourquoi: "Piège combiné des **Leaks #3 et #5** : aux micros, un gros raise river est massivement de la value. L'overfold est l'exploit rentable (`Ch. 1, section 8` ; `principe Ch. 3, section 10`).",
            ref: "Ch. 1, sec. 8 · Ch. 3, sec. 10 · Leaks #3 & #5"
          },
          {
            label: "3-bet all-in (87 bb)",
            verdict: "bad",
            leak: 3,
            bien: "Tu reprends l'agression maximale sur le papier.",
            attention: "Tu fais folder ses rares bluffs et tu te fais snap-call par 100 % des mains qui te battent (`T9`, sets, deux paires).",
            pourquoi: "Un value raise doit battre plus de 51 % de la range qui te paie (`principe Ch. 3, section 1`). Ici tu es presque toujours derrière quand payé.",
            ref: "Ch. 3 · Postflop, section 1 · Leak #3"
          }
        ]
      }
    ]
  },

  /* === MAIN 2 : CO · Micros 6-max · Face au 3-bet d'un Nit (A♥ J♦) [Leaks #1, #2, #5] === */
  {
    id: "h2",
    orbit: 1,
    pos: "CO",
    title: "CO · Face au 3-bet d'un Nit — Éviter le Leak #1",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♥", "J♦"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Contre un Nit (3-bet ≤ 5 %), `AJo` OOP est dominé par presque toute sa range (`TT+`, `AK`, `AQ`, `AJs`). Folder dès le preflop (Leak #1) t'évite de perdre un gros pot même quand tu flopes top pair !",
    streets: [
      {
        name: "Preflop",
        isGoodFold: true,
        goodFold: true,
        continueIfCall: "Scénario pédagogique : voyons ce qui arrive quand on call quand même ce 3-bet OOP…",
        foldNote: "Scénario pédagogique : voyons ce qui arrive quand on call quand même ce 3-bet OOP…",
        prompt: "Cash 6-max micros, 100 bb. Tu ouvres `A♥ J♦` au CO à 2,5 bb. Le BTN (Nit confirmé, stat de 3-bet : 4 %) te 3-bet à 8 bb. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["A♥", "J♦"], heroStack: "97,5 bb", heroBet: "Open 2,5 bb", pot: "12 bb", street: "PREFLOP · FACE AU 3-BET",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            BTN: { status: "villain", tag: "Nit · 3-bet 4 %", stack: "92 bb", bet: "3-bet 8 bb" },
            SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Preflop (si tu call quand même) : tu paies 5,5 bb OOP contre le Nit (pot 17,5 bb · SPR 5,3).",
        options: [
          {
            label: "Fold (discipline OOP vs Nit)",
            verdict: "best",
            bien: "Tu évites le piège classique du 3-bet pot OOP avec une main offsuit dominée qui perd énormément sur le long terme.",
            attention: "Si le BTN était un LAG à 12 % de 3-bet, `AJo` pourrait entrer en 4-bet bluff ponctuel — mais contre un 4 %, c'est un fold pur sans hésiter.",
            pourquoi: "C'est ton **Leak #1** (`poker.md`) ! Contre un 3-bet ≤ 5 %, sa range ressemble à `TT+`, `AK`, `AQ`, `AJs`, `KQs`. Hors position face à un 3-bet, c'est 4-bet ou fold sauf ta courte liste de calls (`Ch. 2, sections 19 et 20`).",
            ref: "Ch. 2 · Preflop, sections 19 et 20 · Leak #1"
          },
          {
            label: "Call 5,5 bb pour voir le flop",
            verdict: "bad",
            leak: 1,
            bien: "Tu gardes `AJo` en jeu si tu flopes deux paires ou trips.",
            attention: "Hors position contre un Nit, même quand tu touches un As ou un Valet, tu es très souvent dominé par `AK`, `AQ`, `AA`, `KK`, `QQ`, `JJ` (reverse implied odds énormes).",
            pourquoi: "Exactement ton **Leak #1** : `AJo` au CO face au 3-bet est 4-bet ou fold sur la chart, jamais call — et contre un Nit à 4 %, aucun 4-bet bluff (`Ch. 2, sections 19 et 20`).",
            ref: "Ch. 2 · Preflop, sections 19 et 20 · Leak #1"
          },
          {
            label: "4-bet bluff à 21 bb",
            verdict: "bad",
            bien: "Tu bloques un As et un Valet.",
            attention: "Un Nit à 4 % de 3-bet ne folde presque pas aux 4-bets : tu t'empales sur `QQ+` et `AK` en engageant 21 % de ton stack.",
            pourquoi: "Jamais de 4-bet bluff contre un Nit ou un récréatif ; réserve-les aux regs qui 3-bettent large (`Ch. 2, sections 19 et 22`).",
            ref: "Ch. 2 · Preflop, sections 19 et 22"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Tu as callé quand même… Flop `J♠ 9♦ 5♣`. Tu touches top pair top kicker OOP, tu checkes et le Nit c-bet 6 bb (~34 % pot). Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["A♥", "J♦"], heroStack: "92 bb", heroBet: "Check", pot: "17,5 bb", spr: "5,3", street: "FLOP · 3-BET POT OOP",
          board: { flop: ["J♠", "9♦", "5♣"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" },
            BTN: { status: "villain", tag: "Nit · 3-bet 4 %", stack: "86 bb", bet: "C-bet 6 bb" }
          }
        },
        recap: "Flop J♠ 9♦ 5♣ : BTN c-bet 6 bb (1/3 pot), tu check-call (pot 29,5 bb · reste 86 bb).",
        options: [
          {
            label: "Check-call 6 bb",
            verdict: "best",
            bien: "Face à un petit c-bet (1/3 pot = 20 % d'equity requise), tu bats encore `AK`, `AQ`, `TT` et `KQs` qui c-bettent ce flop sec.",
            attention: "Reste prêt à abandonner sur une turn dangereuse ou un gros 2e barrel : c'est justement pour éviter ce spot inconfortable OOP qu'on foldait preflop.",
            pourquoi: "Une fois au flop en 3-bet pot, top pair face à 1/3 pot reste un check-call (Catégorie 2 contre une range serrée ; `Ch. 4, sections 1 et 25`).",
            ref: "Ch. 4 · Flop, sections 1 et 25"
          },
          {
            label: "Check-raise à 16 bb (~2,7x) pour value",
            verdict: "bad",
            leak: 4,
            bien: "Tu reprends l'initiative et nies l'equity de ses overcards.",
            attention: "Tu fais folder toutes les mains que tu bats (`AK`, `AQ`, `TT`, `KQs`) et tu t'isoles uniquement contre `AA`, `KK`, `QQ`, `JJ`.",
            pourquoi: "En 3-bet pot contre un Nit, `AJ` ne bat pas 51 % de la range qui continue face à un check-raise (`Ch. 3, section 1` ; **Leak #4**).",
            ref: "Ch. 3 · Postflop, section 1 · Leak #4"
          },
          {
            label: "Check-fold dès le flop",
            verdict: "warn",
            bien: "Tu coupes tes pertes immédiatement.",
            attention: "Un peu trop serré face à 1/3 pot seulement : le Nit c-bet aussi ses `AK`, `AQ` et `TT` ici.",
            pourquoi: "Sur un petit c-bet (20 % requis), tu as encore assez d'equity contre le bas de sa range de c-bet (`Ch. 1, section 5` ; `Ch. 4, section 25`).",
            ref: "Ch. 1, sec. 5 · Ch. 4, sec. 25"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `K♣` ! Cette carte complète `KK` (set) et donne top pair à `AK` et `KQs`. Tu checkes OOP et le Nit envoie un gros 2e barrel de 20 bb (~68 % pot). Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["A♥", "J♦"], heroStack: "86 bb", heroBet: "Check", pot: "29,5 bb", street: "TURN · 3-BET POT OOP",
          board: { flop: ["J♠", "9♦", "5♣"], turn: "K♣" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" },
            BTN: { status: "villain", tag: "Nit · 3-bet 4 %", stack: "66 bb", bet: "2e barrel 20 bb" }
          }
        },
        recap: "Turn K♣ : BTN Nit 2e barrel 20 bb (68 %) → fold discipliné.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Tu arrêtes l'hémorragie au bon moment et tu vois concrètement combien le call preflop OOP t'a coûté (14 bb perdus même en touchant top pair !).",
            attention: "Retiens surtout la leçon preflop : quand tu te retrouves coincé OOP dès le premier gros barrel, c'est souvent le signe d'un call trop large preflop.",
            pourquoi: "Sur le `K♣`, le Nit te bat avec `AA`, `KK`, `QQ`, `JJ`, `AK`, `KQs` (`principe Ch. 3, sections 14 et 16` ; *source PDF, à valider Ch. 5*). Reclasse toujours à chaque street !",
            ref: "Ch. 3, secs. 14 & 16 (source PDF, à valider Ch. 5)"
          },
          {
            label: "Call 20 bb « pour voir la river »",
            verdict: "bad",
            leak: 5,
            bien: "Tu gardes 2 à 5 outs si le vilain n'a pas déjà `AA`, `KK` ou `AK`.",
            attention: "Il te faut ~29 % d'equity (`20 ÷ 69,5`), alors que tes rares outs sont souvent dead ou te coûteront encore plus cher river.",
            pourquoi: "Tombe pile dans tes **Leaks #2 et #5** (call trop large / call « pour voir ») contre un profil serré qui ne bluffe presque jamais ce spot (`principe Ch. 3, section 10`).",
            ref: "Ch. 3 · Postflop, section 10 · Leaks #2 & #5"
          },
          {
            label: "Check-raise all-in (86 bb) en bluff",
            verdict: "bad",
            leak: 4,
            bien: "Tu mets tout son stack sous pression en représentant `JJ` ou `QT`.",
            attention: "Le Nit ne foldera jamais `AA`, `KK`, `AK` ou `JJ` ici : tu brûles 86 bb contre une range ultra-forte.",
            pourquoi: "Ne bluffe pas un adversaire qui a une range très forte et qui ne folde pas (`Ch. 3, section 5` ; **Leak #4**).",
            ref: "Ch. 3 · Postflop, section 5 · Leak #4"
          }
        ]
      }
    ]
  },

  /* === MAIN 3 : HJ · Live $1/$2 · Multiway & Calling Station (K♦ Q♦) [Leak #3 ref] === */
  {
    id: "h3",
    orbit: 1,
    pos: "HJ",
    title: "HJ · Live $1/$2 — Iso-raise & Value max vs Calling Station",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["K♦", "Q♦"],
    cats: ["live", "leaks"],
    leaks: true,
    lesson: "Contre une calling station en live $1/$2 : iso-raise gros preflop (6 bb), value bet dès le flop même en multiway, puis mise très gros (75–80 %+) turn et river sur les briques — zéro bluff, 100 % value !",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). Un joueur récréatif (Calling Station) limp en EP (`LJ`, 1 bb / `$2`) sur une table loose. Tu es au HJ avec `K♦ Q♦`. Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["K♦", "Q♦"], heroStack: "100 bb ($200)", pot: "2,5 bb ($5)", street: "PREFLOP · LIVE $1/$2",
          seats: {
            LJ: { status: "villain", tag: "Calling Station", stack: "99 bb", bet: "Limp 1 bb ($2)" },
            CO: { status: "wait" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "Récréatif", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu iso-raise à 6 bb ($12), BB et LJ (Station) callent (pot 3-way 18,5 bb / $37 · SPR 5,1).",
        options: [
          {
            label: "Iso-raise à 6 bb ($12)",
            verdict: "best",
            bien: "Taille idéale en live `$1/$2` contre un limper sur table loose : tu bâtis un pot avec une main qui domine sa range de limp-call et tu limites le nombre de callers.",
            attention: "Si la table paie encore 4-way à `$12`, n'hésite pas à monter à `$15` (7,5 bb) aux mains suivantes avec ta range de value.",
            pourquoi: "L'iso-raise est ton arme principale contre les limpers (`Ch. 2, sections 5 et 6`) : en live, 3–4x de base + 1–2 bb par limper / table loose pour viser 1 ou 2 callers.",
            ref: "Ch. 2 · Preflop, sections 5 et 6"
          },
          {
            label: "Overlimp 1 bb ($2) pour voir le flop pas cher",
            verdict: "bad",
            bien: "Tu gardes un risque minimal preflop.",
            attention: "Tu laisses toute la table entrer gratuitement et tu perds énormément de value avec une main premium suited.",
            pourquoi: "Avant d'overlimper, question #1 (`Ch. 2, section 6`) : un iso-raise rapporterait-il plus ? Avec `K♦ Q♦`, oui sans hésiter !",
            ref: "Ch. 2 · Preflop, section 6"
          },
          {
            label: "Mini-raise à 2,5 bb ($5)",
            verdict: "warn",
            bien: "Tu prends l'initiative et bâtis un petit pot.",
            attention: "En live `$1/$2`, `$5` ne fait folder personne : tu te retrouves souvent 5-way au flop où `KQs` perd sa domination.",
            pourquoi: "En live, si trop de joueurs paient ton raise, c'est que tu n'as pas raisé assez gros (`Ch. 2, sections 5 et 6`).",
            ref: "Ch. 2 · Preflop, sections 5 et 6"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Pot 3-way (`18,5 bb` / `$37`) : BB et LJ (Calling Station) checkent sur `K♣ 9♠ 5♦`. Tu as top pair très bon kicker + backdoor flush. Quelle action ?",
        table: {
          heroPos: "HJ", heroHand: ["K♦", "Q♦"], heroStack: "94 bb ($188)", pot: "18,5 bb ($37)", spr: "5,1", street: "FLOP · 3-WAY LIVE",
          board: { flop: ["K♣", "9♠", "5♦"] },
          seats: {
            LJ: { status: "villain", tag: "Calling Station", stack: "94 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Récréatif", stack: "94 bb", bet: "Check" }
          }
        },
        recap: "Flop K♣ 9♠ 5♦ : tu bet 11 bb ($22), BB folde, LJ Station call seul (pot 40,5 bb / $81 · reste 83 bb).",
        options: [
          {
            label: "Value bet ~60 % (11 bb / $22)",
            verdict: "best",
            bien: "Tu extrais tout de suite de la value sur tous leurs `Kx` dominés (`KJ`, `KT`, `K8`, `K7`), leurs `9x` et leurs paires moyennes.",
            attention: "Si l'un des deux joueurs passifs te check-raise ce flop sec, allume tout de suite le voyant rouge (set ou deux paires, Leak #3).",
            pourquoi: "Aux micros/live, value bet le flop même en multiway (`Ch. 3, section 22` règle 18 ; `Ch. 4, sections 10 et 13` : pas de slowplay contre des passifs).",
            ref: "Ch. 3, sec. 22 · Ch. 4, secs. 10 et 13"
          },
          {
            label: "Check-back parce que c'est multiway",
            verdict: "bad",
            bien: "Tu évites de faire grossir le pot si quelqu'un a floppé un brelan.",
            attention: "Une calling station en live ne va pas bluffer pour toi : tu abandonnes une énorme street de value sur `K95r`.",
            pourquoi: "En multiway on resserre les bluffs et mains moyennes, pas top pair bon kicker sur board sec contre une calling station (`Ch. 4, sections 10 et 13`).",
            ref: "Ch. 4 · Flop, sections 10 et 13"
          },
          {
            label: "Petit bet 25 % (4,5 bb / $9)",
            verdict: "warn",
            bien: "Un petit sizing existe en multiway théorique (`Ch. 3, section 22`).",
            attention: "Contre une calling station en live `$1/$2`, elle paie presque aussi large face à 60 % que face à 25 % : tu laisses beaucoup d'argent sur la table.",
            pourquoi: "Exploit contre qui call trop : grossis tes sizings de value (`Ch. 4, sections 6 et 9`).",
            ref: "Ch. 4 · Flop, sections 6 et 9"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `2♣` (brique totale). La BB a foldé au flop ; tu es heads-up IP contre la Calling Station qui checke. Pot : `40,5 bb` (`$81`), il reste `83 bb` (`$166`). Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["K♦", "Q♦"], heroStack: "83 bb ($166)", pot: "40,5 bb ($81)", street: "TURN · VS STATION",
          board: { flop: ["K♣", "9♠", "5♦"], turn: "2♣" },
          seats: {
            LJ: { status: "villain", tag: "Calling Station", stack: "83 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn 2♣ : tu bet gros 32 bb ($64, ~80 % pot), LJ Station call (pot 104,5 bb / $209 · reste 51 bb / $102).",
        options: [
          {
            label: "Gros value bet 75–80 % (32 bb / $64)",
            verdict: "best",
            bien: "Exploit maximal : une calling station ne lâche ni `KJ`, ni `KT`, ni `K8`, ni `9x` ; tu prépares un shove river facile de ~50 % du pot !",
            attention: "Si par miracle la station te check-raise à la turn, sois prêt à folder proprement (Leak #3) : ce profil ne check-raise presque jamais en bluff.",
            pourquoi: "Exploit exact de ta Bible (`Ch. 4, section 6` ; `principe Ch. 3, section 11`) : contre qui call trop, **80 % et plus avec ta value**, zéro bluff (*source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, sec. 11 · Ch. 4, secs. 6 et 9 (à valider Ch. 5)"
          },
          {
            label: "Petit bet 33 % (13 bb / $26)",
            verdict: "warn",
            bien: "Tu te fais payer très souvent, même par une petite paire.",
            attention: "Contre une station, tu coupes ton propre gain par deux alors qu'elle paierait aussi 75–80 %.",
            pourquoi: "Plus il call, plus tu bet gros avec ta value (`Ch. 4, section 9`).",
            ref: "Ch. 4 · Flop, section 9"
          },
          {
            label: "Check-back pour contrôler le pot",
            verdict: "bad",
            bien: "Tu limites le pot contre un rare brelan slowplayé.",
            attention: "Tu renonces à la street la plus rentable de toute la main contre une calling station.",
            pourquoi: "Contre une calling station, 100 % value : ne ralentis jamais sur une brique avec TPGK (`principe Ch. 3, sections 1 et 11`).",
            ref: "Ch. 3 · Postflop, sections 1 et 11"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `7♠` (brique). La Calling Station checke encore. Le pot fait `104,5 bb` (`$209`) et il reste exactement `51 bb` (`$102`, soit ~49 % du pot) derrière ! Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["K♦", "Q♦"], heroStack: "51 bb ($102)", pot: "104,5 bb ($209)", street: "RIVER · DEMI-POT DERRIÈRE",
          board: { flop: ["K♣", "9♠", "5♦"], turn: "2♣", river: "7♠" },
          seats: {
            LJ: { status: "villain", tag: "Calling Station", stack: "51 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "River 7♠ : demi-pot derrière contre la station → value shove all-in (51 bb / $102).",
        options: [
          {
            label: "Value bet all-in (51 bb / $102 — ~49 % pot)",
            verdict: "best",
            bien: "Value shove évident : il ne reste qu'un demi-pot et la calling station paiera tous ses `Kx` dominés (`KJ`, `KT`, `K8`, `K6`, `K4`).",
            attention: "Tu te heurteras parfois à `K7` qui a amélioré river, mais c'est largement compensé par la masse de `Kx` faibles qu'il paie.",
            pourquoi: "Tu bats bien plus de 51 % de sa range de call (`principe Ch. 3, section 1`) et avec un demi-pot derrière on met tout (`Ch. 4, section 6` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, sec. 1 · Ch. 4, sec. 6 (à valider Ch. 6)"
          },
          {
            label: "Check-back de peur qu'il ait K7 ou un set",
            verdict: "bad",
            bien: "Tu vas au showdown gratuitement sans risque de mauvaise surprise.",
            attention: "Tu laisses 51 bb (`$102`) de pure value sur la table contre un joueur qui call beaucoup trop.",
            pourquoi: "C'est exactement contre les calling stations que les 3 streets de value financent ton winrate en live `$1/$2` (`principe Ch. 3, sections 1 et 11`).",
            ref: "Ch. 3 · Postflop, sections 1 et 11"
          },
          {
            label: "Bet 15 bb ($30) pour garder 36 bb en réserve",
            verdict: "warn",
            bien: "Tu prends un peu de value et gardes un semblant de tapis.",
            attention: "Laisser 36 bb derrière dans un pot de 134 bb ne te sauve pas d'un check-raise et divise par trois ton gain quand il a `KT`/`K8`.",
            pourquoi: "Avec un demi-pot ou moins derrière en value pure, all-in plutôt qu'un micro-bet (`Ch. 3, section 20` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, sec. 6"
          }
        ]
      }
    ]
  },

  /* === MAIN 4 : LJ · Micros 6-max · 3-Bet Pot & NFD (A♠ K♠) === */
  {
    id: "h4",
    orbit: 1,
    pos: "LJ",
    title: "LJ · 3-Bet Pot OOP, Nut Flush Draw & Showdown Value",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♠", "K♠"],
    cats: ["micros"],
    leaks: false,
    lesson: "Flat `AKs` contre un 3-bet serré (choix Splitsuit), check-call le nut flush draw OOP en 3-bet pot, call la turn quand tes 12 outs aux nuts couvrent les pot odds (26,1 % > 24,8 %), et ne transforme pas ton As-Roi en bluff river quand tu bloques ses tirages ratés !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tu ouvres `A♠ K♠` au LJ (2,5 bb), le BTN (reg standard) te 3-bet à 7,5 bb. Quelle est la ligne privilégiée par Philip (Splitsuit) dans ta Bible ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "K♠"], heroStack: "97,5 bb", heroBet: "Open 2,5 bb", pot: "11,5 bb", street: "PREFLOP · FACE AU 3-BET",
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "92,5 bb", bet: "3-bet 7,5 bb" },
            SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Preflop : tu call le 3-bet 7,5 bb OOP avec AKs (pot 16,5 bb · SPR 5,6).",
        options: [
          {
            label: "Call 5 bb (flat AKs)",
            verdict: "best",
            bien: "`AKs` joue superbement postflop (nut flush + top pair) et garde tous les bluffs et mains dominées du BTN dans le pot.",
            attention: "Tu joueras le 3-bet pot OOP : garde un plan clair au flop pour ne pas t'emballer quand tu rates.",
            pourquoi: "**Choix de Philip** (`Ch. 2, section 20`, *Optimizing AK*) : face à un 3-bet contre ton open EP/MP, flat plutôt `AKs` et réserve plus souvent le 4-bet à `AKo`.",
            ref: "Ch. 2 · Preflop, section 20"
          },
          {
            label: "4-bet à 20 bb",
            verdict: "warn",
            bien: "C'est l'action pure de la chart Upswing contre un reg qui 3-bet large au BTN (`Ch. 2, section 20`).",
            attention: "Contre le pool micros qui 3-bet plutôt serré face au LJ, un 4-bet t'isole trop souvent contre `QQ+` et `AK`.",
            pourquoi: "La chart Upswing 4-bet `AKs`, mais Philip a tranché pour Splitsuit d'abord aux micros (`Ch. 2, section 20`).",
            ref: "Ch. 2 · Preflop, section 20"
          },
          {
            label: "Fold",
            verdict: "bad",
            bien: "Tu évites un 3-bet pot hors position.",
            attention: "Tu jettes une des 4 meilleures mains du poker face à un 3-bet normal du BTN.",
            pourquoi: "`AKs` ne se folde jamais face à un 3-bet standard à 100 bb (`Ch. 2, section 20`).",
            ref: "Ch. 2 · Preflop, section 20"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `Q♠ 7♠ 3♦`. Tu checkes OOP avec **nut flush draw + 2 overcards** en 3-bet pot. Le BTN c-bet 8 bb (~48 % pot). Que dit *20 Flush Draw Rules* ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "K♠"], heroStack: "92,5 bb", heroBet: "Check", pot: "16,5 bb", spr: "5,6", street: "FLOP · 3-BET POT NFD",
          board: { flop: ["Q♠", "7♠", "3♦"] },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "84,5 bb", bet: "C-bet 8 bb" }
          }
        },
        recap: "Flop Q♠ 7♠ 3♦ : BTN c-bet 8 bb, tu check-call (pot 32,5 bb · reste 84,5 bb).",
        options: [
          {
            label: "Check-call 8 bb",
            verdict: "best",
            bien: "Tu gardes toute ton énorme equity (nut flush draw + 2 overcards) sans risquer de te faire 3-bet shove contre `AA`/`KK`/`QQ`.",
            attention: "Contrairement à un combo draw avec straight draw (où le check-raise s'ouvre), ici ton NFD sans straight draw préfère check-call OOP en 3-bet pot.",
            pourquoi: "Règle exacte d'Upswing (*20 Flush Draw Rules*, règles 2 et 6 ; `Ch. 3, sections 17 et 21` ; `Ch. 4, section 19`) : **OOP avec le nut flush draw seul = check-call** par défaut.",
            ref: "Ch. 3, secs. 17 & 21 · Ch. 4, sec. 19"
          },
          {
            label: "Check-raise all-in (92,5 bb)",
            verdict: "warn",
            bien: "Tu as une bonne equity même contre une Dame et tu réalises 100 % de ton equity.",
            attention: "À SPR 5,6, un shove massif fait folder tous ses bluffs et t'isole contre `AA`, `KK`, `QQ` et `AQ` où tu es derrière.",
            pourquoi: "Le nut flush draw en 3-bet pot préfère le check-call au flop pour garder ses cotes et ses bluffs adverses (`Ch. 3, sections 17 et 21`).",
            ref: "Ch. 3 · Postflop, sections 17 et 21"
          },
          {
            label: "Check-fold : il a une Dame ou mieux",
            verdict: "bad",
            bien: "Tu économises 8 bb si tu ne touches jamais rien.",
            attention: "Tu jettes 9 outs de nut flush + des outs d'As/Roi (~40–50 % d'equity) face à un demi-pot (25 % requis) !",
            pourquoi: "Ne folde jamais un flush draw au flop (`Ch. 4, section 19`).",
            ref: "Ch. 4 · Flop, section 19"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `T♣` ! Tu ajoutes un **gutshot à la nut straight** (`J`) : tu as maintenant **12 outs propres aux nuts** (9 piques + 3 Valets ≈ **26,1 %**). Tu checkes, le BTN 2e barrel 16 bb (~50 % pot). Que fais-tu ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "K♠"], heroStack: "84,5 bb", heroBet: "Check", pot: "32,5 bb", street: "TURN · 12 OUTS AUX NUTS",
          board: { flop: ["Q♠", "7♠", "3♦"], turn: "T♣" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "68,5 bb", bet: "2e barrel 16 bb" }
          }
        },
        recap: "Turn T♣ : BTN bet 16 bb (50 %), tu check-call avec 12 outs aux nuts (pot 64,5 bb · reste 68,5 bb).",
        options: [
          {
            label: "Check-call 16 bb",
            verdict: "best",
            bien: "Mathématiquement limpide : 12 outs aux nuts (`12 ÷ 46 = 26,1 %`) couvrent déjà les **24,8 %** de pot odds directes (`16 ÷ 64,5`), plus tes implied odds à la river !",
            attention: "Si tu rates la river, n'invente pas un bluff héroïque OOP : accepte de checker avec ta showdown value d'As-Roi.",
            pourquoi: "`Ch. 1, sections 3, 5 et 6` + `Ch. 3, section 21` (règle 8) : tes pot odds directes suffisent déjà, et toucher une nut flush ou nut straight peut encore te rapporter de la value river.",
            ref: "Ch. 1, secs. 3, 5 & 6 · Ch. 3, sec. 21"
          },
          {
            label: "Fold : deux barrels en 3-bet pot, c'est trop fort",
            verdict: "bad",
            bien: "Tu économises 16 bb les 3 fois sur 4 où tu rates.",
            attention: "Tu jettes un call mathématiquement rentable même contre les nuts de l'adversaire (26,1 % > 24,8 %, sans même compter les implied odds ni les outs d'As/Roi) !",
            pourquoi: "Compare toujours ton equity aux pot odds (`16 ÷ (32,5 + 16 + 16) = 24,8 %`, `Ch. 1, section 5`).",
            ref: "Ch. 1 · Fondations, sections 3 et 5"
          },
          {
            label: "Check-raise all-in (84,5 bb)",
            verdict: "warn",
            bien: "Tu mets de la pression sur `AQ` / `KQ` et réalises toute ton equity.",
            attention: "Contre un 2e barrel en 3-bet pot, la fold equity est faible contre `AA`, `KK`, `QQ`, `TT`, `AQ` : le call réalise tes 12 outs sans risquer 68,5 bb de plus.",
            pourquoi: "Quand tu as les pot odds directes avec un draw aux nuts et peu de fold equity, le call est supérieur (`principe Ch. 1, section 5` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 1, sec. 5 (source PDF, à valider Ch. 5)"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `2♦` (brique). Tous les tirages ont raté. Il te reste `A♠ K♠` (meilleur As-high) OOP dans un pot de 64,5 bb. Que fais-tu ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "K♠"], heroStack: "68,5 bb", pot: "64,5 bb", street: "RIVER · TIRAGE RATÉ",
          board: { flop: ["Q♠", "7♠", "3♦"], turn: "T♣", river: "2♦" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "68,5 bb" }
          }
        },
        recap: "River 2♦ : tirage raté → check avec showdown value (As-Roi hauteur).",
        options: [
          {
            label: "Check (showdown value, prêt à fold sur gros bet)",
            verdict: "best",
            bien: "Tu bats tous ses tirages ratés (`KJ`, `AJ`, `JT`, `98s`, petits piques) qui peuvent checker derrière au showdown, sans risquer 45–68 bb dans un mauvais bluff.",
            attention: "Tu perds contre toutes ses paires (`Q`, `T`, `AA`, `KK`), mais ne cède pas au tilt de vouloir « arracher » le pot OOP avec les mauvais blockers.",
            pourquoi: "Double règle de ta Bible (`Ch. 1, section 7` ; `principe Ch. 3, sections 4 et 11`) : ne bluffe pas une main avec **showdown value**, surtout quand tes `A♠ K♠` **bloquent sa range de fold** (ses flush draws ratés à pique !).",
            ref: "Ch. 1, sec. 7 · Ch. 3, secs. 4 & 11 (à valider Ch. 6)"
          },
          {
            label: "Donk bet bluff 66 % (42 bb)",
            verdict: "bad",
            bien: "Tu essaies de faire folder une paire de Dix ou une Dame faible.",
            attention: "Tu transformes le meilleur As-high en bluff alors que `A♠ K♠` bloque les piques ratés que le vilain aurait foldés !",
            pourquoi: "En bluff à la river, il faut zéro showdown value et bloquer sa range de **call**, pas sa range de **fold** (`Ch. 1, section 7` ; `principe Ch. 3, sections 4 et 11`).",
            ref: "Ch. 1, sec. 7 · Ch. 3, secs. 4 et 11"
          },
          {
            label: "Donk shove all-in (68,5 bb)",
            verdict: "bad",
            bien: "Tu maximises la fold equity brute face à des mains moyennes.",
            attention: "Risque énorme (68,5 bb) avec les pires blockers possibles (`A♠ K♠` retire ses draws ratés à pique) tout en détruisant ta showdown value.",
            pourquoi: "Mauvais candidat de bluff river selon les règles de showdown value et blockers (`Ch. 1, section 7` ; `principe Ch. 3, section 4`).",
            ref: "Ch. 1, sec. 7 · Ch. 3, sec. 4"
          }
        ]
      }
    ]
  },

  /* === MAIN 5 : BB · Micros 6-max · Défense BB & Combo Draw OOP (8♥ 7♥) === */
  {
    id: "h5",
    orbit: 1,
    pos: "BB",
    title: "BB · Défense BB & Monster Combo Draw OOP",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["8♥", "7♥"],
    cats: ["micros"],
    leaks: false,
    lesson: "Sur un board bas qui avantage la BB (`9 6 2`), un monster combo draw (15 outs ≈ 54 %) se joue agressivement en check-raise au flop, puis continue la pression à la turn sur une scare card avant de value bet la couleur à la river.",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le BTN (reg) ouvre à 2,5 bb, la SB folde. Tu es à la BB avec `8♥ 7♥`. Quelle action ?",
        table: {
          heroPos: "BB", heroHand: ["8♥", "7♥"], heroStack: "99 bb", heroBet: "BB 1 bb", heroBetKind: "blind", pot: "4 bb", street: "PREFLOP · DÉFENSE BB",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "97,5 bb", bet: "Open 2,5 bb" },
            SB: { status: "fold" }
          }
        },
        recap: "Preflop : BTN open 2,5 bb, tu défends en BB (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Call 1,5 bb",
            verdict: "best",
            bien: "Excellentes cotes (27 % requis), tu fermes l'action et `87s` réalise très bien son equity contre l'open large du BTN.",
            attention: "Tu joueras toute la main OOP : appuie-toi sur les boards bas/connectés où tu as l'avantage de nuts et reste discipliné quand tu rates.",
            pourquoi: "En BB contre un open 2,5 bb du BTN, on défend environ 44 % des mains (`Ch. 2, section 10`). `87s` est un call de base solide (mixte avec le 3-bet sur la chart).",
            ref: "Ch. 2 · Preflop, sections 10 et 16"
          },
          {
            label: "3-bet à 11 bb",
            verdict: "warn",
            bien: "La chart Upswing inclut `87s` en semi-bluff mixte BB vs BTN (`Ch. 2, section 16`).",
            attention: "Aux micros, un call simple évite un gros pot OOP à bas SPR où les suited connectors perdent une partie de leurs implied odds (`Ch. 1, section 14`).",
            pourquoi: "Jouable contre un reg qui folde trop aux 3-bets, mais le call reste la ligne de base la plus simple (`Ch. 1, section 14` ; `Ch. 2, section 10`).",
            ref: "Ch. 1, sec. 14 · Ch. 2, secs. 10 & 16"
          },
          {
            label: "Fold",
            verdict: "bad",
            bien: "Tu évites de jouer hors position contre un reg.",
            attention: "Beaucoup trop tight : tu abandonnes une main suited connectée avec d'excellentes pot odds (1,5 bb pour 5,5 bb).",
            pourquoi: "Même les bons joueurs défendent trop serré en BB (`Ch. 2, section 10`) : `87s` ne se folde jamais contre un open 2,5 bb du BTN.",
            ref: "Ch. 2 · Preflop, section 10"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `9♥ 6♣ 2♥`. Tu checkes 100 % en BB, le BTN c-bet 2 bb (~36 % pot). Tu as open-ended + flush draw (**15 outs ≈ 54 %** d'equity) sur un board bas ! Que fais-tu ?",
        table: {
          heroPos: "BB", heroHand: ["8♥", "7♥"], heroStack: "97,5 bb", heroBet: "Check", pot: "5,5 bb", spr: "17,7", street: "FLOP · MONSTER DRAW",
          board: { flop: ["9♥", "6♣", "2♥"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "95,5 bb", bet: "C-bet 2 bb" }
          }
        },
        recap: "Flop 9♥ 6♣ 2♥ : BTN c-bet 2 bb, tu check-raise à 7 bb, BTN call (pot 19,5 bb · reste 90,5 bb).",
        options: [
          {
            label: "Check-raise à 7 bb (~3,5x)",
            verdict: "best",
            bien: "Tu bâtis le pot avec 54 % d'equity, tu profites de la fold equity immédiate et tu équilibres tes sets/deux paires sur un board qui favorise la BB.",
            attention: "Si le BTN te 3-bet au flop, tu es ravi de continuer (même à tapis avec 15 outs), mais prépare aussi ton plan turn si tu ne touches pas.",
            pourquoi: "Sur un board bas (`9 6 2`), la BB check-raise **> 15 %** (`Ch. 4, sections 5 et 26`), et un flush draw combiné à un straight draw est un check-raise prioritaire (*20 Flush Draw Rules*, règle 4 ; `Ch. 3, section 21`).",
            ref: "Ch. 3, sec. 21 · Ch. 4, secs. 5, 8 et 26"
          },
          {
            label: "Check-call 2 bb",
            verdict: "warn",
            bien: "Tu réalises ton equity pour très peu cher sans risquer un 3-bet flop.",
            attention: "Tu laisses le BTN garder le pot petit et contrôler l'action avec ses mains moyennes, tout en perdant toute fold equity.",
            pourquoi: "Un nut flush draw seul se check-call OOP, mais un **combo draw (15 outs)** veut attaquer le flop (`Ch. 3, section 21` ; `Ch. 4, section 26`).",
            ref: "Ch. 3, sec. 21 · Ch. 4, sec. 26"
          },
          {
            label: "Donk bet 4 bb avant son c-bet",
            verdict: "bad",
            bien: "Tu mets de l'argent au milieu dès le flop.",
            attention: "Tu te prives de la fold equity du check-raise sur son c-bet et tu déséquilibres ta range de check en BB.",
            pourquoi: "En SRP heads-up, la BB **checke 100 % du flop** par défaut (`Ch. 4, sections 23 et 24`).",
            ref: "Ch. 4 · Flop, sections 23 et 24"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `K♦`. Tu as toujours **15 outs (~32,6 % sur la river)** et le Roi est une belle scare card pour les `9x` et paires moyennes du BTN. C'est à toi OOP.",
        table: {
          heroPos: "BB", heroHand: ["8♥", "7♥"], heroStack: "90,5 bb", pot: "19,5 bb", street: "TURN · SEMI-BLUFF OOP",
          board: { flop: ["9♥", "6♣", "2♥"], turn: "K♦" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "90,5 bb" }
          }
        },
        recap: "Turn K♦ : tu 2e barrel 13 bb (66 %), BTN call (pot 45,5 bb · reste 77,5 bb).",
        options: [
          {
            label: "2e barrel 66 % (13 bb) en semi-bluff",
            verdict: "best",
            bien: "Tu gardes l'initiative, tu mets une énorme pression sur `9x`, `TT–QQ` et ses floats, tout en conservant 15 outs si payé.",
            attention: "Si le BTN a touché `K9` ou `KQ`, il paiera ou raisera — mais tu gardes ~32,6 % de chances de le craquer à la river.",
            pourquoi: "Avant la river, les meilleurs bluffs sont des semi-bluffs à forte equity qui gagnent de deux façons (`principe Ch. 3, section 3` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3 · Postflop, section 3 (à valider Ch. 5)"
          },
          {
            label: "Check-call pour voir la river pas cher",
            verdict: "warn",
            bien: "Tu limites le coût si tu rates la river.",
            attention: "En checkant après ton check-raise flop, tu abandonnes toute fold equity et laisses le BTN checker derrière ou te mettre un gros bet inconfortable.",
            pourquoi: "Continuer le semi-bluff sur une bonne carte turn garde le double levier (fold equity + 15 outs ; `principe Ch. 3, section 3` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3 · Postflop, section 3 (à valider Ch. 5)"
          },
          {
            label: "Check-fold",
            verdict: "bad",
            bien: "Tu ne mets plus un sou dans le pot.",
            attention: "Tu jettes 32,6 % d'equity brute (15 outs) avec un monster draw !",
            pourquoi: "Même face à un bet demi-pot (25 % requis), un monster draw a largement les cotes directes pour continuer (`Ch. 1, sections 3 et 5`).",
            ref: "Ch. 1 · Fondations, sections 3 et 5"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `4♥` ! Ta **couleur rentre** (`8♥ 7♥`) ! Il reste 77,5 bb dans un pot de 45,5 bb. Quelle taille de value bet OOP ?",
        table: {
          heroPos: "BB", heroHand: ["8♥", "7♥"], heroStack: "77,5 bb", pot: "45,5 bb", street: "RIVER · COULEUR RENTRÉE",
          board: { flop: ["9♥", "6♣", "2♥"], turn: "K♦", river: "4♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BTN: { status: "villain", tag: "Reg", stack: "77,5 bb" }
          }
        },
        recap: "River 4♥ : flush rentrée → value bet 65 % (30 bb).",
        options: [
          {
            label: "Value bet 60 à 75 % (28–34 bb)",
            verdict: "best",
            bien: "Sizing idéal : tu te fais payer par ses `Kx`, deux paires (`K9`, `96`), brelans et rares hero-calls, tout en gardant un bon ratio contre ses flushes supérieures.",
            attention: "Avec une flush hauteur 8, si le reg te shove par-dessus ton value bet, tu devras sérieusement envisager le fold contre des flushes supérieures.",
            pourquoi: "Un value bet bat plus de 51 % de la range qui paie (`principe Ch. 3, section 1`) ; ici `Kx` et deux paires composent une grosse part de ses calls (*source PDF, à valider Ch. 6*).",
            ref: "Ch. 3 · Postflop, section 1 (à valider Ch. 6)"
          },
          {
            label: "Check-call pour le laisser bluffer",
            verdict: "warn",
            bien: "Tu évites de perdre gros contre une flush supérieure (`A♥x♥`, `Q♥x♥`).",
            attention: "La plupart de ses `Kx` et paires vont simplement check-back cette 3e carte à cœur : tu manques une grosse value bet.",
            pourquoi: "Aux micros, check pour piéger fait trop souvent checker le vilain derrière (`Ch. 4, section 13` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 4 · Flop, section 13 (à valider Ch. 6)"
          },
          {
            label: "Overbet all-in (77,5 bb = 170 % pot)",
            verdict: "warn",
            bien: "Tu extrais le maximum si le vilain a un brelan ou `K9` qui ne lâche jamais.",
            attention: "Avec une flush hauteur 8 (non-nut), un overbet 170 % fait folder `Kx` et t'isole surtout contre les couleurs plus hautes (`A♥`, `K♥`, `Q♥`, `J♥`, `T♥`).",
            pourquoi: "Les très gros overbets sont réservés aux mains nutted ; une couleur moyenne préfère un sizing standard (`principe Ch. 3, sections 13 et 19` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, secs. 13 & 19 (à valider Ch. 6)"
          }
        ]
      }
    ]
  },

  /* === MAIN 6 : SB · Micros 6-max · Blind vs Blind & Reclassement (K♣ J♣) [Leaks #2, #5] === */
  {
    id: "h6",
    orbit: 1,
    pos: "SB",
    title: "SB · Blind vs Blind — Reclassement de catégorie sur l'As",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["K♣", "J♣"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Une main de Catégorie 1 au flop (`KJ` sur `J 7 3`) descend en Catégorie 2 quand un As tombe à la turn ! Reclasse à chaque street, contrôle le pot OOP, et sache folder sur deux gros barrels river (Leaks #2 et #5).",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tout le monde folde jusqu'à toi à la SB avec `K♣ J♣`. Quelle taille d'open contre la BB ?",
        table: {
          heroPos: "SB", heroHand: ["K♣", "J♣"], heroStack: "99,5 bb", heroBet: "SB 0,5 bb", heroBetKind: "blind", pot: "1,5 bb", street: "PREFLOP · SB VS BB",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "wait", tag: "Reg micros", stack: "99 bb", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 3 bb en SB, BB call (pot 6 bb · SPR 16,2).",
        options: [
          {
            label: "Open Raise à 3 bb",
            verdict: "best",
            bien: "Sizing standard de ta Bible en SB vs BB : plus gros qu'au BTN pour compenser le fait que tu joueras toute la main OOP.",
            attention: "Si la BB te 3-bet, garde la chart SB vs BB en tête : `KJs` est suffisamment fort pour défendre, sans sur-jouer OOP.",
            pourquoi: "En SB contre la BB, ton open par défaut est **3 bb** (`Ch. 2, sections 5, 8 et 9`).",
            ref: "Ch. 2 · Preflop, sections 5, 8 et 9"
          },
          {
            label: "Open Raise à 2 bb",
            verdict: "warn",
            bien: "Tu risques moins si la BB te 3-bet.",
            attention: "Tu donnes d'excellentes pot odds à la BB (22 % requis), qui défendra trop large en position sur toi.",
            pourquoi: "Plus la SB ouvre petit, plus la BB défend large en position (`Ch. 2, sections 9 et 10`).",
            ref: "Ch. 2 · Preflop, sections 9 et 10"
          },
          {
            label: "Limp 0,5 bb",
            verdict: "warn",
            bien: "Les stratégies avancées de solveur intègrent des limps en SB (`Ch. 2, section 9`).",
            attention: "Ta stratégie actuelle est raise-only, et `KJs` est de toute façon une main forte qu'on veut raiser pour value.",
            pourquoi: "Garde la stratégie simple raise 3x avec tes bonnes mains en SB (`Ch. 2, section 9`).",
            ref: "Ch. 2 · Preflop, section 9"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `J♦ 7♣ 3♠` (sec). Tu as top pair bon kicker + backdoor flush (Catégorie 1) OOP en guerre des blinds. Quelle action ?",
        table: {
          heroPos: "SB", heroHand: ["K♣", "J♣"], heroStack: "97 bb", pot: "6 bb", spr: "16,2", street: "FLOP · SB VS BB OOP",
          board: { flop: ["J♦", "7♣", "3♠"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg micros", stack: "97 bb" }
          }
        },
        recap: "Flop J♦ 7♣ 3♠ : tu c-bet 3 bb (50 %), BB call (pot 12 bb · reste 94 bb).",
        options: [
          {
            label: "C-bet 33 à 50 % (2 à 3 bb)",
            verdict: "best",
            bien: "Tu extrais de la value sur tous ses `Jx` dominés, `7x`, `3x`, paires moyennes et backdoors sur ce board sec.",
            attention: "Tu es OOP : si une overcard (`A` ou `Q`) tombe à la turn, sois prêt à ralentir plutôt que de 2e barrel en pilote automatique.",
            pourquoi: "Sur un board sec (`J 7 3`), le preflop raiser OOP c-bet 1/3 à 1/2 pot, et aux micros on bet ses C1 (`Ch. 4, sections 6, 18 et 19`).",
            ref: "Ch. 4 · Flop, sections 6, 18 et 19"
          },
          {
            label: "Check-fold",
            verdict: "bad",
            bien: "Tu ne risques plus rien dans un pot OOP.",
            attention: "Impossible de check-fold top pair bon kicker en blind vs blind sur un board sec !",
            pourquoi: "En guerre des blinds, `KJ` sur `J 7 3` est une Catégorie 1 solide (`Ch. 3, section 15`).",
            ref: "Ch. 3 · Postflop, section 15"
          },
          {
            label: "Overbet 150 % (9 bb)",
            verdict: "warn",
            bien: "Tu refuses toute equity aux overcards.",
            attention: "Tu chasses `7x`, `3x` et les paires moyennes qui auraient payé 33–50 %, et tu t'isoles contre sets/deux paires.",
            pourquoi: "Une paire sur board sec préfère un petit à moyen sizing (`Ch. 3, section 13` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 13 · Ch. 4, sec. 6"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `A♥` ! L'As frappe la range de call de la BB (`A7`, `A3`, `Ax` backdoor). Comment reclasses-tu `K♣ J♣` OOP ?",
        table: {
          heroPos: "SB", heroHand: ["K♣", "J♣"], heroStack: "94 bb", pot: "12 bb", street: "TURN · AS SUR LE BOARD",
          board: { flop: ["J♦", "7♣", "3♠"], turn: "A♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg micros", stack: "94 bb" }
          }
        },
        recap: "Turn A♥ : tu check (C2), BB bet 6 bb (50 %), tu check-call (pot 24 bb · reste 88 bb).",
        options: [
          {
            label: "Check (reclassement C1 → C2, check-call un bet moyen)",
            verdict: "best",
            bien: "Tu contrôles le pot OOP avec une 2e paire qui a de la showdown value et tu laisses la BB bluffer ses tirages (`T9`, `98`, `87`).",
            attention: "Check-call une street reste correct face à 50 % pot, mais ne te sens pas engagé à payer un deuxième gros barrel à la river !",
            pourquoi: "Règle fondamentale (`principe Ch. 3, sections 14 et 16`) : **reclasse à chaque street** ! Sur l'`A♥`, `KJ` descend de Catégorie 1 à Catégorie 2 (trop forte pour folder sur un seul bet, plus assez forte pour value bet OOP ; *à valider Ch. 5*).",
            ref: "Ch. 3 · Postflop, sections 14 et 16 (à valider Ch. 5)"
          },
          {
            label: "2e barrel 75 % (9 bb) pour value",
            verdict: "bad",
            bien: "Tu protèges contre les tirages quinte (`T9`, `98`).",
            attention: "En misant gros sur un As, tu ne te fais plus payer par pire 51 % du temps : ses `Ax` te battent et ses `7x` foldent.",
            pourquoi: "Ce n'est plus un value bet (`principe Ch. 3, section 1`) : tu t'isoles contre les As qui viennent de te passer devant (*source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 1 & 14 (à valider Ch. 5)"
          },
          {
            label: "Check-fold dès que la BB mise",
            verdict: "warn",
            bien: "Tu ne paies jamais un As qui t'a dépassé.",
            attention: "Trop faible dès la turn face à un demi-pot : après ton check, la BB va stab ses tirages (`T9`, `98`, `87`) et quelques bluffs.",
            pourquoi: "Une Catégorie 2 se joue en check-call pour réévaluer à la river (`Ch. 3, section 16`).",
            ref: "Ch. 3 · Postflop, section 16"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `6♦`. Après ton check-call turn, tu checkes encore OOP et la BB (reg micros) envoie un **gros 2e barrel de 18 bb (75 % du pot)** ! Que fais-tu ?",
        table: {
          heroPos: "SB", heroHand: ["K♣", "J♣"], heroStack: "88 bb", heroBet: "Check", pot: "24 bb", street: "RIVER · GROS 2E BARREL",
          board: { flop: ["J♦", "7♣", "3♠"], turn: "A♥", river: "6♦" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg micros", stack: "70 bb", bet: "Bet 18 bb (75 %)" }
          }
        },
        recap: "River 6♦ : BB envoie 18 bb (75 %) → fold discipliné.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Excellente discipline : tu ne paies pas deux gros barrels sur un board A-high avec une simple 2e paire.",
            attention: "Tu laisses parfois passer un bluff (`T9`/`98` raté), mais aux micros ce spot est largement sous-bluffé : accepte de te faire bluffer de temps en temps.",
            pourquoi: "Résister aux **Leaks #2 et #5** ! Aux micros, un gros bet river après un barrel turn sur l'As est massivement `Ax` ou mieux ; l'overfold est correct (`Ch. 1, section 8` ; `principe Ch. 3, section 16` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 1, sec. 8 · Ch. 3, sec. 16 · Leaks #2 & #5"
          },
          {
            label: "Call 18 bb « pour voir s'il bluffe »",
            verdict: "bad",
            leak: 5,
            bien: "Tu attrapes ses rares `T9`/`98` qui 2-barrel bluff la river.",
            attention: "Il te faut 30 % d'equity (`18 ÷ 60`), mais la population micros ne bluffe presque pas assez ce gros sizing river.",
            pourquoi: "Tombe directement dans tes **Leaks #2 et #5** : le MDF théorique (57 %) ne s'applique pas contre une population qui sous-bluffe ses gros bets (`Ch. 1, section 8` ; `principe Ch. 3, section 10`).",
            ref: "Ch. 1, sec. 8 · Ch. 3, sec. 10 · Leaks #2 & #5"
          },
          {
            label: "Check-raise all-in en bluff",
            verdict: "bad",
            bien: "Tu représentes un brelan ou `A6`.",
            attention: "Tu risques 88 bb contre une range très polarisée en value aux micros qui ne foldera presque jamais un As.",
            pourquoi: "Ne transforme pas une 2e paire en bluff river contre un gros bet aux micros (`principe Ch. 3, sections 4 et 5`).",
            ref: "Ch. 3 · Postflop, sections 4 et 5"
          }
        ]
      }
    ]
  },

  /* ===================================================================
     ORBITE 2 (MAINS 7 À 12) : BTN → CO → HJ → LJ → BB → SB
     =================================================================== */

  /* === MAIN 7 : BTN · Micros 6-max · Float IP & Backdoor Nut Flush (A♣ T♣) === */
  {
    id: "h7",
    orbit: 2,
    pos: "BTN",
    title: "BTN · Float IP contre TAGfish & Nut Flush River",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♣", "T♣"],
    cats: ["micros"],
    leaks: false,
    lesson: "Tu rates 2 flops sur 3 : contre un TAGfish qui c-bet trop le flop et abandonne la turn, floater IP avec overcard + backdoor nut flush (`Ch. 4, section 22`) te fait gagner le pot à la turn quand il checke — ou un énorme pot quand ta nut flush rentre !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Un TAGfish (qui c-bet souvent le flop puis abandonne la turn) ouvre à 2,5 bb au HJ. C'est à toi au BTN avec `A♣ T♣`. Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♣", "T♣"], heroStack: "100 bb", pot: "4 bb", street: "PREFLOP · BTN VS HJ",
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "TAGfish", stack: "97,5 bb", bet: "Open 2,5 bb" },
            CO: { status: "fold" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : HJ TAGfish open 2,5 bb, tu call au BTN, blinds foldent (pot 6,5 bb · SPR 15).",
        options: [
          {
            label: "Call 2,5 bb IP",
            verdict: "best",
            bien: "Call pur de ta chart Upswing au BTN contre le HJ, et tu joues en position contre un adversaire très exploitable postflop.",
            attention: "Si la BB ou la SB squeeze derrière, tu devras réévaluer selon l'action de l'opener (`Ch. 2, section 21`), mais ici le flat IP reste optimal.",
            pourquoi: "Au BTN contre le HJ, `ATs` est un **call pur** (`Ch. 2, section 13`), et le float IP est redoutable contre les TAGfish (`Ch. 4, section 22`).",
            ref: "Ch. 2, sec. 13 · Ch. 4, sec. 22"
          },
          {
            label: "3-bet à 7,5 bb",
            verdict: "warn",
            bien: "Tu prends l'initiative et peux voler le pot preflop.",
            attention: "Hors chart contre le HJ (`ATs` n'entre en 3-bet/call qu'au BTN vs CO) et tu perds l'occasion d'exploiter ce TAGfish en pot simple IP.",
            pourquoi: "Contre le HJ, la chart garde `AJs` et `ATs` en call pur au BTN (`Ch. 2, section 13`).",
            ref: "Ch. 2 · Preflop, section 13"
          },
          {
            label: "Fold",
            verdict: "bad",
            bien: "Tu évites de te faire squeezer par les blinds.",
            attention: "`ATs` au BTN est bien trop fort pour folder face à un open 2,5 bb du HJ.",
            pourquoi: "`ATs` fait partie du cœur de ta range de défense IP (`Ch. 2, section 13`).",
            ref: "Ch. 2 · Preflop, section 13"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `K♦ 8♣ 4♠` (sec). Tu as raté, mais tu as une overcard (`A`), un **backdoor nut flush draw** et la position. Le TAGfish c-bet petit : 2,2 bb (~33 % pot). Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♣", "T♣"], heroStack: "97,5 bb", pot: "6,5 bb", spr: "15", street: "FLOP · FLOAT IP",
          board: { flop: ["K♦", "8♣", "4♠"] },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "TAGfish · c-bet haut", stack: "95,3 bb", bet: "C-bet 2,2 bb" },
            CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop K♦ 8♣ 4♠ : HJ c-bet 2,2 bb (33 %), tu float IP (pot 10,9 bb · reste 95,3 bb).",
        options: [
          {
            label: "Float (Call 2,2 bb IP)",
            verdict: "best",
            bien: "Tu as les deux ingrédients du float (position + equity : As overcard + backdoor nut flush) face à un petit c-bet (20 % requis), avec le plan d'attaquer son check turn.",
            attention: "Si le vilain envoie un 2e barrel sur une brique sans que tu t'améliores, sois prêt à folder proprement sans t'entêter.",
            pourquoi: "Exemple presque exact de BlackRain dans ta Bible (`Ch. 4, section 22`, *Floating the flop*) : tu rates 2 flops sur 3, ne folde pas systématiquement contre un TAGfish qui abandonne la turn !",
            ref: "Ch. 4 · Flop, sections 1 et 22"
          },
          {
            label: "Fold : j'ai raté le flop",
            verdict: "warn",
            bien: "Simple et sans risque immédiat sur cette street.",
            attention: "Folder toute main sans paire face à 1/3 pot rend chaque c-bet du TAGfish automatiquement rentable (auto-profit).",
            pourquoi: "Face à 1/3 pot (MDF 75 %), les mains avec overcard + backdoor nut flush IP sont tes meilleurs floats (`Ch. 1, section 8` ; `Ch. 4, section 22`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, sec. 22"
          },
          {
            label: "Raise bluff à 7 bb au flop",
            verdict: "bad",
            bien: "Tu mets une pression immédiate sur ses airs.",
            attention: "Sur `K 8 4`, un raise bluff avec As-haut fait folder pire et t'isole contre ses `Kx` et sets.",
            pourquoi: "As-haut ne raise pas en bluff au flop par défaut ; contre un c-betteur qui abandonne la turn, le float IP coûte bien moins cher (`Ch. 4, sections 16 et 22`).",
            ref: "Ch. 4 · Flop, sections 16 et 22"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `3♣` ! Tu ramasses le **nut flush draw** ET le TAGfish checke la turn (exactement comme prévu !). Que fais-tu IP ?",
        table: {
          heroPos: "BTN", heroHand: ["A♣", "T♣"], heroStack: "95,3 bb", pot: "10,9 bb", street: "TURN · FLOAT + NFD",
          board: { flop: ["K♦", "8♣", "4♠"], turn: "3♣" },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "TAGfish", stack: "95,3 bb", bet: "Check" },
            CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn 3♣ : HJ check, tu bet 7 bb (64 %) en semi-bluff, HJ call (pot 24,9 bb · reste 88,3 bb).",
        options: [
          {
            label: "Bet 60 à 66 % (7 bb) en semi-bluff",
            verdict: "best",
            bien: "Double victoire : sa range de check turn est capée et abandonne souvent, et s'il call tu as le nut flush draw + l'As pour bâtir un gros pot !",
            attention: "S'il check-call et que tu rates la river, n'oublie pas que `A♣ T♣` bloque ses tirages ratés à trèfle : évalue bien avant de 2e barrel bluff.",
            pourquoi: "Après un check de la turn d'un TAGfish qui a c-bet le flop, un bet en position profite d'une forte fold equity (`Ch. 4, section 22` ; `principe Ch. 3, section 3` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, sec. 3 · Ch. 4, sec. 22 (à valider Ch. 5)"
          },
          {
            label: "Check-back pour carte gratuite",
            verdict: "warn",
            bien: "Tu vois la river gratuitement avec le nut flush draw.",
            attention: "Tu renonces à voler le pot tout de suite contre ses paires moyennes (`99–JJ`, `8x`) et ses airs, et tu gardes le pot tout petit si un trèfle tombe.",
            pourquoi: "Un nut draw aime un gros pot (`Ch. 3, section 3`) et ton float avait justement pour but d'attaquer son check turn (`Ch. 4, section 22`).",
            ref: "Ch. 3, sec. 3 · Ch. 4, sec. 22"
          },
          {
            label: "Overbet 150 % (16 bb)",
            verdict: "warn",
            bien: "Tu maximises la pression sur ses `8x` et paires moyennes.",
            attention: "Inutilement cher : un sizing de 50–66 % obtient presque autant de folds pour beaucoup moins de risque.",
            pourquoi: "Un demi-pot à 2/3 pot ne demande que 33 à 40 % de folds (`Ch. 1, section 8` ; `Ch. 4, section 22`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, sec. 22"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `9♣` ! **Nut Flush** absolue (`A♣ T♣`) ! Le HJ checke. Pot : `24,9 bb`. Comment valorises-tu les nuts en position ?",
        table: {
          heroPos: "BTN", heroHand: ["A♣", "T♣"], heroStack: "88,3 bb", pot: "24,9 bb", street: "RIVER · NUT FLUSH",
          board: { flop: ["K♦", "8♣", "4♠"], turn: "3♣", river: "9♣" },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "TAGfish", stack: "88,3 bb", bet: "Check" },
            CO: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "River 9♣ : Nut Flush → gros value bet 75–100 % (20–25 bb).",
        options: [
          {
            label: "Gros value bet 75 à 100 % (19–25 bb)",
            verdict: "best",
            bien: "Tu maximises ton winrate avec les nuts contre sa range de check-call turn (`Kx` moyens, `9x`, `8x`, petites flushes).",
            attention: "Un joueur très serré peut folder un faible `8x`, mais tu gagnes beaucoup plus sur ses `Kx` et ses flushes plus basses qui paient gros.",
            pourquoi: "Principe *GTO Gems* (`principe Ch. 3, sections 13 et 19` ; `Ch. 4, section 13`) : **nuts → gros sizing**. Aux micros, réduire ta taille avec les nuts coûte cher (*source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, secs. 13 & 19 · Ch. 4, sec. 13 (à valider Ch. 6)"
          },
          {
            label: "Petit bet 33 % (8 bb) pour être sûr qu'il paie",
            verdict: "warn",
            bien: "Tu te fais payer très souvent, même par une petite paire.",
            attention: "Tu laisses énormément d'argent sur la table contre un TAGfish qui a souvent un Roi ou une flush plus petite.",
            pourquoi: "Réduire son sizing avec une main nutted baisse ton winrate (`Ch. 4, section 13` : *GTO Gems* / *Optimizing AK*).",
            ref: "Ch. 4 · Flop, section 13"
          },
          {
            label: "Check-back",
            verdict: "bad",
            bien: "Tu remportes le pot de 24,9 bb sans aucun risque.",
            attention: "Tu checkes derrière en position avec les nuts absolues et abandonnes une énorme value !",
            pourquoi: "Toujours value bet tes nuts quand on te checke en position (`Ch. 3, section 1`).",
            ref: "Ch. 3 · Postflop, section 1"
          }
        ]
      }
    ]
  },

  /* === MAIN 8 : CO · Live $1/$2 · Set sur Board Dynamique & Discipline Turn (8♠ 8♦) [Leak #5] === */
  {
    id: "h8",
    orbit: 2,
    pos: "CO",
    title: "CO · Live $1/$2 — Fastplay Set au Flop & Discipline Turn",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["8♠", "8♦"],
    cats: ["live", "leaks"],
    leaks: true,
    lesson: "Fastplay ton brelan (raise gros ~3x) sur un flop très dynamique face à un donk bet (`Ch. 4, section 16`). Mais si un joueur ultra-passif live donk-shove 175 % du pot quand la turn complète à la fois flush ET quinte, fais les maths (10 outs = 21,7 % vs 38,9 % requis) et évite le call « pour voir » (Leak #5) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). LJ et HJ foldent jusqu'à toi au CO avec `8♠ 8♦`. Quelle action et quelle taille ?",
        table: {
          heroPos: "CO", heroHand: ["8♠", "8♦"], heroStack: "100 bb ($200)", pot: "1,5 bb ($3)", street: "PREFLOP · LIVE $1/$2",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "Ultra-passif", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 4 bb ($8) au CO, BB (ultra-passif) call seul (pot 8,5 bb / $17 · SPR 11,3).",
        options: [
          {
            label: "Open Raise 4 bb ($8)",
            verdict: "best",
            bien: "Open pur au CO (`22+`) à la taille de base live `$1/$2` (3 à 4x, charts live Upswing à 4x) pour isoler un joueur passif en position.",
            attention: "Si la table est très loose et que `$8` crée systématiquement des pots 5-way, ajuste ton open standard à `$10` pour toute ta range.",
            pourquoi: "Au CO, toutes les paires `22+` s'ouvrent (`Ch. 2, section 8`), et en live la taille standard est 3 à 4x (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Limp 1 bb ($2) pour set-miner pas cher",
            verdict: "bad",
            bien: "Tu vois parfois un flop pour `$2`.",
            attention: "Tu renonces à la fold equity et à l'initiative, et tu invites le BTN et les blinds à entrer gratuitement.",
            pourquoi: "Jamais d'open-limp avec une paire : raise si la chart le dit (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          },
          {
            label: "Open Raise 8 bb ($16) pour ne pas te faire craquer",
            verdict: "warn",
            bien: "Tu fais folder les mains faibles derrière.",
            attention: "Sans limpers, un open anormalement gros en live télégraphie souvent une paire moyenne (`Ch. 1, section 12`) et grossit trop le pot avant de voir le flop.",
            pourquoi: "Garde 3 à 4x sans limpers en live (`Ch. 2, section 5`).",
            ref: "Ch. 1, sec. 12 · Ch. 2, sec. 5"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `J♥ 8♣ 6♥` (ultra-dynamique : flush draw + straight draws). Tu flopes **middle set**, et la BB (passif live) **donk bet 6 bb (`$12`)** (~70 % pot) ! Que fais-tu IP ?",
        table: {
          heroPos: "CO", heroHand: ["8♠", "8♦"], heroStack: "96 bb ($192)", pot: "8,5 bb ($17)", spr: "11,3", street: "FLOP · SET VS DONK BET",
          board: { flop: ["J♥", "8♣", "6♥"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Ultra-passif", stack: "90 bb", bet: "Donk bet 6 bb ($12)" }
          }
        },
        recap: "Flop J♥ 8♣ 6♥ : BB donk 6 bb, tu raise gros à 18 bb ($36), BB call (pot 44,5 bb / $89 · reste 78 bb / $156).",
        options: [
          {
            label: "Raise gros (~3x = 18 bb / $36)",
            verdict: "best",
            bien: "Tu prends le maximum de value tout de suite sur ses `Jx`, deux paires (`J8`, `J6`, `86`) et tous ses tirages couleur/quinte avant que le board ne devienne dangereux.",
            attention: "S'il ne fait que call ton gros raise, retire une bonne part de ses sets (qui 3-bettent souvent sur board mouillé) mais garde tous ses gros draws en tête pour la turn !",
            pourquoi: "Règle exacte (`Ch. 4, sections 8 et 16`) : **set sur un board à draws face à un donk bet → raise gros (~3x en SRP)**.",
            ref: "Ch. 4 · Flop, sections 8 et 16"
          },
          {
            label: "Call 6 bb pour slowplay ton brelan",
            verdict: "bad",
            bien: "Tu gardes ses rares bluffs dans le pot.",
            attention: "Board extrêmement mouillé (`J♥ 8♣ 6♥`) : presque la moitié du paquet (cœurs, `T`, `9`, `7`, `5`) tue ton action ou complète une main meilleure !",
            pourquoi: "Le slowplay en call face à un donk bet ne vaut que sur board sûr avec une main peu vulnérable (`Ch. 4, section 17`).",
            ref: "Ch. 4 · Flop, sections 16 et 17"
          },
          {
            label: "Min-raise à 12 bb ($24)",
            verdict: "warn",
            bien: "Tu grossis un peu le pot et reprends l'initiative.",
            attention: "Tu offres de super cotes directes aux tirages couleur/quinte et ne bâtis pas assez le pot avec ton set.",
            pourquoi: "En SRP au flop, la taille de base d'un raise est environ **3x** le bet (`Ch. 4, section 8`).",
            ref: "Ch. 4 · Flop, section 8"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `9♥` ! Elle complète à la fois la **couleur à cœur** ET la **quinte** (`QT`, `T7`). La BB (ultra-passif live qui ne shove que les nuts) **donk-shove All-in pour 78 bb (`$156`, 175 % pot)** ! Pot odds : `78 ÷ 200,5 = 38,9 %`. Contre flush/straight, ton set a **10 outs (21,7 %)** pour full/carré. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["8♠", "8♦"], heroStack: "78 bb ($156)", pot: "44,5 bb ($89)", street: "TURN · SHOVE 175 % POT",
          board: { flop: ["J♥", "8♣", "6♥"], turn: "9♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Ultra-passif", stack: "0 bb", bet: "All-in 78 bb ($156)" }
          }
        },
        recap: "Turn 9♥ : BB ultra-passif donk-shove 78 bb (38,9 % requis vs 21,7 % d'equity full/carré) → fold discipliné.",
        options: [
          {
            label: "Fold discipliné (21,7 % d'equity vs 38,9 % requis)",
            verdict: "best",
            bien: "Discipline de haut niveau ! Contre un joueur ultra-passif live qui donk-shove 175 % pot sur la pire turn du paquet (`9♥`), tu es presque toujours derrière une flush ou une quinte — et les maths disent fold (10 outs = 21,7 % < 38,9 %).",
            attention: "Contre un gambler agressif capable de shover deux paires (`J9`) ou un combo draw, ce serait un call — ajuste toujours ce fold au profil exact.",
            pourquoi: "Double leçon : **Ch. 1, sections 5 et 13** (pot odds `38,9 %` vs `10 outs = 21,7 %` pour full/carré) + **principe Ch. 3, section 10** (certains joueurs très passifs en live ne misent gros qu'avec les nuts) + **Leak #5** (ne pas caller un all-in « pour voir » ; *à valider Ch. 5*).",
            ref: "Ch. 1, secs. 5 & 13 · Ch. 3, sec. 10 · Leak #5"
          },
          {
            label: "Call 78 bb « pour voir » : je ne folde jamais un set !",
            verdict: "bad",
            leak: 5,
            bien: "Tu bats `J9` ou `66` s'il les joue comme ça, et tu as 10 outs (21,7 %) pour frapper full/carré.",
            attention: "Contre un ultra-passif qui donk-shove 175 % du pot pile sur le `9♥`, tu paies 78 bb avec ~22 % d'equity quand il t'en faut 38,9 %.",
            pourquoi: "Tombe directement dans ton **Leak #5** (call « pour voir » face à un all-in) et oublie la règle de `Ch. 3, section 14` : même un brelan peut descendre de catégorie sur une turn catastrophique.",
            ref: "Ch. 1, sec. 5 · Ch. 3, secs. 10 & 14 · Leak #5"
          },
          {
            label: "Call en espérant toucher un des 7 outs du full",
            verdict: "bad",
            leak: 5,
            bien: "Tu penses à compter tes outs vers le full.",
            attention: "Double erreur : à la turn il y a **10 outs** (pas 7 : 7 c'est au flop ! `Ch. 1, section 13`), mais même 10 outs (`21,7 %`) restent très loin des `38,9 %` requis face à un overbet shove 175 % pot.",
            pourquoi: "Révise les pot odds (`78 ÷ 200,5 = 38,9 %`) et le compte d'outs set → full (`Ch. 1, sections 5 et 13`).",
            ref: "Ch. 1 · Fondations, sections 5 et 13 · Leak #5"
          }
        ]
      }
    ]
  },

  /* === MAIN 9 : HJ · Micros 6-max · C-bet Board Sec vs Nit (Q♠ J♠) [VILLAIN FOLD #1] === */
  {
    id: "h9",
    orbit: 2,
    pos: "HJ",
    title: "HJ · C-bet Board Sec K-high contre un Nit (Fold Flop)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["Q♠", "J♠"],
    cats: ["micros"],
    leaks: false,
    lesson: "Sur un flop sec `K♠ 7♦ 2♣` où tu as un énorme avantage de range comme preflop raiser IP, tes mains ratées (C4) avec backdoors c-bettent automatiquement — surtout contre un Nit qui overfolde au c-bet (`Ch. 4, sections 12 et 14`).",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le LJ folde jusqu'à toi au HJ avec `Q♠ J♠`. Quelle action ?",
        table: {
          heroPos: "HJ", heroHand: ["Q♠", "J♠"], heroStack: "100 bb", pot: "1,5 bb", street: "PREFLOP",
          seats: {
            LJ: { status: "fold" }, CO: { status: "wait" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "Nit", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 2,5 bb au HJ, CO/BTN/SB foldent, BB (Nit) call (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Open Raise à 2,5 bb",
            verdict: "best",
            bien: "Open pur et très rentable au HJ avec un broadway suited qui réalise super bien son equity.",
            attention: "Si un Nit au CO ou au BTN te 3-bet derrière, tu pourras folder `QJs` tranquillement OOP — contre un open libre, c'est un open automatique.",
            pourquoi: "Au HJ, ta range d'open suited inclut `Q9s+` (`Ch. 2, section 8`), à ta taille unique online de 2,5 bb (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Limp 1 bb pour voir un flop pas cher",
            verdict: "bad",
            bien: "Tu gardes un tout petit pot preflop.",
            attention: "Tu laisses le CO et le BTN t'isoler en position et tu perds toute fold equity avec une main qui fait de bonnes top pairs et draws.",
            pourquoi: "Jamais d'open-limp online (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          },
          {
            label: "Fold : trop marginal au HJ",
            verdict: "bad",
            bien: "Tu évites de jouer un pot hors de fin de parole.",
            attention: "Beaucoup trop serré : `QJs` s'ouvre même UTG en 9-max !",
            pourquoi: "`QJs` est un open pur dans toutes les positions 6-max (`Ch. 2, section 8`).",
            ref: "Ch. 2 · Preflop, section 8"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `K♠ 7♦ 2♣` (ultra-sec). La BB (Nit, fold au c-bet élevé) checke. Tu as raté le flop, mais tu as backdoor flush + backdoor straight (`A`/`T`) et un énorme avantage de range IP. Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["Q♠", "J♠"], heroStack: "97,5 bb", pot: "5,5 bb", spr: "17,7", street: "FLOP · BOARD SEC VS NIT",
          board: { flop: ["K♠", "7♦", "2♣"] },
          seats: {
            LJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Nit · overfold c-bet", stack: "97,5 bb", bet: "Check" }
          }
        },
        recap: "Flop K♠ 7♦ 2♣ : tu c-bet 2 bb (36 %), la BB Nit fold immédiatement !",
        options: [
          {
            label: "Petit c-bet 33–40 % (2 bb)",
            verdict: "best",
            bien: "C-bet automatique parfait : tu as seulement besoin de 27 % de folds (`2 ÷ 7,5`) sur un board sec où le Nit rate plus des deux tiers du temps, et tu gardes des backdoors si payé.",
            attention: "S'il te paie malgré tout (rare chez un Nit ici), ralentis sur une brique turn sauf si tu ramasses un vrai draw (pique ou `T`).",
            pourquoi: "`K72r` fait partie de la liste « c-bet automatique » (`Ch. 4, section 12`) : sur un board sec qui frappe ta range IP, même tes C4 c-bettent (`Ch. 4, section 14`), et les nits overfoldent ce spot (`Ch. 4, section 12`).",
            ref: "Ch. 4 · Flop, sections 6, 12 et 14",
            villainFold: {
              potWon: "5,5 bb",
              message: "La BB (Nit) réfléchit 3 secondes et fold sans hésiter sur `K♠ 7♦ 2♣` — tu remportes le pot de 5,5 bb sans showdown !"
            }
          },
          {
            label: "Check-back : j'ai raté le flop",
            verdict: "bad",
            bien: "Tu vois une turn gratuite sans risquer 2 bb.",
            attention: "Tu laisses passer un profit immédiat quasi garanti contre un Nit sur l'un des meilleurs boards de c-bet du poker.",
            pourquoi: "Contrairement à l'ancien réflexe « check-back toutes les C4 », ta Bible est claire (`Ch. 4, section 14`) : sur un board dry favorable à ta range, tes C4 c-bettent.",
            ref: "Ch. 4 · Flop, sections 12 et 14"
          },
          {
            label: "Gros c-bet 85 % (4,7 bb)",
            verdict: "warn",
            bien: "Tu obtiens encore plus de folds sur ses paires moyennes (`7x`, `55`).",
            attention: "Inutilement risqué sur `K72r` : un petit c-bet 1/3 pot fait déjà folder presque toute sa range ratée pour deux fois moins cher.",
            pourquoi: "Sur board très sec où tu c-bet une range large, un petit sizing (1/3 pot) suffit pour être rentable avec tes bluffs (`Ch. 1, section 8` ; `Ch. 4, sections 6 et 12`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, secs. 6 et 12"
          }
        ]
      }
    ]
  },

  /* === MAIN 10 : LJ · Micros 6-max · Overpair QQ en 3-Bet Pot IP vs BB (Q♥ Q♣) === */
  {
    id: "h10",
    orbit: 2,
    pos: "LJ",
    title: "LJ · Overpair QQ en 3-Bet Pot IP & Pot Geometry",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["Q♥", "Q♣"],
    cats: ["micros"],
    leaks: false,
    lesson: "Face à un 3-bet de la BB quand tu as ouvert au LJ, `QQ` est un call IP sur la chart (`Ch. 2, section 19`). Postflop, garde ses bluffs au flop en callant son c-bet, puis utilise la pot geometry (`Ch. 3, section 20`) pour extraire deux grosses streets de value quand il checke !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tu ouvres `Q♥ Q♣` au LJ à 2,5 bb. Tout le monde folde jusqu'à la BB (Reg standard), qui te 3-bet à 10 bb (4x OOP). Que fais-tu IP ?",
        table: {
          heroPos: "LJ", heroHand: ["Q♥", "Q♣"], heroStack: "97,5 bb", heroBet: "Open 2,5 bb", pot: "13 bb", street: "PREFLOP · LJ VS 3-BET BB",
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg", stack: "90 bb", bet: "3-bet 10 bb" }
          }
        },
        recap: "Preflop : tu call le 3-bet 10 bb IP avec QQ contre la BB (pot 20,5 bb · SPR 4,4).",
        options: [
          {
            label: "Call 7,5 bb IP",
            verdict: "best",
            bien: "Tu gardes toute sa range polarisée de 3-bet BB (y compris ses `A5s`, `KTs`, `JJ`, `TT`) et tu joues `QQ` en position à SPR 4,4.",
            attention: "Si un As ou un Roi tombe au flop, ne t'accroche pas aveuglément : `QQ` deviendra une Catégorie 2 de contrôle du pot.",
            pourquoi: "Contrairement aux spots fin de parole vs fin de parole, sur les charts Upswing **contre la BB, l'opener du LJ calle `QQ` et `JJ` en position** (`Ch. 2, section 19`).",
            ref: "Ch. 2 · Preflop, sections 19 et 20"
          },
          {
            label: "4-bet à 23 bb",
            verdict: "warn",
            bien: "Tu protèges `QQ` contre les overcards et prends de la value si la BB est un LAG très agressif.",
            attention: "Contre un 3-bet BB face à un open LJ (range déjà respectueuse), un 4-bet fait folder ses bluffs et te met dans un spot pénible si la BB 5-bet shove.",
            pourquoi: "Face au 3-bet de la BB sur open EP, le call IP avec `QQ` domine sa range de bluffs et évite de s'isoler contre `AA`/`KK`/`AK` (`Ch. 2, sections 19 et 20`).",
            ref: "Ch. 2 · Preflop, sections 19 et 20"
          },
          {
            label: "Fold : un 3-bet de la BB face au LJ, c'est toujours AA/KK",
            verdict: "bad",
            bien: "Tu ne risques pas ton tapis contre `AA` ou `KK`.",
            attention: "Beaucoup trop tight : un reg en BB a aussi des bluffs polarisés (`A5s`, `KQs`, `JJ`) et tu as la position avec la 3e meilleure main du poker !",
            pourquoi: "`QQ` ne se folde jamais face à un 3-bet normal d'un reg (`Ch. 2, section 20`).",
            ref: "Ch. 2 · Preflop, section 20"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `T♠ 6♦ 2♣` (sec). La BB c-bet 7 bb (~34 % pot). Tu as **overpair `Q♥ Q♣`** en position à SPR 4,4. Quelle action ?",
        table: {
          heroPos: "LJ", heroHand: ["Q♥", "Q♣"], heroStack: "90 bb", pot: "20,5 bb", spr: "4,4", street: "FLOP · 3-BET POT IP",
          board: { flop: ["T♠", "6♦", "2♣"] },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg", stack: "83 bb", bet: "C-bet 7 bb" }
          }
        },
        recap: "Flop T♠ 6♦ 2♣ : BB c-bet 7 bb, tu call IP (pot 34,5 bb · reste 83 bb).",
        options: [
          {
            label: "Call 7 bb IP",
            verdict: "best",
            bien: "Sur ce flop très sec, tu gardes 100 % de ses bluffs (`AK`, `AQ`, `AJ`, `A5s`, `KQ`) et ses paires moyennes (`JJ`, `AT`, `KT`) tout en gardant la position.",
            attention: "Si la BB checke la turn, prends immédiatement le relais en value : ne laisse pas de carte gratuite à `AK`/`AQ`.",
            pourquoi: "Call par défaut en position avec une grosse main peu vulnérable sur board sec : tu gardes ses bluffs dans le pot (`Ch. 3, section 15` ; `Ch. 4, sections 15 et 17`).",
            ref: "Ch. 3, sec. 15 · Ch. 4, secs. 15 et 17"
          },
          {
            label: "Raise à 19 bb (~2,7x) pour protéger contre As et Roi",
            verdict: "warn",
            bien: "Tu refuses l'equity des overcards et fais grossir le pot tout de suite.",
            attention: "Tu fais folder ses bluffs (`A5s`, `KQ`) et tu t'isoles contre `AA`, `KK` et `TT` qui te battent.",
            pourquoi: "Sur un board sec (`T 6 2`), le besoin de protection est faible : caller IP rapporte plus que raiser (`Ch. 4, sections 16 et 17`).",
            ref: "Ch. 4 · Flop, sections 16 et 17"
          },
          {
            label: "Fold : il peut avoir AA ou KK",
            verdict: "bad",
            bien: "Tu évites de te faire payer par `AA` ou `KK`.",
            attention: "Tu jettes une overpair ultra-forte face à un petit c-bet 1/3 pot (20 % d'equity requise) !",
            pourquoi: "Une overpair `QQ` sur `T 6 2` est une Catégorie 1 solide : jamais de fold face à un c-bet 1/3 pot (`Ch. 3, section 15`).",
            ref: "Ch. 3 · Postflop, section 15"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `4♥` (brique). La BB checke ! Pot : `34,5 bb`, il reste `83 bb` derrière (SPR ~2,4 sur 2 streets). Quelle taille de value bet IP ?",
        table: {
          heroPos: "LJ", heroHand: ["Q♥", "Q♣"], heroStack: "83 bb", pot: "34,5 bb", street: "TURN · VALUE IP",
          board: { flop: ["T♠", "6♦", "2♣"], turn: "4♥" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg", stack: "83 bb", bet: "Check" }
          }
        },
        recap: "Turn 4♥ : BB check, tu bet 22 bb (~64 % pot), BB call (pot 78,5 bb · reste 61 bb).",
        options: [
          {
            label: "Value bet 60–65 % (22 bb)",
            verdict: "best",
            bien: "Pot geometry parfaite : s'il paie avec `JJ`, `AT`, `KT`, `99` ou `AK`, le pot atteint `78,5 bb` à la river et il te reste un shove propre de `61 bb` (~78 % pot) !",
            attention: "Si la BB te check-raise all-in sur cette brique, réfléchis bien : un reg peut parfois trap `AA`/`KK` ou `TT`, mais il a aussi quelques semi-bluffs.",
            pourquoi: "Avec deux streets restantes et SPR ~2,4, miser ~60–65 % à la turn prépare un shove river naturel sans overbet (`principe Ch. 3, section 20` : *Pot geometry* ; *à valider Ch. 5*).",
            ref: "Ch. 3 · Postflop, sections 1 et 20 (à valider Ch. 5)"
          },
          {
            label: "Check-back pour pot control",
            verdict: "bad",
            bien: "Tu évites un piège si la BB slowplaye `AA` ou `KK`.",
            attention: "Tu offres une carte gratuite à `AK`/`AQ`/`AJ` (6 outs !) et tu perds une street entière de value contre `JJ` et `Tx`.",
            pourquoi: "Une Catégorie 1 vulnérable aux overcards doit miser quand l'adversaire checke (`Ch. 4, section 13` ; `principe Ch. 3, section 15`).",
            ref: "Ch. 3, sec. 15 · Ch. 4, sec. 13"
          },
          {
            label: "Overbet all-in (83 bb = 240 % pot)",
            verdict: "warn",
            bien: "Tu refuses absolument toute equity à `AK`.",
            attention: "Overbet massif de 240 % du pot fait folder tous ses `Tx` et `99` et t'isole contre `AA`, `KK` et `TT`.",
            pourquoi: "Un bet en deux temps (turn + river) extrait bien plus de value contre les mains moyennes (`Ch. 3, sections 19 et 20`).",
            ref: "Ch. 3 · Postflop, sections 19 et 20"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `9♠` (brique). La BB checke encore. Le pot fait `78,5 bb` et il reste `61 bb` (~78 % du pot) derrière. Quelle action avec `Q♥ Q♣` ?",
        table: {
          heroPos: "LJ", heroHand: ["Q♥", "Q♣"], heroStack: "61 bb", pot: "78,5 bb", street: "RIVER · VALUE SHOVE IP",
          board: { flop: ["T♠", "6♦", "2♣"], turn: "4♥", river: "9♠" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg", stack: "61 bb", bet: "Check" }
          }
        },
        recap: "River 9♠ : BB check → value bet all-in (61 bb ~78 % pot).",
        options: [
          {
            label: "Value bet all-in (61 bb — ~78 % pot)",
            verdict: "best",
            bien: "Conclusion limpide de ta pot geometry : après deux checks, sa range est très souvent capée à `JJ`, `AT`, `KT`, `QT` ou `99` — tu fais payer le maximum.",
            attention: "Tu tomberas occasionnellement sur un `99` riveré ou un `AA` slowplayé, mais ce sont des combos rares par rapport à tous ses `Tx` et `JJ`.",
            pourquoi: "Tu bats largement plus de 51 % de sa range de call capée (`principe Ch. 3, sections 1 et 20` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, secs. 1 & 20 (à valider Ch. 6)"
          },
          {
            label: "Check-back par peur d'un piège",
            verdict: "bad",
            bien: "Tu sécurises le pot de `78,5 bb`.",
            attention: "Tu laisses 61 bb de value face à une range capée qui a check-call turn puis re-checké river !",
            pourquoi: "Ne manque pas un value bet clair en position contre une range capée (`principe Ch. 3, section 1` ; `Ch. 4, section 13`).",
            ref: "Ch. 3, sec. 1 · Ch. 4, sec. 13"
          },
          {
            label: "Petit bet 25 % (20 bb)",
            verdict: "warn",
            bien: "Tu te fais payer facilement par `AT` et `KT`.",
            attention: "Avec moins d'un pot derrière (78 % pot), un petit bet laisse 41 bb sur la table contre `JJ` et `AT` qui paient très souvent ton shove.",
            pourquoi: "Ta pot geometry avait justement calibré le tapis pour un bet d'environ 75–80 % river (`Ch. 3, section 20`).",
            ref: "Ch. 3 · Postflop, section 20"
          }
        ]
      }
    ]
  },

  /* === MAIN 11 : BB · Micros 6-max · Check-Raise Flop Board Bas (9♦ 7♦) [VILLAIN FOLD #2] === */
  {
    id: "h11",
    orbit: 2,
    pos: "BB",
    title: "BB · Check-Raise Flop sur Board Bas 8-6-3 (Fold Flop)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["9♦", "7♦"],
    cats: ["micros"],
    leaks: false,
    lesson: "Sur un board bas et connecté (`8♣ 6♦ 3♦`) où la BB a l'avantage de nuts, un flush draw + gutshot + overcard (`9♦ 7♦`, exemple exact de `Ch. 4, section 26`) est un check-raise prioritaire qui fait folder immédiatement une énorme part des c-bets trop fréquents du CO !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le CO (Reg qui c-bet beaucoup) ouvre à 2,5 bb, BTN et SB foldent. Tu es à la BB avec `9♦ 7♦`. Que fais-tu ?",
        table: {
          heroPos: "BB", heroHand: ["9♦", "7♦"], heroStack: "99 bb", heroBet: "BB 1 bb", heroBetKind: "blind", pot: "4 bb", street: "PREFLOP · DÉFENSE BB",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg · c-bet haut", stack: "97,5 bb", bet: "Open 2,5 bb" },
            BTN: { status: "fold" }, SB: { status: "fold" }
          }
        },
        recap: "Preflop : CO open 2,5 bb, tu défends en BB avec 9♦ 7♦ (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Call 1,5 bb",
            verdict: "best",
            bien: "Défense standard et très rentable en BB : tu fermes l'action à 27 % d'equity requise avec un suited one-gapper qui frappe les boards bas/moyens.",
            attention: "En BB OOP, planifie de checker 100 % du flop et de contre-attaquer en check-raise sur tes bons boards.",
            pourquoi: "Contre un open 2,5 bb du CO, `97s` est un call facile de ta range de défense BB (`Ch. 2, section 10`).",
            ref: "Ch. 2 · Preflop, section 10"
          },
          {
            label: "Fold : je suis OOP contre le CO",
            verdict: "bad",
            bien: "Tu évites de jouer un coup hors position.",
            attention: "Beaucoup trop serré : tu abandonnes une main suited connectée avec d'excellentes pot odds.",
            pourquoi: "Même les bons joueurs défendent trop tight en BB (`Ch. 2, section 10`).",
            ref: "Ch. 2 · Preflop, section 10"
          },
          {
            label: "3-bet à 11 bb",
            verdict: "warn",
            bien: "Tu peux prendre le pot tout de suite contre un CO qui folde trop aux 3-bets.",
            attention: "`97s` n'est pas dans les 3-bets prioritaires BB vs CO (`A2s–A5s`, `54s–87s`) et réalise très bien son equity en SRP profond.",
            pourquoi: "Le call conserve tes implied odds et exploite ton avantage sur les flops bas (`Ch. 1, section 14` ; `Ch. 2, sections 10 et 16`).",
            ref: "Ch. 1, sec. 14 · Ch. 2, secs. 10 et 16"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `8♣ 6♦ 3♦` ! Tu checkes 100 % en BB ; le CO (c-bet fréquent) c-bet 2 bb (~36 % pot). Tu as **flush draw + gutshot (`5`/`T`) + une overcard (`9`)** sur un board qui avantage fortement la BB. Quelle action ?",
        table: {
          heroPos: "BB", heroHand: ["9♦", "7♦"], heroStack: "97,5 bb", heroBet: "Check", pot: "5,5 bb", spr: "17,7", street: "FLOP · CHECK-RAISE BB",
          board: { flop: ["8♣", "6♦", "3♦"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg · c-bet haut", stack: "95,5 bb", bet: "C-bet 2 bb" },
            BTN: { status: "fold" }, SB: { status: "fold" }
          }
        },
        recap: "Flop 8♣ 6♦ 3♦ : CO c-bet 2 bb, tu check-raise à 7 bb → le CO fold immédiatement !",
        options: [
          {
            label: "Check-raise à 7 bb (~3,5x)",
            verdict: "best",
            bien: "Tu attaques sa range large de c-bet sur un board où la BB check-raise > 15 %, avec une énorme equity si payé (flush draw + gutshot + overcard).",
            attention: "S'il te paie quand même, continue de mettre la pression sur les turns qui améliorent ton draw ou complètent des scare cards (`7`, `5`, `T`, carreaux).",
            pourquoi: "Exemple exact de ta Bible (`Ch. 4, section 26`, BlackRain 06 : `9♦ 7♦` sur `8♣ 6♦ 3♦` !) + *20 Flush Draw Rules*, règle 4 (`Ch. 3, section 21`) : un flush draw + straight draw se check-raise au flop.",
            ref: "Ch. 3, sec. 21 · Ch. 4, secs. 5, 8 et 26",
            villainFold: {
              potWon: "7,5 bb",
              message: "Le CO grimace sur ton check-raise sur `8♣ 6♦ 3♦` et jette ses overcards — tu remportes le pot de 7,5 bb sans showdown !"
            }
          },
          {
            label: "Check-call 2 bb",
            verdict: "warn",
            bien: "Tu paies très peu cher (20 % requis) pour voir la turn avec un très beau tirage.",
            attention: "Contre un joueur qui c-bet trop souvent sur un board favorable à la BB, tu perds toute ta fold equity immédiate et tu laisses ses overcards réaliser leur equity gratuitement.",
            pourquoi: "Contrairement à un nut flush draw seul (check-call par défaut), un flush draw + straight draw se check-raise en priorité (`Ch. 3, section 21` ; `Ch. 4, section 26`).",
            ref: "Ch. 3, sec. 21 · Ch. 4, sec. 26"
          },
          {
            label: "Donk bet 3,5 bb avant son c-bet",
            verdict: "bad",
            bien: "Tu prends les devants sur un board qui t'avantage.",
            attention: "Tu te prives de la fold equity du check-raise contre un joueur qui c-bet beaucoup et tu donnes une lecture faible online.",
            pourquoi: "Contre un vilain qui c-bet trop, **check-raise** au lieu de donker (`Ch. 4, sections 23 et 24`).",
            ref: "Ch. 4 · Flop, sections 23 et 24"
          }
        ]
      }
    ]
  },

  /* === MAIN 12 : SB · Live $1/$2 · Squeeze en Value OOP & Bas SPR (A♦ Q♦) === */
  {
    id: "h12",
    orbit: 2,
    pos: "SB",
    title: "SB · Live $1/$2 — Squeeze en Value OOP & Bas SPR",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["A♦", "Q♦"],
    cats: ["live"],
    leaks: false,
    lesson: "En SB face à un open + un caller en live `$1/$2`, c'est **squeeze ou fold** (`Ch. 2, section 17`). Avec `A♦ Q♦`, squeeze gros pour value (4x + 1 à 1,5x par caller) : à SPR ~2 au flop avec TPTK, un c-bet 35–40 % prépare un shove turn limpide (`Ch. 3, section 20`) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). Le CO (Récréatif loose) ouvre à 4 bb (`$8`) et le BTN (Calling Station) call 4 bb (`$8`). Tu es à la SB avec `A♦ Q♦`. Que fais-tu ?",
        table: {
          heroPos: "SB", heroHand: ["A♦", "Q♦"], heroStack: "99,5 bb ($199)", heroBet: "SB 0,5 bb", heroBetKind: "blind", pot: "9,5 bb ($19)", street: "PREFLOP · SQUEEZE SB LIVE",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Récréatif loose", stack: "96 bb", bet: "Open 4 bb ($8)" },
            BTN: { status: "villain", tag: "Calling Station", stack: "96 bb", bet: "Call 4 bb ($8)" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu squeeze à 20 bb ($40) en SB, BB et CO foldent, BTN Station call (pot 45 bb / $90 · SPR 1,8).",
        options: [
          {
            label: "Squeeze gros à 20 bb ($40)",
            verdict: "best",
            bien: "Sizing idéal OOP en live (4x l'open = `$32` + `$8` pour le caller) : tu punis leurs ranges larges, sors la BB et bâtis un gros pot en value avec `AQs`.",
            attention: "Si tu es payé par les deux joueurs, tu auras un SPR très bas (~1,3) OOP : reste discipliné si tu rates complètement le flop.",
            pourquoi: "En SB après un open et un call, c'est **squeeze ou fold** (`Ch. 2, section 17`) ; en live, squeeze linéaire pour value à **4x l'open + 1 à 1,5 open par caller** (`Ch. 2, sections 15 et 17`).",
            ref: "Ch. 2 · Preflop, sections 15 et 17"
          },
          {
            label: "Cold-call 3,5 bb ($7) pour voir un flop pas cher",
            verdict: "bad",
            bien: "Tu gardes un petit pot hors position.",
            attention: "Tu invites la BB avec un prix irrésistible (4-way OOP !) et tu perds une énorme value preflop avec `A♦ Q♦` contre deux récréatifs.",
            pourquoi: "Un cold-call en SB avec la BB derrière est le pire spot (`Ch. 2, sections 13 et 17`) : squeeze ou fold !",
            ref: "Ch. 2 · Preflop, sections 13 et 17"
          },
          {
            label: "Petit squeeze à 10 bb ($20)",
            verdict: "warn",
            bien: "Tu reprends l'initiative preflop.",
            attention: "En live `$1/$2`, `$20` (seulement `$12` à rajouter dans `$31`) donne un trop bon prix aux deux joueurs : tu te retrouves souvent 3-way OOP.",
            pourquoi: "Un squeeze doit être assez gros pour ne pas offrir un bon prix aux deux joueurs (`Ch. 2, sections 15 et 17`).",
            ref: "Ch. 2 · Preflop, sections 15 et 17"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Le CO folde, le BTN (Calling Station) call seul. Flop `Q♠ 7♥ 3♦` (sec). Pot : `45 bb` (`$90`), tapis effectifs : `80 bb` (`$160`, **SPR = 1,8**). Tu as TPTK OOP. Quelle taille de c-bet ?",
        table: {
          heroPos: "SB", heroHand: ["A♦", "Q♦"], heroStack: "80 bb ($160)", pot: "45 bb ($90)", spr: "1,8", street: "FLOP · SQUEEZE POT SPR 1,8",
          board: { flop: ["Q♠", "7♥", "3♦"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Calling Station", stack: "80 bb" },
            BB: { status: "fold" }
          }
        },
        recap: "Flop Q♠ 7♥ 3♦ : tu c-bet 22 bb ($44, ~49 % pot), BTN Station call (pot 89 bb / $178 · reste 58 bb / $116).",
        options: [
          {
            label: "C-bet ~45–50 % (22 bb / $44)",
            verdict: "best",
            bien: "Tu prends immédiatement de la value contre tous ses `Qx` (`KQ`, `QJ`, `QT`), `JJ`, `TT`, `99`, `7x` et prépares un shove turn ultra-propre de `58 bb` dans `89 bb` (~65 % pot) !",
            attention: "À SPR 1,8 avec TPTK contre une station live, tu es totalement engagé (committed) : ne te laisse pas effrayer par une brique turn.",
            pourquoi: "Pot geometry (`Ch. 3, section 20` : à SPR ~2, ~50–62 % sur 2 streets met tout le tapis au milieu sans sur-miser) + fastplay tes C1 contre une station (`Ch. 4, sections 6 et 13`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, secs. 6 et 13"
          },
          {
            label: "Check-call pour le laisser bluffer",
            verdict: "bad",
            bien: "Tu gardes ses rares bluffs ratés dans le pot.",
            attention: "Une calling station live check-back presque toutes ses paires moyennes (`JJ`, `TT`, `7x`) et `QJ` : tu perds l'occasion de prendre tout son tapis sur 2 streets.",
            pourquoi: "Contre un passif, **bet tes C1 OOP** : ne checke pas pour piéger (`Ch. 4, sections 13 et 19`).",
            ref: "Ch. 4 · Flop, sections 13 et 19"
          },
          {
            label: "Overbet all-in direct (80 bb / $160 = 178 % pot)",
            verdict: "warn",
            bien: "Tu protèges totalement contre ses rares tirages.",
            attention: "Un shove direct à 178 % du pot risque de faire folder `JJ`, `TT`, `99` et `7x` qui auraient payé deux bets de 50–65 % pot.",
            pourquoi: "Répartir la mise sur flop + turn maximise le nombre de calls de mains moins bonnes (`Ch. 3, sections 19 et 20`).",
            ref: "Ch. 3 · Postflop, sections 19 et 20"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `5♣` (brique). Le pot fait `89 bb` (`$178`) et il te reste `58 bb` (`$116`, soit **65 % du pot**) derrière. Que fais-tu OOP ?",
        table: {
          heroPos: "SB", heroHand: ["A♦", "Q♦"], heroStack: "58 bb ($116)", pot: "89 bb ($178)", street: "TURN · SHOVE VALUE",
          board: { flop: ["Q♠", "7♥", "3♦"], turn: "5♣" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Calling Station", stack: "58 bb" },
            BB: { status: "fold" }
          }
        },
        recap: "Turn 5♣ : il reste 65 % du pot derrière → value shove All-in (58 bb / $116).",
        options: [
          {
            label: "Value bet all-in (58 bb / $116 — 65 % pot)",
            verdict: "best",
            bien: "Sizing de 65 % pot parfait : la Calling Station paie avec tous ses `Qx` dominés (`KQ`, `QJ`, `QT`, `Q9`) et souvent `JJ`/`TT`, tout en lui refusant une river gratuite.",
            attention: "Tu tomberas parfois sur `77` ou `Q7s`, mais à SPR 1,8 en pot squeezé contre une station, `AQ` est largement devant sa range de call.",
            pourquoi: "Application directe de la pot geometry (`principe Ch. 3, sections 1 et 20`) : 65 % pot en value pure pour tout mettre sur la 2e street (*source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 1 & 20 (à valider Ch. 5)"
          },
          {
            label: "Petit bet 20 bb ($40) pour garder 38 bb à la river",
            verdict: "warn",
            bien: "Tu prends un peu de value tout de suite.",
            attention: "Laisser 38 bb derrière dans un pot de 129 bb ne change rien si tu es battu et risque de tuer ton action si un `K`, un `J` ou un `T` tombe river.",
            pourquoi: "Quand il reste ~2/3 pot en value pure, le shove est plus propre et protège mieux (`Ch. 3, section 20` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, sec. 6"
          },
          {
            label: "Check-call pour contrôler le pot",
            verdict: "bad",
            bien: "Tu évites de mettre ton tapis contre un set caché.",
            attention: "Une calling station check-back ses `QJ`/`QT`/`JJ` bien trop souvent : tu manques ton plus gros gain de la session.",
            pourquoi: "Avec TPTK à bas SPR contre une station, jamais de slowplay sur une brique (`principe Ch. 3, section 1` ; `Ch. 4, section 13`).",
            ref: "Ch. 3, sec. 1 · Ch. 4, sec. 13"
          }
        ]
      }
    ]
  },

  /* ===================================================================
     ORBITE 3 (MAINS 13 À 18) : BTN → CO → HJ → LJ → BB → SB
     =================================================================== */

  /* === MAIN 13 : BTN · Micros 6-max · Squeeze Preflop IP (A♠ J♠) [VILLAIN FOLD #3] === */
  {
    id: "h13",
    orbit: 3,
    pos: "BTN",
    title: "BTN · Squeeze Preflop IP contre Open HJ + Cold-Caller (Fold Preflop)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♠", "J♠"],
    cats: ["micros"],
    leaks: false,
    lesson: "Au BTN face à un open du HJ et un cold-call du CO (dont la range est capée), `A♠ J♠` est un squeeze pur de ta chart (`Ch. 2, section 17`). Avec le bon sizing (10 à 11 bb IP), tu remportes très souvent les `6,5 bb` d'argent mort sans même voir un flop !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le HJ (Reg) ouvre à 2,5 bb et le CO (Récréatif loose, range capée) cold-call 2,5 bb. C'est à toi au BTN avec `A♠ J♠`. Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♠", "J♠"], heroStack: "100 bb", pot: "6,5 bb", street: "PREFLOP · SQUEEZE IP",
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "Reg", stack: "97,5 bb", bet: "Open 2,5 bb" },
            CO: { status: "villain", tag: "Cold-caller capé", stack: "97,5 bb", bet: "Call 2,5 bb" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : HJ open 2,5 bb, CO call, tu squeeze à 10,5 bb au BTN → tout le monde fold !",
        options: [
          {
            label: "Squeeze à 10,5 bb (3x + 1,2 open pour le caller)",
            verdict: "best",
            bien: "Squeeze pur de la chart Upswing au BTN : tu bloques `AA`/`AK`/`JJ`, punis la range capée du CO, profites de la position et ramasses souvent `6,5 bb` tout de suite.",
            attention: "Si le HJ te 4-bet à 24–25 bb (très orienté value contre un squeeze), sois prêt à folder `AJs` proprement sans t'accrocher.",
            pourquoi: "Du BTN contre HJ open + CO call, la chart Upswing squeeze en pur `88+`, `ATs+`, `KTs+`, `QTs+`, `JTs`, `AQo+`, `AJo` (`Ch. 2, section 17`), avec un sizing de 10 à 11 bb IP (`Ch. 2, section 15`).",
            ref: "Ch. 2 · Preflop, sections 15 et 17",
            villainFold: {
              potWon: "6,5 bb",
              message: "Les blinds foldent, le HJ réfléchit quelques secondes et fold, suivi du CO (range capée) — tu remportes le pot de 6,5 bb sans voir de flop !"
            }
          },
          {
            label: "Overcall 2,5 bb pour jouer en position multiway",
            verdict: "warn",
            bien: "Tu vois un flop en position avec une main suited forte et tu ne risques pas de te faire 4-bet.",
            attention: "En overcallant, tu laisses la SB et la BB entrer à petit prix (pot 4-way ou 5-way où `AJs` perd beaucoup d'equity) et tu renonces à toute fold equity preflop.",
            pourquoi: "Au BTN, l'overcall se réserve plutôt aux petites paires et suited connectors (`Ch. 2, section 17`) ; `AJs` est trop fort pour ne pas squeezer.",
            ref: "Ch. 2 · Preflop, section 17"
          },
          {
            label: "Petit squeeze à 6,5 bb",
            verdict: "warn",
            bien: "Tu reprends l'initiative preflop.",
            attention: "Beaucoup trop petit : tu offres d'excellentes cotes (seulement 4 bb à rajouter dans 13 bb) au HJ, au CO et même à la BB, ce qui crée un gros pot multiway.",
            pourquoi: "Un squeeze IP se calibre à ta taille de 3-bet (3x = 7,5 bb) + 1 à 1,5 open par caller, soit 10 à 11 bb (`Ch. 2, sections 15 et 17`).",
            ref: "Ch. 2 · Preflop, sections 15 et 17"
          },
          {
            label: "Fold : trop de joueurs dans le coup",
            verdict: "bad",
            bien: "Tu n'engages aucun jeton dans un coup multiway.",
            attention: "Beaucoup trop serré : `A♠ J♠` au BTN est dans le haut de ta range de squeeze !",
            pourquoi: "Ne manque pas un squeeze très rentable avec une main forte et des blockers en position (`Ch. 2, section 17`).",
            ref: "Ch. 2 · Preflop, section 17"
          }
        ]
      }
    ]
  },

  /* === MAIN 14 : CO · Micros 6-max · 2e Barrel Turn Scare Card (K♠ T♠) [VILLAIN FOLD #4] === */
  {
    id: "h14",
    orbit: 3,
    pos: "CO",
    title: "CO · C-bet Board Bas Sec & 2e Barrel Scare Card As (Fold Turn)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["K♠", "T♠"],
    cats: ["micros"],
    leaks: false,
    lesson: "Sur un board bas et sec (`9♣ 5♦ 2♠`), c-bet tes overcards + backdoor IP (`Ch. 4, section 12`). Quand une scare card (`A♥`) tombe à la turn, ton 2e barrel met une pression maximale sur les paires moyennes (`9x`, `5x`, `66–88`) d'un TAGfish qui folde très souvent !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. LJ et HJ foldent jusqu'à toi au CO avec `K♠ T♠`. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["K♠", "T♠"], heroStack: "100 bb", pot: "1,5 bb", street: "PREFLOP",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "TAGfish", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 2,5 bb au CO, BTN et SB foldent, BB (TAGfish) call (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Open Raise à 2,5 bb",
            verdict: "best",
            bien: "Open standard et solide au CO avec un broadway suited qui joue très bien en position contre les blinds.",
            attention: "Contre un 3-bet du BTN, `KTs` sera souvent un call marginal ou fold selon son 3-bet % : garde la discipline OOP (`Ch. 2, section 19`).",
            pourquoi: "Au CO, tu ouvres `K6s+` en pur (`Ch. 2, section 8`) à ta taille standard de 2,5 bb (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Limp 1 bb",
            verdict: "bad",
            bien: "Tu vois parfois un flop pour pas cher.",
            attention: "Tu laisses le BTN t'isoler en position et abandonnes l'initiative.",
            pourquoi: "Jamais d'open-limp online (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          },
          {
            label: "Fold : KTs est trop faible au CO",
            verdict: "bad",
            bien: "Tu évites de te faire 3-bet par le BTN.",
            attention: "Beaucoup trop tight : `KTs` s'ouvre même UTG en 9-max !",
            pourquoi: "`KTs` est un open pur dans toutes les positions 6-max (`Ch. 2, section 8`).",
            ref: "Ch. 2 · Preflop, section 8"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `9♣ 5♦ 2♠` (bas et sec). La BB (TAGfish) checke. Tu as deux overcards (`K`, `T`), backdoor flush + backdoor straight (`Q`/`J`) IP. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["K♠", "T♠"], heroStack: "97,5 bb", pot: "5,5 bb", spr: "17,7", street: "FLOP · BAS & SEC",
          board: { flop: ["9♣", "5♦", "2♠"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "TAGfish", stack: "97,5 bb", bet: "Check" }
          }
        },
        recap: "Flop 9♣ 5♦ 2♠ : BB check, tu c-bet 2 bb (36 %), BB call (pot 9,5 bb · reste 95,5 bb).",
        options: [
          {
            label: "Petit c-bet 33–40 % (2 bb)",
            verdict: "best",
            bien: "Tu attaques un board bas et sec où la BB rate très souvent, tu gardes 6 outs d'overcards + backdoors si payé, et tu te prépares à barrel les scare cards turn.",
            attention: "Contrairement à un board bas *connecté* (`765`, `754`), `952r` est sec : tu peux c-bet large, mais reste prêt à abandonner si la turn est une brique totale.",
            pourquoi: "Règle exacte de BlackRain dans ta Bible (`Ch. 4, section 12`) : **boards bas et secs (`942`, `T53`, `952`) → c-bet**, le vilain a rarement touché et une scare card à la turn te donne un excellent bluff.",
            ref: "Ch. 4 · Flop, sections 6 et 12"
          },
          {
            label: "Check-back pour voir la turn gratuitement",
            verdict: "warn",
            bien: "Tu réalises gratuitement ton equity d'overcards sans risquer un check-raise.",
            attention: "Tu laisses passer une forte fold equity flop contre les airs de la BB et tu ne bâtis pas la ligne de 2e barrel sur scare card.",
            pourquoi: "Sur board bas et sec IP, le c-bet 1/3 pot est supérieur au check-back avec deux overcards + backdoors (`Ch. 4, sections 12 et 14`).",
            ref: "Ch. 4 · Flop, sections 12 et 14"
          },
          {
            label: "Overbet 125 % (7 bb)",
            verdict: "bad",
            bien: "Tu mets une grosse pression sur ses `5x` et `2x`.",
            attention: "Beaucoup trop risqué en bluff : il te faut 56 % de folds, et s'il paie tu es dans un gros pot avec K-haut.",
            pourquoi: "Avec une main C4/C3 légère sur board sec, un petit c-bet 1/3 pot est bien plus rentable (`Ch. 1, section 8` ; `Ch. 4, section 6`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, sec. 6"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `A♥` ! Scare card idéale qui avantage massivement ta range d'open du CO (`AA`, `AK`, `AQ`, `AJ`, `AT`, `A9`), alors que la BB TAGfish a surtout check-call `9x`, `5x` et `66–88`. La BB checke. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["K♠", "T♠"], heroStack: "95,5 bb", pot: "9,5 bb", street: "TURN · SCARE CARD AS",
          board: { flop: ["9♣", "5♦", "2♠"], turn: "A♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "TAGfish", stack: "95,5 bb", bet: "Check" }
          }
        },
        recap: "Turn A♥ : scare card parfaite → tu 2e barrel 6,5 bb (~68 % pot) et la BB TAGfish fold !",
        options: [
          {
            label: "2e barrel 65–70 % (6,5 bb) en bluff",
            verdict: "best",
            bien: "Pression maximale sur la meilleure scare card du paquet : tu représentes tous les As de ta range du CO et forces `9x`, `5x`, `66–88` et `43s` à folder.",
            attention: "Si le TAGfish paie malgré tout ce 2e barrel sur l'As, il a très souvent un As (`A9`, `A5`, `A2`) ou un set : abandonne proprement sur une brique river.",
            pourquoi: "Suite directe du plan sur board bas et sec (`Ch. 4, sections 12 et 14` : barrel la turn sur une scare card ; `principe Ch. 3, sections 3 et 11` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, sec. 3 · Ch. 4, secs. 12 & 14 (à valider Ch. 5)",
            villainFold: {
              potWon: "9,5 bb",
              message: "La BB (TAGfish) hésite devant l'`A♥`, montre son agacement et fold sa paire moyenne — tu remportes le pot de 9,5 bb sans showdown !"
            }
          },
          {
            label: "Check-back et abandonner",
            verdict: "warn",
            bien: "Tu limites tes pertes à 2 bb s'il avait `A9` ou `A5`.",
            attention: "Tu rates l'une des cartes les plus profitables du paquet pour faire folder toutes ses paires moyennes (`9x`, `88–66`, `5x`) avec K-haut sans showdown value.",
            pourquoi: "Une scare card qui favorise ta range est exactement le moment de placer le 2e barrel (`Ch. 4, sections 12 et 14` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 4, secs. 12 & 14 (à valider Ch. 5)"
          },
          {
            label: "Mini-bet 20 % (2 bb)",
            verdict: "bad",
            bien: "Tu prends très peu de risque.",
            attention: "2 bb dans `9,5 bb` donne des cotes irrésistibles (15 % requis) : ses `9x`, `88–66` et `5x` vont presque toujours caller !",
            pourquoi: "Pour faire folder une paire moyenne sur une scare card, il faut un sizing crédible (60–75 % pot) qui représente un vrai As (`principe Ch. 3, sections 6 et 13`).",
            ref: "Ch. 3 · Postflop, sections 6 et 13"
          }
        ]
      }
    ]
  },

  /* === MAIN 15 : HJ · Micros 6-max · Face au 3-Bet d'un Reg Tight IP (K♠ Q♦) [Leaks #1, #2] === */
  {
    id: "h15",
    orbit: 3,
    pos: "HJ",
    title: "HJ · Face au 3-Bet d'un Reg Tight IP — Discipline OOP (Leak #1)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["K♠", "Q♦"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Contre un 3-bet serré (≤ 5 %) quand tu es OOP après un open HJ, `KQo` est trop souvent dominé par `AK`, `AQ`, `AA`, `KK`, `QQ` (`Ch. 2, sections 19 et 20`). Contrairement à `KQs`, `KQo` se folde dès le preflop (Leak #1) !",
    streets: [
      {
        name: "Preflop",
        isGoodFold: true,
        goodFold: true,
        continueIfCall: "Scénario pédagogique : voyons ce qui arrive quand on call quand même avec KQo OOP…",
        foldNote: "Scénario pédagogique : voyons ce qui arrive quand on call quand même avec KQo OOP…",
        prompt: "Cash 6-max micros, 100 bb. Tu ouvres `K♠ Q♦` au HJ à 2,5 bb. Le CO (Reg serré, 3-bet 5 %) te 3-bet à 7,5 bb. Que fais-tu OOP ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "Q♦"], heroStack: "97,5 bb", heroBet: "Open 2,5 bb", pot: "11,5 bb", street: "PREFLOP · FACE AU 3-BET",
          seats: {
            LJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg tight · 3-bet 5 %", stack: "92,5 bb", bet: "3-bet 7,5 bb" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Preflop (si tu call quand même) : tu paies 5 bb OOP avec KQo (pot 16,5 bb · SPR 5,6).",
        options: [
          {
            label: "Fold discipliné OOP",
            verdict: "best",
            bien: "Tu coupes court à ton Leak #1 : `KQo` offsuit OOP souffre de reverse implied odds massives contre un 3-bet à 5 % (`TT+`, `AK`, `AQ`, `AJs`, `KQs`).",
            attention: "Ne confonds pas `KQs` (qui se défend beaucoup mieux grâce à sa playability suited) et `KQo` offsuit, surtout OOP contre un 3-bettor serré.",
            pourquoi: "Aux micros OOP face à un 3-bet ≤ 5 %, BlackRain ne défend que `AK`, `AQ`, `88+` (`Ch. 2, section 19`) : `KQo` est un fold clair (**Leak #1**).",
            ref: "Ch. 2 · Preflop, sections 19 et 20 · Leak #1"
          },
          {
            label: "Call 5 bb pour voir le flop",
            verdict: "bad",
            leak: 1,
            bien: "Tu gardes deux grosses cartes qui peuvent faire une top pair.",
            attention: "Si tu touches un Roi, tu perds un énorme pot contre `AK` et `AA`/`KK` ; si tu touches une Dame, tu es dominé par `AQ`, `AA`, `KK`, `QQ` — tout ça hors position !",
            pourquoi: "Exactement ton **Leak #1** (`poker.md`) : caller un 3-bet OOP avec un offsuit moyen contre un joueur qui 3-bet peu est un gouffre à jetons (`Ch. 2, section 19`).",
            ref: "Ch. 2 · Preflop, section 19 · Leak #1"
          },
          {
            label: "4-bet bluff à 20 bb",
            verdict: "bad",
            bien: "Tu bloques `KK`, `QQ`, `AK` et `AQ`.",
            attention: "Contre un 3-bet à 5 % face à un open HJ, sa range est très forte : aucun 4-bet bluff contre un joueur tight aux micros !",
            pourquoi: "Pas de 4-bet bluff contre un 3-bettor ≤ 5 % (`Ch. 2, sections 19 et 22`).",
            ref: "Ch. 2 · Preflop, sections 19 et 22"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Tu as callé quand même… Flop `K♥ 9♠ 5♦` (sec). Tu touches top pair bon kicker OOP. Tu checkes, le CO c-bet 5,5 bb (~33 % pot). Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "Q♦"], heroStack: "92,5 bb", heroBet: "Check", pot: "16,5 bb", spr: "5,6", street: "FLOP · 3-BET POT OOP",
          board: { flop: ["K♥", "9♠", "5♦"] },
          seats: {
            LJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg tight · 3-bet 5 %", stack: "87 bb", bet: "C-bet 5,5 bb" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop K♥ 9♠ 5♦ : CO c-bet 5,5 bb (1/3 pot), tu check-call (pot 27,5 bb · reste 87 bb).",
        options: [
          {
            label: "Check-call 5,5 bb",
            verdict: "best",
            bien: "Face à 1/3 pot (20 % requis), tu bats encore `QQ`, `JJ`, `TT`, `AQ`, `AJs` et tu partages avec `KQs`.",
            attention: "Tu vois déjà le piège du call preflop OOP : dès qu'il va envoyer un gros 2e barrel turn, tu seras dans le noir face à `AA`, `KK` et `AK`.",
            pourquoi: "En 3-bet pot, top pair bonne kickée face à un c-bet 1/3 pot est un check-call (Catégorie 2 face à une range serrée ; `Ch. 4, sections 1 et 25`).",
            ref: "Ch. 4 · Flop, sections 1 et 25"
          },
          {
            label: "Check-raise à 15 bb (~2,7x)",
            verdict: "bad",
            leak: 4,
            bien: "Tu essaies de prendre le pot tout de suite.",
            attention: "Tu fais folder toutes ses mains pires (`QQ`, `JJ`, `TT`, `AQ`) et tu te fais payer uniquement par `AA`, `KK`, `AK` qui t'écrasent.",
            pourquoi: "Un raise ne respecte pas la règle des 51 % en value ici et revient à transformer une C2 en bluff (**Leak #4** ; `Ch. 3, section 1`).",
            ref: "Ch. 3 · Postflop, section 1 · Leak #4"
          },
          {
            label: "Check-fold dès le flop",
            verdict: "warn",
            bien: "Tu évites de te faire stacker par `AK` ou `AA`.",
            attention: "Une fois rendu au flop avec top pair face à 1/3 pot, folder tout de suite abandonne trop d'equity contre `QQ`, `JJ`, `TT` et `AQ`.",
            pourquoi: "Face à 1/3 pot (20 % requis), top pair a encore largement assez d'equity pour payer une street (`Ch. 1, section 5` ; `Ch. 4, section 25`).",
            ref: "Ch. 1, sec. 5 · Ch. 4, sec. 25"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `A♣` ! La pire carte possible : maintenant `AQ` et `AJs` te battent aussi, en plus de `AA`, `KK`, `AK` ! Tu checkes, le CO (Reg tight) envoie un gros 2e barrel de 19 bb (~69 % pot). Que fais-tu ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "Q♦"], heroStack: "87 bb", heroBet: "Check", pot: "27,5 bb", street: "TURN · AS CONTRE RANGE SERRÉE",
          board: { flop: ["K♥", "9♠", "5♦"], turn: "A♣" },
          seats: {
            LJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg tight · 3-bet 5 %", stack: "68 bb", bet: "2e barrel 19 bb" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn A♣ : CO tight 2e barrel 19 bb (69 %) → fold discipliné.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Tu coupes tes pertes proprement : sur cet `A♣`, presque 100 % de sa range de 2e barrel (`AA`, `KK`, `AK`, `AQ`, `AJs`) te bat.",
            attention: "Retiens combien le call preflop OOP t'aura coûté (`13 bb` perdus même en floppant top pair !) — c'est toute la valeur du fold preflop.",
            pourquoi: "Reclassement immédiat en Catégorie 4 (`principe Ch. 3, sections 14 et 16`) : contre un 3-bettor serré qui envoie 69 % pot sur l'As, fold sans hésiter (**Leak #2** ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 14 & 16 · Leak #2 (à valider Ch. 5)"
          },
          {
            label: "Call 19 bb : peut-être qu'il a QQ ou JJ",
            verdict: "bad",
            leak: 2,
            bien: "Tu bats `QQ`, `JJ` et `TT` s'il décidait de les tourner en bluff.",
            attention: "Un reg tight ne 2e barrel presque jamais 69 % pot avec `QQ` ou `JJ` sur `K 9 5 A` ! Tu paies 29 % requis avec à peine 2–5 outs souvent dead.",
            pourquoi: "Call trop large (**Leak #2**) face à une range massivement composée d'As et de brelans (`principe Ch. 3, section 10`).",
            ref: "Ch. 3 · Postflop, section 10 · Leak #2"
          },
          {
            label: "Check-raise all-in (87 bb) en représentant JT",
            verdict: "bad",
            leak: 4,
            bien: "Tu mets un maximum de pression sur un simple As faible.",
            attention: "Tu n'as presque jamais `JT` ici après avoir callé un 3-bet OOP, et le CO ne foldera jamais `AA`, `KK`, `AK` ni `AQ`.",
            pourquoi: "Ne bluffe pas un joueur qui a une range très forte en 3-bet pot (**Leak #4** ; `Ch. 3, section 5`).",
            ref: "Ch. 3 · Postflop, section 5 · Leak #4"
          }
        ]
      }
    ]
  },

  /* === MAIN 16 : LJ · Live $1/$2 · Multiway 4-Way & Reclassement (A♦ T♦) [Leak #2] === */
  {
    id: "h16",
    orbit: 3,
    pos: "LJ",
    title: "LJ · Live $1/$2 — Pot 4-Way sur T-9-5 & Discipline Multiway",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["A♦", "T♦"],
    cats: ["live", "leaks"],
    leaks: true,
    lesson: "En pot 4-way (`Ch. 3, section 22`, *24 Rules for Multiway Pots*), **tout descend d'un cran** : un petit bet au flop (~30–35 %) clarifie le coup et valorise ta top pair, mais si la turn complète quintes et deux paires (`8♠`) avec un bet + un call devant toi, une simple top pair devient un fold discipliné (Leak #2) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). Tu es premier de parole au LJ avec `A♦ T♦`. Quelle action et quelle taille ?",
        table: {
          heroPos: "LJ", heroHand: ["A♦", "T♦"], heroStack: "100 bb ($200)", pot: "1,5 bb ($3)", street: "PREFLOP · LIVE $1/$2",
          seats: {
            HJ: { status: "wait" }, CO: { status: "wait" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 4 bb ($8) au LJ, CO, BTN et BB callent (pot 4-way 16,5 bb / $33 · SPR 5,8).",
        options: [
          {
            label: "Open Raise à 4 bb ($8)",
            verdict: "best",
            bien: "Open pur de ta chart LJ (`tous les Axs` en 6-max, `ATs+` même UTG en 9-max) à la taille standard live 3–4x.",
            attention: "En live `$1/$2`, prépare-toi à voir souvent 2 ou 3 callers : adapte immédiatement ton jeu postflop aux règles multiway !",
            pourquoi: "`ATs` est un open pur au LJ (`Ch. 2, section 8`), avec une taille de base de 3 à 4x en live (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Limp 1 bb ($2) pour voir si la table est calme",
            verdict: "bad",
            bien: "Tu risques seulement `$2` preflop.",
            attention: "Tu crées un pot 6-way sans initiative et perds énormément de value avec un gros As suited.",
            pourquoi: "Jamais d'open-limp avec une main jouable (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          },
          {
            label: "Fold : trop tôt pour ATs",
            verdict: "bad",
            bien: "Tu évites de jouer OOP contre toute la table.",
            attention: "Beaucoup trop serré : `A♦ T♦` s'ouvre même en toute première position en full ring !",
            pourquoi: "Au LJ (et même UTG 9-max), `ATs+` est un open pur (`Ch. 2, section 8`).",
            ref: "Ch. 2 · Preflop, section 8"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Pot **4-way** (`16,5 bb` / `$33`) : CO, BTN et BB ont callé ! Flop `T♠ 9♥ 5♣` (dynamique). La BB checke. Tu as top pair top kicker + backdoor nut flush. Que recommande *24 Rules for Multiway Pots* ?",
        table: {
          heroPos: "LJ", heroHand: ["A♦", "T♦"], heroStack: "96 bb ($192)", pot: "16,5 bb ($33)", spr: "5,8", street: "FLOP · 4-WAY LIVE",
          board: { flop: ["T♠", "9♥", "5♣"] },
          seats: {
            HJ: { status: "fold" },
            CO: { status: "villain", tag: "Récréatif", stack: "96 bb" },
            BTN: { status: "villain", tag: "Reg live", stack: "96 bb" },
            SB: { status: "fold" },
            BB: { status: "villain", tag: "Récréatif", stack: "96 bb", bet: "Check" }
          }
        },
        recap: "Flop T♠ 9♥ 5♣ : tu bet petit 5,5 bb ($11, 33 %), CO folde, BTN et BB callent (pot 3-way 33 bb / $66 · reste 90,5 bb).",
        options: [
          {
            label: "Petit value bet ~33 % (5,5 bb / $11)",
            verdict: "best",
            bien: "Sizing optimal en pot 4-way : tu prends de la value sur les `Tx` moins bons, `9x`, gutshots et paires moyennes tout en gardant un coût maîtrisé si un des 3 adversaires a deux paires ou brelan.",
            attention: "En multiway, si tu te fais raiser par un des trois joueurs, ne t'accroche pas : une simple top pair descend vite face à un raise 4-way.",
            pourquoi: "Exactement *24 Rules for Multiway Pots* (`Ch. 3, section 22`, règles 3, 9, 15, 18 et 24) : **petit bet en pot à 4 joueurs et plus** pour clarifier le coup et extraire de la value sans gonfler le pot trop vite.",
            ref: "Ch. 3, sec. 22 · Ch. 4, sec. 10"
          },
          {
            label: "Gros bet 85 % (14 bb / $28) pour chasser les tirages",
            verdict: "warn",
            bien: "Tu fais payer très cher les tirages quinte (`QJ`, `J8`, `87`).",
            attention: "En 4-way sur `T 9 5`, un gros sizing fait folder les mains moyennes (`9x`, `KT`/`QT` parfois) et te fait payer surtout par `T9`, `99`, `55`, `87` et gros combo draws !",
            pourquoi: "En multiway, **bet plus petit** (`Ch. 3, section 22`, règle 3) : plus il y a de joueurs, plus quelqu'un risque d'avoir très fort.",
            ref: "Ch. 3, sec. 22 · Ch. 4, sec. 10"
          },
          {
            label: "Check-fold dès le flop",
            verdict: "bad",
            bien: "Tu évites tout risque dans un pot 4-way.",
            attention: "Trop faible : TPTK avec backdoor nut flush est encore nettement devant la majorité des ranges de call live au flop.",
            pourquoi: "Aux micros et en live, value bet le flop même en multiway (`Ch. 3, section 22`, règle 18 ; `Ch. 4, section 10`).",
            ref: "Ch. 3, sec. 22 · Ch. 4, sec. 10"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `8♠` ! Carte catastrophique en 3-way (complète `QJ`, `J7`, `76`, deux paires `T8`, `98` et ouvre un flush draw à pique). BB checke, tu checkes (reclassement), le **BTN (Reg live) bet 22 bb (`$44`, 67 % pot)** et la **BB call 22 bb (`$44`)** ! Que fais-tu ?",
        table: {
          heroPos: "LJ", heroHand: ["A♦", "T♦"], heroStack: "90,5 bb ($181)", heroBet: "Check", pot: "77 bb ($154)", street: "TURN · 3-WAY CONNECTÉ",
          board: { flop: ["T♠", "9♥", "5♣"], turn: "8♠" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Reg live", stack: "68,5 bb", bet: "Bet 22 bb ($44)" },
            SB: { status: "fold" },
            BB: { status: "villain", tag: "Récréatif", stack: "68,5 bb", bet: "Call 22 bb ($44)" }
          }
        },
        recap: "Turn 8♠ : tu check, BTN bet 22 bb, BB call → fold discipliné avec simple top pair en 3-way.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Tu appliques parfaitement les règles multiway : face à un gros bet du BTN + un call de la BB sur `T 9 5 8`, une simple top pair (sans pique ni straight draw) est battue presque tout le temps.",
            attention: "En heads-up, TPTK pourrait parfois check-call une street — mais en 3-way avec un bet ET un call devant toi, **tout descend d'un cran** : le check-call devient un fold.",
            pourquoi: "Règles 1, 4 et 11 de *24 Rules for Multiway Pots* (`Ch. 3, section 22` ; correction audit C2) : **tout descend d'un cran** (un check-call heads-up devient un fold en multiway), plus tight face aux bets et la BB partage la défense (**Leak #2** ; *à valider Ch. 5*).",
            ref: "Ch. 3, secs. 14 & 22 · Leak #2 (à valider Ch. 5)"
          },
          {
            label: "Call 22 bb ($44) : j'ai quand même top pair top kicker !",
            verdict: "bad",
            leak: 2,
            bien: "Tu as de bonnes pot odds apparentes (`22 ÷ 99 = 22,2 %`) si personne n'a quinte ni deux paires.",
            attention: "Sur un board à 4 cartes connectées (`T 9 8 5`) avec un gros bet 67 % dans 2 joueurs + un call, ton TPTK est souvent drawing dead ou à 2–5 outs !",
            pourquoi: "Tombe directement dans ton **Leak #2** (call trop large) et oublie la règle #1 du multiway (`Ch. 3, sections 14 et 22`).",
            ref: "Ch. 3, secs. 14 & 22 · Leak #2"
          },
          {
            label: "Check-raise bluff à 65 bb ($130)",
            verdict: "bad",
            bien: "Tu représentes une quinte (`QJ` ou `J7`).",
            attention: "Bluffer dans deux joueurs dont l'un a misé gros et l'autre a callé sur `T 9 8 5` en live `$1/$2` est suicidaire : au moins un des deux ne foldera jamais.",
            pourquoi: "En multiway, les bluffs abandonnent (`Ch. 3, section 22`, règle 1 ; `Ch. 3, section 5`).",
            ref: "Ch. 3 · Postflop, sections 5 et 22"
          }
        ]
      }
    ]
  },

  /* === MAIN 17 : BB · Micros 6-max · Défense BB & Résister au Bluff vs PFR (Q♠ T♠) [Leaks #4, #2] === */
  {
    id: "h17",
    orbit: 3,
    pos: "BB",
    title: "BB · Défense BB vs LJ — Float Flop & Résister au Bluff Turn",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["Q♠", "T♠"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Face à un petit c-bet 1/3 pot au flop, un gutshot aux nuts + backdoor flush (`Q♠ T♠` sur `K♠ 9♦ 4♣`) a le prix pour check-call (`Ch. 4, section 25`). Mais si la turn est une brique (`4♥`) et que le LJ envoie un gros 2e barrel, **ne bluffe pas le preflop raiser** (Leak #4) et ne paie pas hors cotes (Leak #2) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le LJ (Reg solide) ouvre à 2,5 bb, tout le monde folde jusqu'à toi à la BB avec `Q♠ T♠`. Que fais-tu ?",
        table: {
          heroPos: "BB", heroHand: ["Q♠", "T♠"], heroStack: "99 bb", heroBet: "BB 1 bb", heroBetKind: "blind", pot: "4 bb", street: "PREFLOP · DÉFENSE BB",
          seats: {
            LJ: { status: "villain", tag: "Reg solide", stack: "97,5 bb", bet: "Open 2,5 bb" },
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }
          }
        },
        recap: "Preflop : LJ open 2,5 bb, tu défends en BB avec Q♠ T♠ (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Call 1,5 bb",
            verdict: "best",
            bien: "Défense standard en BB : tu fermes l'action avec un broadway suited qui a de bonnes cotes (27 % requis) et fait de fortes flushes/quintes.",
            attention: "Contre une range d'open serrée du LJ (16–18 %), méfie-toi des top pairs dominées (`KQ`, `AQ`) et reste discipliné OOP.",
            pourquoi: "`QTs` fait partie du cœur de ta défense BB face à un open 2,5 bb du LJ (`Ch. 2, section 10`).",
            ref: "Ch. 2 · Preflop, section 10"
          },
          {
            label: "3-bet bluff à 11 bb OOP",
            verdict: "warn",
            bien: "Tu bloques quelques `KK`/`QQ` et reprends l'initiative.",
            attention: "Contre un open du LJ (range forte), `QTs` préfère garder sa playability en call plutôt que de jouer un gros 3-bet pot OOP dominé.",
            pourquoi: "Face au LJ, ta range de 3-bet en BB reste serrée et polarisée (`Ch. 2, sections 10 et 16`).",
            ref: "Ch. 2 · Preflop, sections 10 et 16"
          },
          {
            label: "Fold : le LJ est trop serré",
            verdict: "bad",
            bien: "Tu évites de jouer OOP contre une range forte.",
            attention: "Beaucoup trop tight en BB avec un broadway suited face à un open de 2,5 bb seulement.",
            pourquoi: "En BB, tu as déjà 1 bb investi et fermes l'action : `QTs` est un call facile (`Ch. 2, section 10`).",
            ref: "Ch. 2 · Preflop, section 10"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `K♠ 9♦ 4♣` (sec, gros avantage de range du LJ). Tu checkes 100 % en BB ; le LJ c-bet petit : 1,8 bb (~33 % pot = **20 % requis**). Tu as **gutshot à la nut straight (`J`) + backdoor flush + 1 overcard/backdoors**. Quelle action ?",
        table: {
          heroPos: "BB", heroHand: ["Q♠", "T♠"], heroStack: "97,5 bb", heroBet: "Check", pot: "5,5 bb", spr: "17,7", street: "FLOP · GUTSHOT + BDFD",
          board: { flop: ["K♠", "9♦", "4♣"] },
          seats: {
            LJ: { status: "villain", tag: "Reg solide", stack: "95,7 bb", bet: "C-bet 1,8 bb" },
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }
          }
        },
        recap: "Flop K♠ 9♦ 4♣ : LJ c-bet 1,8 bb (33 %), tu check-call avec gutshot + BDFD (pot 9,1 bb · reste 95,7 bb).",
        options: [
          {
            label: "Check-call 1,8 bb",
            verdict: "best",
            bien: "Face à 1/3 pot (seulement 20 % requis), un gutshot aux nuts (`J`) + backdoor flush à pique + `Q`/`T` (contre ses c-bets air) a le prix pour voir la turn.",
            attention: "Si la turn est une brique qui tue ton backdoor flush et qu'il envoie un gros 2e barrel, prépare-toi à check-fold sans regret.",
            pourquoi: "Exactement `Ch. 4, section 25` (exemple `6♥ 7♥` sur `T♥ 5♦ 3♠`) : face à un petit c-bet 1/3 pot (20 % requis), gutshot aux nuts + backdoor flush se défend en check-call !",
            ref: "Ch. 4 · Flop, section 25"
          },
          {
            label: "Check-raise bluff à 6 bb",
            verdict: "bad",
            leak: 4,
            bien: "Tu bloques `KQ` et mets de la pression sur ses petits c-bets air.",
            attention: "Sur un board sec K-high (`K 9 4`), c'est le board du LJ (il a `AA`, `KK`, `AK`, `KQ`, `KJ`) : la BB check-raise très peu (~5 %) et tu te heurtes à ton Leak #4 !",
            pourquoi: "Sur les boards qui favorisent le preflop raiser, on check-raise très rarement (`Ch. 4, sections 5 et 26` ; **Leak #4** : éviter de bluffer le preflop raiser).",
            ref: "Ch. 4, secs. 5 & 26 · Leak #4"
          },
          {
            label: "Check-fold dès le flop",
            verdict: "warn",
            bien: "Tu ne risques pas 1,8 bb OOP contre une range forte.",
            attention: "Un peu trop serré face à 1/3 pot : si tu foldes tous tes gutshots + backdoor flush sur un petit c-bet, le LJ fait un profit automatique avec toute sa range.",
            pourquoi: "Face à 1/3 pot (MDF 75 %), les draws moyens avec gutshot aux nuts + backdoor flush continuent (`Ch. 1, section 8` ; `Ch. 4, section 25`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, sec. 25"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `4♥` ! Le board se paire et tue ton backdoor flush. Tu n'as plus que **4 outs (8,7 %)** pour le Valet. Tu checkes OOP et le LJ (Reg solide) envoie un gros 2e barrel de 6 bb (**66 % pot → 28,6 % requis**). Que fais-tu ?",
        table: {
          heroPos: "BB", heroHand: ["Q♠", "T♠"], heroStack: "95,7 bb", heroBet: "Check", pot: "9,1 bb", street: "TURN · GROS 2E BARREL",
          board: { flop: ["K♠", "9♦", "4♣"], turn: "4♥" },
          seats: {
            LJ: { status: "villain", tag: "Reg solide", stack: "89,7 bb", bet: "2e barrel 6 bb" },
            HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }
          }
        },
        recap: "Turn 4♥ : LJ 2e barrel 6 bb (66 %) → check-fold discipliné (8,7 % vs 28,6 % requis).",
        options: [
          {
            label: "Check-fold discipliné",
            verdict: "best",
            bien: "Discipline exemplaire : 4 outs = 8,7 % d'equity face à 28,6 % requis (`6 ÷ 21,1`), sans backdoor flush et sur un board pairé où même une quinte peut perdre contre un full (`KK`, `99`, `K4`).",
            attention: "Ne te dis jamais « j'ai déjà payé le flop, je dois me battre pour le pot » : chaque street est une nouvelle décision basée sur tes cotes réelles.",
            pourquoi: "Tu évites à la fois ton **Leak #2** (call hors cotes : 8,7 % vs 28,6 % ; `Ch. 1, sections 3 et 5`) et ton **Leak #4** (ne pas bluffer le preflop raiser sur son board ; `Ch. 3, sections 5 et 10`).",
            ref: "Ch. 1, secs. 3 & 5 · Ch. 3, sec. 10 · Leaks #2 & #4"
          },
          {
            label: "Check-raise bluff à 18 bb en représentant un 4",
            verdict: "bad",
            leak: 4,
            bien: "Tu racontes l'histoire crédible d'un `4x` (`A4s`, `54s`) de la BB.",
            attention: "Aux micros, un reg solide qui 2e barrel 66 % sur `K 9 4 4` depuis le LJ a une range lourde (`AK`, `KQ`, `AA`, `KK`, `99`) qui ne lâchera presque jamais !",
            pourquoi: "C'est directement ton **Leak #4** (`poker.md`) : bluffer un joueur qui a raisé preflop et envoie deux gros barrels fonctionne rarement (`Ch. 3, section 5` ; `Ch. 4, section 26`).",
            ref: "Ch. 3, sec. 5 · Leak #4"
          },
          {
            label: "Call 6 bb pour toucher mon Valet à la river",
            verdict: "bad",
            leak: 2,
            bien: "Si un Valet tombe river, tu peux gagner un joli pot contre `AK`.",
            attention: "Même avec des implied odds généreuses, payer `6 bb` pour 4 outs (`8,7 %` vs `28,6 %` requis) est massivement perdant — il faudrait gagner plus de `48 bb` à chaque Valet touché !",
            pourquoi: "Erreur mathématique de pot odds/implied odds (`Ch. 1, sections 5 et 6`) et **Leak #2** (call trop large).",
            ref: "Ch. 1, secs. 5 & 6 · Leak #2"
          }
        ]
      }
    ]
  },

  /* === MAIN 18 : SB · Micros 6-max · 4-Bet Pot SB vs BB Exception AQs (A♥ Q♥) [Audit C9] === */
  {
    id: "h18",
    orbit: 3,
    pos: "SB",
    title: "SB · 4-Bet Pot SB vs BB — L'exception AQs & Jeu à Bas SPR",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♥", "Q♥"],
    cats: ["micros"],
    leaks: false,
    lesson: "Dans presque tous les spots, `AQs` et `TT` callent un 3-bet — **sauf en SB vs BB**, où ils sont des **4-bets purs** (`Ch. 2, section 20`, nuance Audit C9) ! En 4-bet pot à SPR 1,7 avec TPTK, un petit c-bet flop suivi d'un value shove turn met tout le tapis proprement.",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tout le monde folde jusqu'à toi à la SB ; tu ouvres `A♥ Q♥` à 3 bb. La BB (Reg actif, 3-bet 11 % BvB) te 3-bet à 9 bb. Que dit la Bible pour ce spot précis ?",
        table: {
          heroPos: "SB", heroHand: ["A♥", "Q♥"], heroStack: "97 bb", heroBet: "Open 3 bb", pot: "12 bb", street: "PREFLOP · SB VS 3-BET BB",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg actif · 3-bet 11 %", stack: "91 bb", bet: "3-bet 9 bb" }
          }
        },
        recap: "Preflop : tu 4-bet à 23 bb en SB avec A♥ Q♥, BB call (pot 46 bb · SPR 1,7).",
        options: [
          {
            label: "4-bet à 23 bb (~2,5x OOP)",
            verdict: "best",
            bien: "Exception majeure de la chart SB vs BB : tu punis sa range large de 3-bet en guerre des blinds, évites de jouer un gros pot OOP et prends une grosse value sur `AJ`, `AT`, `KQ`, `QJ`.",
            attention: "Si la BB te 5-bet all-in (attention Audit C1 : face à un 4-bet, le raise est un 5-bet !), évalue son profil : contre un reg agressif BvB `AQs` se défend bien, mais contre un nit le fold existe.",
            pourquoi: "Nuance clé de `Ch. 2, section 20` (confirmée par l'audit C9) : `AQs` et `TT` callent partout **sauf SB vs BB où ce sont des 4-bets purs** ! Taille OOP : **2,5 à 2,8x** le 3-bet (`Ch. 2, section 22`).",
            ref: "Ch. 2 · Preflop, sections 20 et 22"
          },
          {
            label: "Call 6 bb OOP : AQs se calle toujours face au 3-bet",
            verdict: "warn",
            bien: "C'est vrai dans presque tous les autres spots 6-max (`CO vs BTN`, `LJ vs BTN`, etc.), et `AQs` joue bien postflop.",
            attention: "En guerre des blinds (SB vs BB), les ranges sont beaucoup plus larges : caller OOP avec `AQs` laisse la BB réaliser gratuitement son equity en position.",
            pourquoi: "La seule exception à « always call `AQs` et `TT` » est précisément **SB vs BB**, où la chart les 4-bet en pur (`Ch. 2, section 20`).",
            ref: "Ch. 2 · Preflop, section 20"
          },
          {
            label: "Fold : je suis OOP face à un 3-bet",
            verdict: "bad",
            bien: "Tu évites un 3-bet pot hors position.",
            attention: "Erreur énorme : en SB vs BB, `A♥ Q♥` est un monstre du top 3 % des ranges en présence !",
            pourquoi: "Jamais de fold avec `AQs` en SB vs BB (`Ch. 2, section 20`).",
            ref: "Ch. 2 · Preflop, section 20"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "La BB call ton 4-bet ! Flop `Q♣ 8♥ 3♠` (sec). Pot : `46 bb`, tapis effectifs : `77 bb` (**SPR = 1,7**). Tu as top pair top kicker + backdoor flush OOP. Quelle action ?",
        table: {
          heroPos: "SB", heroHand: ["A♥", "Q♥"], heroStack: "77 bb", pot: "46 bb", spr: "1,7", street: "FLOP · 4-BET POT SPR 1,7",
          board: { flop: ["Q♣", "8♥", "3♠"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg actif", stack: "77 bb" }
          }
        },
        recap: "Flop Q♣ 8♥ 3♠ : tu c-bet petit 12 bb (~26 % pot), BB call (pot 70 bb · reste 65 bb).",
        options: [
          {
            label: "Petit c-bet 25–33 % (12 bb)",
            verdict: "best",
            bien: "À SPR 1,7 sur board très sec en 4-bet pot, un petit c-bet garde toutes ses paires moyennes (`JJ`, `TT`, `99`), ses `KQ`/`QJ` et ses flotteurs (`AK`, `AJ`), tout en préparant un shove turn de ~93 % pot.",
            attention: "Si la BB te raise all-in au flop, c'est un snap-call évident à SPR 1,7 avec TPTK en guerre des blinds.",
            pourquoi: "En 4-bet pot à très bas SPR sur board sec, un petit c-bet (~25–33 %) optimise la pot geometry sur 2 streets et garde la range de call adverse large (`Ch. 3, sections 19 et 20` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, secs. 19 & 20 · Ch. 4, sec. 6"
          },
          {
            label: "Shove all-in direct (77 bb = 167 % pot)",
            verdict: "warn",
            bien: "Tu empêches `AK` ou `JJ` de voir une turn gratuite.",
            attention: "Un overbet shove à 167 % pot fait folder `JJ`, `TT`, `99` et `AK` sans cœur qui auraient payé un petit c-bet 25–33 %.",
            pourquoi: "Deux bets calibrés (flop petit + turn shove) gagnent plus que l'overbet direct (`Ch. 3, section 20`).",
            ref: "Ch. 3 · Postflop, section 20"
          },
          {
            label: "Check-fold s'il mise gros",
            verdict: "bad",
            bien: "Tu évites de perdre ton tapis contre `AA`, `KK` ou `QQ`.",
            attention: "À SPR 1,7 en BvB, tu ne peux jamais folder TPTK sur `Q 8 3` — d'autant que la BB aurait presque toujours 5-bet `AA`/`KK` preflop !",
            pourquoi: "À bas SPR, top pair top kicker est une main de stack-off clair (`Ch. 1, section 14` ; `Ch. 3, section 15`).",
            ref: "Ch. 1, sec. 14 · Ch. 3, sec. 15"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `5♦` (brique totale). Le pot fait `70 bb` et il te reste `65 bb` (**93 % du pot**) derrière. C'est à toi OOP avec TPTK. Quelle action ?",
        table: {
          heroPos: "SB", heroHand: ["A♥", "Q♥"], heroStack: "65 bb", pot: "70 bb", street: "TURN · SPR < 1",
          board: { flop: ["Q♣", "8♥", "3♠"], turn: "5♦" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            BB: { status: "villain", tag: "Reg actif", stack: "65 bb" }
          }
        },
        recap: "Turn 5♦ : moins d'un pot derrière en 4-bet pot → value shove All-in (65 bb).",
        options: [
          {
            label: "Value bet all-in (65 bb — ~93 % pot)",
            verdict: "best",
            bien: "Conclusion parfaite de ton 4-bet pot : tu prends le maximum sur `KQ`, `QJ`, `JJ`, `TT` et empêches `AK`/`AJ` de réaliser leur equity gratuitement.",
            attention: "S'il te montre un rare `88` ou `KK` slowplayé, c'est un setup normal à SPR 1,7 en guerre des blinds — ne remets pas en question la ligne.",
            pourquoi: "Avec moins d'un pot derrière en 4-bet pot BvB et TPTK, tu bats largement plus de 51 % de sa range de call (`principe Ch. 3, sections 1 et 20` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 1 & 20 (à valider Ch. 5)"
          },
          {
            label: "Check-call pour le laisser bluffer ses AK ratés",
            verdict: "warn",
            bien: "Tu peux induire un bluff d'un reg agressif avec `AK`/`AJ`.",
            attention: "Le risque est élevé qu'il check-back tous ses `JJ`, `TT`, `99` et `AK` pour prendre une river gratuite et tu perds une énorme value.",
            pourquoi: "Aux micros, fastplay tes grosses mains plutôt que de risquer un check-back gratuit (`Ch. 4, sections 13 et 19` ; *à valider Ch. 5*).",
            ref: "Ch. 4, secs. 13 & 19 (à valider Ch. 5)"
          },
          {
            label: "Check-fold s'il shove",
            verdict: "bad",
            bien: "Tu conserves 65 bb si tu es battu.",
            attention: "Impensable à SPR < 1 en 4-bet pot BvB avec TPTK : tu abandonnes un pot énorme dans lequel tu es largement favori !",
            pourquoi: "À bas SPR, TPTK est un stack-off automatique en 4-bet pot (`Ch. 1, section 14` ; `Ch. 3, section 15`).",
            ref: "Ch. 1, sec. 14 · Ch. 3, sec. 15"
          }
        ]
      }
    ]
  },

  /* ===================================================================
     ORBITE 4 (MAINS 19 À 24) : BTN → CO → HJ → LJ → BB → SB
     =================================================================== */

  /* === MAIN 19 : BTN · Micros 6-max · Delayed C-bet Turn (A♦ K♣) [VILLAIN FOLD #5] === */
  {
    id: "h19",
    orbit: 4,
    pos: "BTN",
    title: "BTN · AK Raté sur Board Bas Connecté & Delayed C-bet Turn (Fold Turn)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♦", "K♣"],
    cats: ["micros"],
    leaks: false,
    lesson: "Sur un board bas et connecté (`7♠ 6♥ 4♣`, board du caller où la BB check-raise > 15 %, Audit C4), check-back ton `AK` raté (`Ch. 4, sections 12 et 14`). Si la BB re-checke une turn haute (`Q♠`), ton **delayed c-bet** profite d'environ **60 % de fold** (`Ch. 4, section 2`) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tout le monde folde jusqu'à toi au BTN avec `A♦ K♣`. Que fais-tu ?",
        table: {
          heroPos: "BTN", heroHand: ["A♦", "K♣"], heroStack: "100 bb", pot: "1,5 bb", street: "PREFLOP",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", tag: "Reg micros", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 2,5 bb au BTN avec AKo, SB folde, BB call (pot 5,5 bb · SPR 17,7).",
        options: [
          {
            label: "Open Raise à 2,5 bb",
            verdict: "best",
            bien: "Open automatique du haut de ta range au BTN à ta taille unique online (2 à 2,5 bb).",
            attention: "Si la SB ou la BB te 3-bet, `AKo` est un 4-bet pur en fin de parole contre fin de parole à 100 bb (`Ch. 2, section 20`).",
            pourquoi: "Une seule taille d'open online (2,5 bb au BTN) pour toute ta range (`Ch. 2, sections 5 et 8`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Open Raise à 4,5 bb pour ne pas être callé trop large",
            verdict: "warn",
            bien: "Tu fais grossir le pot avec une main premium.",
            attention: "Changer de sizing avec tes premiums te rend immédiatement lisible online et grossit tes pertes quand tu rates le flop (~67 % du temps, `Ch. 4, section 1`).",
            pourquoi: "Règle online : taille d'open unique par position (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, section 5"
          },
          {
            label: "Limp 1 bb pour trapper les blinds",
            verdict: "bad",
            bien: "Tu déguises la force de ta main preflop.",
            attention: "Tu offres un flop gratuit à la BB et un prix cassé à la SB alors qu'`AKo` veut bâtir un pot en position.",
            pourquoi: "Jamais d'open-limp (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `7♠ 6♥ 4♣` (**bas et connecté** — board du caller où la BB check-raise > 15 % !). Tu as raté ton `A♦ K♣` (aucun draw, juste 2 overcards). La BB checke. Quelle action IP ?",
        table: {
          heroPos: "BTN", heroHand: ["A♦", "K♣"], heroStack: "97,5 bb", pot: "5,5 bb", spr: "17,7", street: "FLOP · BOARD DU CALLER",
          board: { flop: ["7♠", "6♥", "4♣"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg micros", stack: "97,5 bb", bet: "Check" }
          }
        },
        recap: "Flop 7♠ 6♥ 4♣ : BB check, tu check-back ton AK raté (pot 5,5 bb · reste 97,5 bb).",
        options: [
          {
            label: "Check-back",
            verdict: "best",
            bien: "Tu protèges ton équité d'overcards (6 outs pour TPTK), évites un check-raise pénible sur le meilleur board de la BB, et gardes une belle occasion de delayed c-bet à la turn !",
            attention: "Note bien la distinction (Audit C4) : sur un petit board *pairé* (`669`, `442`) un petit c-bet reste jouable, mais sur un board *bas et connecté* (`764`, `754`, `654`), check-back tes mains ratées !",
            pourquoi: "Règle exacte de ta Bible (`Ch. 4, sections 5, 11, 12 et 14` ; Audit C4) : sur les boards bas et connectés (`765`, `764`, `754`), la BB a l'avantage de nuts et check-raise > 15 % ; `AK` sans paire se check-back bien IP (`Ch. 4, section 18`).",
            ref: "Ch. 4 · Flop, sections 5, 11, 12 et 14"
          },
          {
            label: "C-bet 33 % (1,8 bb) par automatisme",
            verdict: "warn",
            bien: "Tu peux parfois prendre le pot immédiatement contre ses airs complets.",
            attention: "Tu t'exposes à un check-raise fréquent (> 15 %) qui te force à jeter 6 outs propres d'overcards (`A`, `K`) sur un board qui frappe très fort la BB (`85`, `76`, `74`, `64`, `53`, sets).",
            pourquoi: "Le c-bet automatique de toute la range ne s'applique pas aux boards bas et connectés du caller (`Ch. 4, sections 5 et 12`).",
            ref: "Ch. 4 · Flop, sections 5 et 12"
          },
          {
            label: "Gros c-bet 80 % (4,4 bb) pour faire folder ses petites paires",
            verdict: "bad",
            bien: "Tu mets de la pression sur ses `4x` et gutshots.",
            attention: "Tu risques 4,4 bb sans main sur le pire board possible pour la range du BTN : ses deux paires, brelans et gros draws te punissent durement.",
            pourquoi: "Sans main, évite de c-bet gros sur les boards wet et connectés du caller (`Ch. 4, section 12`).",
            ref: "Ch. 4 · Flop, section 12"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `Q♠` ! Une carte haute qui avantage nettement ta range du BTN. La BB checke encore après le check-check du flop (range très capée !). Que fais-tu IP ?",
        table: {
          heroPos: "BTN", heroHand: ["A♦", "K♣"], heroStack: "97,5 bb", pot: "5,5 bb", street: "TURN · DELAYED C-BET",
          board: { flop: ["7♠", "6♥", "4♣"], turn: "Q♠" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, SB: { status: "fold" },
            BB: { status: "villain", tag: "Reg micros", stack: "97,5 bb", bet: "Check" }
          }
        },
        recap: "Turn Q♠ : BB re-checke → tu fais un delayed c-bet de 3,5 bb (~64 % pot) et la BB fold !",
        options: [
          {
            label: "Delayed c-bet 60–66 % (3,5 bb)",
            verdict: "best",
            bien: "Tu attaques une range de BB très faible/capée sur une scare card (`Q♠`) qui frappe ton range de check-back (`Q7`, `Q6`, `KQ`, `AQ`), avec un taux de fold massif de la population (~60 %) !",
            attention: "Si la BB paie malgré tout ce delayed c-bet, elle a souvent une Dame ou un `7x` tenace : n'insiste pas en 2e barrel bluff river sans amélioration.",
            pourquoi: "Chiffre vérifié de ta Bible (`Ch. 4, section 2` ; `Ch. 3, section 11` ; Audit R8) : **après un check-check au flop et un check turn, la population folde environ 60 %** au delayed c-bet (*Optimizing AK*, l. 2544-2567 ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, sec. 11 · Ch. 4, sec. 2 (à valider Ch. 5)",
            villainFold: {
              potWon: "5,5 bb",
              message: "Après ton delayed c-bet sur la `Q♠`, la BB réfléchit brièvement et fold sa petite paire/tirage faible — tu remportes le pot de 5,5 bb sans showdown !"
            }
          },
          {
            label: "Check-back pour essayer d'aller au showdown avec As-haut",
            verdict: "warn",
            bien: "Tu ne risques rien et tu bats ses tirages ratés (`98`, `T8`, `J9`) au showdown.",
            attention: "Tu laisses une river gratuite à toutes ses mains qui ont encore 6 à 8 outs contre toi (`8x`, `5x`, `3x`) et tu manques un spot de delayed c-bet ultra-rentable (~60 % de fold !).",
            pourquoi: "Un delayed c-bet de 64 % pot n'a besoin que de 39 % de folds pour être profitable tout de suite, contre ~60 % observés (`Ch. 1, section 8` ; `Ch. 4, section 2`).",
            ref: "Ch. 1, sec. 8 · Ch. 4, sec. 2"
          },
          {
            label: "Overbet 180 % (10 bb)",
            verdict: "bad",
            bien: "Tu mets une pression maximale sur ses `7x`.",
            attention: "Complètement disproportionné : 3,5 bb obtient déjà ~60 % de folds pour presque trois fois moins de risque !",
            pourquoi: "Un sizing de 60–66 % pot suffit largement contre une range capée (`Ch. 1, section 8` ; `principe Ch. 3, section 13`).",
            ref: "Ch. 1, sec. 8 · Ch. 3, sec. 13"
          }
        ]
      }
    ]
  },

  /* === MAIN 20 : CO · Live $1/$2 · Overpair KK sur Board Monotone (K♥ K♦) [Leaks #2, #4, #5] === */
  {
    id: "h20",
    orbit: 4,
    pos: "CO",
    title: "CO · Live $1/$2 — Overpair sans Trèfle sur Board Monotone",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["K♥", "K♦"],
    cats: ["live", "leaks"],
    leaks: true,
    lesson: "Sur un flop monotone (`T♣ 7♣ 3♣`), aucune range ne peut bet gros (`Ch. 3, section 22` règle 12 ; `Ch. 4, section 14`) : petit c-bet 30 % ou check. Sans aucun trèfle, contrôle le pot à la turn — et si un 4e trèfle tombe river face à un gros bet d'un récréatif passif, sache folder les Rois (Leaks #2 et #5) !",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). Le LJ folde, le HJ (Récréatif passif) limp 1 bb (`$2`). Tu es au CO avec `K♥ K♦`. Quelle action et quelle taille ?",
        table: {
          heroPos: "CO", heroHand: ["K♥", "K♦"], heroStack: "100 bb ($200)", pot: "2,5 bb ($5)", street: "PREFLOP · LIVE $1/$2",
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "Récréatif passif", stack: "99 bb", bet: "Limp 1 bb ($2)" },
            BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu iso-raise à 5 bb ($10) au CO, seul le HJ (Récréatif) call (pot 11,5 bb / $23 · SPR 8,3).",
        options: [
          {
            label: "Iso-raise à 5–6 bb ($10–$12)",
            verdict: "best",
            bien: "Taille standard live (3–4x + 1–2 bb pour le limper) qui isole le récréatif en position et bâtit tout de suite le pot avec les Rois.",
            attention: "Si toute la table paie `$10` systématiquement ce soir-là, ajuste ton iso-raise standard à `$12–$15` pour toute ta range d'isolation.",
            pourquoi: "En live `$1/$2`, on iso-raise ses premiums à 4x + 1–2 bb par limper (`Ch. 2, sections 5 et 6`).",
            ref: "Ch. 2 · Preflop, sections 5 et 6"
          },
          {
            label: "Overlimp 1 bb ($2) pour piéger le BTN",
            verdict: "bad",
            bien: "Tu gardes le BTN et les blinds dans le coup.",
            attention: "Piège classique qui se retourne contre toi : tu vois un flop 5-way où tes Rois perdent énormément d'equity et de value preflop.",
            pourquoi: "Jamais d'overlimp avec une monster : iso-raise toujours pour value (`Ch. 2, sections 2 et 6`).",
            ref: "Ch. 2 · Preflop, sections 2 et 6"
          },
          {
            label: "Open énorme à 12 bb ($24) pour éviter les bad beats",
            verdict: "warn",
            bien: "Tu gagnes souvent le pot tout de suite ou joues un gros pot heads-up.",
            attention: "En live, un iso-raise surdimensionné hors norme fait folder les mains dominées (`KT`, `QJ`, `99`) qui t'auraient payé `$10–$12`.",
            pourquoi: "Garde un sizing cohérent qui extrait de la value sur sa range de limp-call (`Ch. 2, sections 5 et 6`).",
            ref: "Ch. 2 · Preflop, sections 5 et 6"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `T♣ 7♣ 3♣` (**monotone** !). Tu n'as **aucun trèfle** (`K♥ K♦`). Le HJ (Récréatif passif) checke. Quelle taille de c-bet ou action IP ?",
        table: {
          heroPos: "CO", heroHand: ["K♥", "K♦"], heroStack: "95 bb ($190)", pot: "11,5 bb ($23)", spr: "8,3", street: "FLOP · BOARD MONOTONE",
          board: { flop: ["T♣", "7♣", "3♣"] },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "Récréatif passif", stack: "95 bb", bet: "Check" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop T♣ 7♣ 3♣ : HJ check, tu c-bet petit 3,5 bb ($7, ~30 %), HJ call (pot 18,5 bb / $37 · reste 91,5 bb).",
        options: [
          {
            label: "Petit c-bet 25–33 % (3,5 bb / $7)",
            verdict: "best",
            bien: "Sur board monotone, un petit sizing prend de la value sur ses `Tx`, `JJ`, `99`, `88` et ses trèfles isolés (`A♣x`, `Q♣x`) sans t'engager lourdement contre une couleur floppée.",
            attention: "Si le récréatif passif te check-raise dès ce flop monotone, ne t'accroche pas sans trèfle : sa range est massivement couleur faite ou brelan.",
            pourquoi: "Règle exacte de ta Bible (`Ch. 3, section 22`, règle 12 ; `Ch. 4, sections 6 et 14`) : **board monotone → petit c-bet (~1/3 pot) ou check** ; un gros bet ne fait continuer que les mains fortes.",
            ref: "Ch. 3, sec. 22 · Ch. 4, secs. 6 et 14"
          },
          {
            label: "Check-back pour contrôler le pot",
            verdict: "warn",
            bien: "Très défendable théoriquement sans le `K♣` pour protéger ta range de check-back.",
            attention: "En live `$1/$2` contre un récréatif passif, un petit bet 30 % extrait de la value sur toutes ses paires (`Tx`, `7x`, `99`, `88`) et refuse une carte gratuite au `A♣`/`Q♣`/`J♣`.",
            pourquoi: "Le check est jouable sur monotone (`Ch. 4, section 14`), mais contre un récréatif passif, un petit bet value/protection reste légèrement supérieur (`Ch. 4, section 13`).",
            ref: "Ch. 4 · Flop, sections 6, 13 et 14"
          },
          {
            label: "Gros bet 85 % (10 bb / $20) pour chasser les trèfles",
            verdict: "bad",
            bien: "Tu fais payer très cher un tirage à un seul trèfle.",
            attention: "Sur un board monotone, un gros bet fait folder ses `Tx` sans trèfle et ses paires moyennes, et tu te fais payer presque uniquement par une couleur floppée ou `A♣`/`Q♣` + paire !",
            pourquoi: "Sur board monotone, n'importe quelle range a du mal à bet gros (`Ch. 3, section 22`, règle 12 ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 22 · Ch. 4, sec. 6"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `4♦` (brique). Le HJ (Récréatif passif) checke encore. Pot : `18,5 bb` (`$37`). Tu as `K♥ K♦` (zéro trèfle) IP. Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["K♥", "K♦"], heroStack: "91,5 bb ($183)", pot: "18,5 bb ($37)", street: "TURN · POT CONTROL",
          board: { flop: ["T♣", "7♣", "3♣"], turn: "4♦" },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "Récréatif passif", stack: "91,5 bb", bet: "Check" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn 4♦ : HJ check, tu check-back (pot control sans trèfle ; pot 18,5 bb · reste 91,5 bb).",
        options: [
          {
            label: "Check-back (pot control en Catégorie 2)",
            verdict: "best",
            bien: "Tu gardes le pot raisonnable sans aucun trèfle (si le HJ slowplaye une flush, tu économises gros), tu gardes ses `Tx`/`7x` faibles en jeu et tu pourras value bet une brique river.",
            attention: "Si un 4e trèfle tombe à la river, tu devras être discipliné : ce check-back t'aura au moins évité d'avoir gonflé le pot avant !",
            pourquoi: "Sans blocker à trèfle sur board monotone, une overpair joue en **Catégorie 2** (2 streets de value max : flop + river sur brique, check turn ; `principe Ch. 3, sections 14 et 16` ; *à valider Ch. 5*).",
            ref: "Ch. 3, secs. 14 & 16 (à valider Ch. 5)"
          },
          {
            label: "Gros 2e barrel 75 % (14 bb / $28)",
            verdict: "warn",
            bien: "Tu extrais de la value si le HJ paie encore avec `AT` ou `JJ` sans trèfle.",
            attention: "Tu gonfles un très gros pot sans aucun trèfle : si un trèfle tombe river (18 % du temps) ou s'il a déjà floppé couleur, tu te retrouves dans une situation affreuse.",
            pourquoi: "Une main moyenne sur board monotone (C2) préfère contrôler le pot plutôt que de jouer pour 3 gros barrels (`principe Ch. 3, section 16`).",
            ref: "Ch. 3 · Postflop, section 16"
          },
          {
            label: "Overbet 140 % (26 bb / $52)",
            verdict: "bad",
            bien: "Tu nies toute equity à un `A♣` isolé.",
            attention: "Catastrophique sans le `K♣` : tu fais folder 100 % des mains que tu bats et tu t'empales à fond sur chaque couleur floppée.",
            pourquoi: "Les overbets sont réservés aux mains nutted, jamais à une overpair sans blocker sur monotone (`Ch. 3, sections 13 et 19`).",
            ref: "Ch. 3 · Postflop, sections 13 et 19"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `2♣` ! **4e trèfle sur le board** (`T♣ 7♣ 3♣ 4♦ 2♣`), et tu n'as **aucun trèfle**. Le HJ (Récréatif passif) sort du bois et **bet 15 bb (`$30`, ~81 % pot)** ! Que fais-tu ?",
        table: {
          heroPos: "CO", heroHand: ["K♥", "K♦"], heroStack: "91,5 bb ($183)", pot: "18,5 bb ($37)", street: "RIVER · 4E TRÈFLE",
          board: { flop: ["T♣", "7♣", "3♣"], turn: "4♦", river: "2♣" },
          seats: {
            LJ: { status: "fold" },
            HJ: { status: "villain", tag: "Récréatif passif", stack: "76,5 bb", bet: "Bet 15 bb ($30)" },
            BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "River 2♣ (4e trèfle) : HJ passif bet 15 bb (81 %) → fold discipliné sans trèfle.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Excellente discipline ! Sur 4 trèfles au board, un récréatif passif qui mise 81 % du pot a presque toujours au moins un trèfle : tes Rois sans trèfle sont tombés en Catégorie 4 pure.",
            attention: "C'est dur émotionnellement de jeter `KK`, mais tu ne bats littéralement aucune couleur — même un `5♣` te bat !",
            pourquoi: "Reclassement à chaque street (`principe Ch. 3, sections 10, 14 et 16`) + résistance aux **Leaks #2 et #5** (ne pas caller « pour voir » face à un gros bet d'un passif en live ; *à valider Ch. 6*).",
            ref: "Ch. 3, secs. 10, 14 & 16 · Leaks #2 & #5"
          },
          {
            label: "Call 15 bb ($30) « pour voir » : j'ai quand même les Rois !",
            verdict: "bad",
            leak: 5,
            bien: "Tu attrapes un rarissime bluff d'un joueur passif sans trèfle.",
            attention: "Il te faut 31 % d'equity (`15 ÷ 48,5`), alors qu'un joueur passif live a un trèfle dans l'immense majorité des cas quand il bet 81 % sur 4 trèfles.",
            pourquoi: "Tombe directement dans ton **Leak #5** (call « pour voir ») et ton **Leak #2** (call trop large) : la valeur absolue de `KK` est tombée à zéro ici (`principe Ch. 3, sections 10 et 14`).",
            ref: "Ch. 3, secs. 10 & 14 · Leaks #2 & #5"
          },
          {
            label: "Raise bluff à 45 bb ($90) en représentant l'As de trèfle",
            verdict: "bad",
            leak: 4,
            bien: "Tu essaies de faire folder un petit trèfle (`5♣`, `6♣`, `8♣`).",
            attention: "Double erreur : tu n'as **aucun blocker** sur le `A♣`/`Q♣`/`J♣` (il peut avoir lui-même les nuts !) et un récréatif live `$1/$2` ne folde presque jamais sa couleur.",
            pourquoi: "Ne bluffe jamais un récréatif en live sans blocker aux nuts (`Ch. 1, section 7` ; `principe Ch. 3, sections 4, 5 et 11` ; **Leak #4**).",
            ref: "Ch. 1, sec. 7 · Ch. 3, secs. 4 & 5 · Leak #4"
          }
        ]
      }
    ]
  },

  /* === MAIN 21 : HJ · Micros 6-max · 3-Bet IP & Top Pair + Flush Draw (K♠ J♠) === */
  {
    id: "h21",
    orbit: 4,
    pos: "HJ",
    title: "HJ · 3-Bet IP vs LJ — Top Pair + Flush Draw (FDR #5) & Value River",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["K♠", "J♠"],
    cats: ["micros"],
    leaks: false,
    lesson: "Hors du BTN et de la BB, c'est **3-bet ou fold** (`Ch. 2, section 11`) : `K♠ J♠` est un 3-bet pur HJ vs LJ (`Ch. 2, section 13`). Au flop, **top pair + flush draw** se bet toujours (`Ch. 3, section 21`, FDR règle 5) pour bâtir 3 streets de value quand ta couleur rentre !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Le LJ (Reg standard) ouvre à 2,5 bb. C'est à toi au HJ avec `K♠ J♠`. Quelle action selon tes charts ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "J♠"], heroStack: "100 bb", pot: "4 bb", street: "PREFLOP · HJ VS LJ",
          seats: {
            LJ: { status: "villain", tag: "Reg", stack: "97,5 bb", bet: "Open 2,5 bb" },
            CO: { status: "wait" }, BTN: { status: "wait" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : LJ open 2,5 bb, tu 3-bet à 7,5 bb (3x IP) au HJ, LJ call (pot 16,5 bb · SPR 5,6).",
        options: [
          {
            label: "3-bet à 7,5 bb (3x IP)",
            verdict: "best",
            bien: "3-bet pur de ta chart HJ vs LJ : tu bloques `KK`/`AK`/`JJ`, tu empêches le CO et le BTN d'entrer en position sur toi et tu joues le 3-bet pot IP.",
            attention: "Si le LJ te 4-bet à 20–22 bb, `KJs` est un fold discipliné face à une range EP/MP très forte.",
            pourquoi: "Hors BTN et BB, c'est **3-bet ou fold** (`Ch. 2, section 11`) ; la chart HJ vs LJ 3-bet en pur `TT+`, `AJs+`, `A5s`, `A4s`, `KJs+`, `QJs`, `AQo+` (`Ch. 2, section 13`), à 3x en position (`Ch. 2, section 15`).",
            ref: "Ch. 2 · Preflop, sections 11, 13 et 15"
          },
          {
            label: "Cold-call 2,5 bb pour jouer en position sur le LJ",
            verdict: "warn",
            bien: "Tu gardes le pot petit avec une belle main suited.",
            attention: "Un cold-call au HJ cape ta range et offre un prix idéal au CO et au BTN pour te squeezer ou jouer en position sur toi.",
            pourquoi: "Le HJ, le CO et la SB ne cold-callent jamais sur tes charts Upswing (`Ch. 2, sections 11 et 13`).",
            ref: "Ch. 2 · Preflop, sections 11 et 13"
          },
          {
            label: "Fold : trop serré face au LJ",
            verdict: "bad",
            bien: "Tu évites de jouer un gros pot contre un open EP.",
            attention: "Beaucoup trop tight : `K♠ J♠` a d'excellents blockers et une super playability en position.",
            pourquoi: "`KJs` fait partie des 3-bets purs du HJ contre le LJ (`Ch. 2, section 13`).",
            ref: "Ch. 2 · Preflop, section 13"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Le LJ call ton 3-bet. Flop `J♦ 8♠ 4♠`. Le LJ checke. Tu as **top pair bon kicker + 2e nut flush draw** en position (pot `16,5 bb`, **SPR 5,6**). Que dit *20 Flush Draw Rules* ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "J♠"], heroStack: "92,5 bb", pot: "16,5 bb", spr: "5,6", street: "FLOP · TP + FLUSH DRAW",
          board: { flop: ["J♦", "8♠", "4♠"] },
          seats: {
            LJ: { status: "villain", tag: "Reg", stack: "92,5 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop J♦ 8♠ 4♠ : LJ check, tu c-bet 8 bb (~48 %), LJ call (pot 32,5 bb · reste 84,5 bb).",
        options: [
          {
            label: "C-bet ~50 % (8 bb)",
            verdict: "best",
            bien: "Tu prends de la value sur ses `TT`, `99`, `QJs`, `JTs`, `A♠x♠` et tu bâtis le pot dès le flop pour pouvoir jouer 3 streets de value quand ta couleur rentre !",
            attention: "Si le LJ te check-raise ce flop, tu as top pair + flush draw à SPR 5,6 : continue sereinement (call ou shove selon sa taille).",
            pourquoi: "Règle #5 exacte de *20 Flush Draw Rules* (`Ch. 3, section 21`) : **top pair + flush draw → bet**, même si tu checkerais sans le draw, pour bâtir 3 streets de value quand la flush rentre ! En 3-bet pot, sizing standard autour de 50 % (`Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 21 · Ch. 4, secs. 6 et 12"
          },
          {
            label: "Check-back pour protéger ta range de check",
            verdict: "warn",
            bien: "Tu gardes un pot contrôlé si le LJ a `QQ`, `KK` ou `AA`.",
            attention: "Avec top pair ET le Roi de pique, tu as une main bien trop forte (value + redraw quasi-nuts) pour renoncer à bâtir le pot dès le flop.",
            pourquoi: "C'est précisément l'exception de la règle #5 des *20 Flush Draw Rules* (`Ch. 3, section 21`) : ne checke pas top pair + flush draw !",
            ref: "Ch. 3 · Postflop, section 21"
          },
          {
            label: "Overbet 115 % (19 bb)",
            verdict: "bad",
            bien: "Tu mets un maximum de pression sur ses paires moyennes.",
            attention: "En 3-bet pot à SPR 5,6, un overbet fait folder `TT`, `99`, `AQ` et t'isole contre le haut de sa range (`JJ`, `88`, `QQ+`).",
            pourquoi: "Un c-bet autour de 50 % pot en 3-bet pot calibre parfaitement les 3 streets de pot geometry (`Ch. 3, section 20` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, sec. 6"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `2♠` ! **Flush hauteur Roi rentrée** (`K♠ J♠`, quasi-nuts) ! Le LJ checke. Pot : `32,5 bb`, il reste `84,5 bb` derrière (SPR ~2,6 sur 2 streets). Quelle taille de 2e barrel ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "J♠"], heroStack: "84,5 bb", pot: "32,5 bb", street: "TURN · FLUSH RENTRÉE",
          board: { flop: ["J♦", "8♠", "4♠"], turn: "2♠" },
          seats: {
            LJ: { status: "villain", tag: "Reg", stack: "84,5 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn 2♠ : flush hauteur Roi rentrée → tu 2e barrel 20 bb (~62 % pot), LJ call (pot 72,5 bb · reste 64,5 bb).",
        options: [
          {
            label: "2e barrel ~60–65 % (20 bb)",
            verdict: "best",
            bien: "Pot geometry chirurgicale : tu fais payer ses `AJ`, `QQ`, `AA` (avec `A♠`), `JJ`, `88`, `TT` avec un pique, et tu laisses un shove river parfait de `64,5 bb` dans `72,5 bb` (~89 % pot) !",
            attention: "Si le LJ te check-raise all-in ici, snap-call avec la 2e nut flush — tu bats tous ses brelans, ses flushes plus basses et ses semi-bluffs `A♠x`.",
            pourquoi: "À SPR ~2,6 sur 2 streets, miser ~62 % prépare un shove river naturel sans overbet (`principe Ch. 3, sections 1 et 20` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 1 & 20 (à valider Ch. 5)"
          },
          {
            label: "Check-back pour slowplay ta couleur",
            verdict: "warn",
            bien: "Tu laisses le LJ bluffer la river ou attraper une carte qui lui donne envie de payer.",
            attention: "Un 4e pique ou une doublette du board (`J`, `8`, `4`) peut tuer toute ton action river ou te faire dépasser par un full : tu perds une grosse street de value.",
            pourquoi: "Aux micros, fastplay tes très grosses mains (`Ch. 4, section 13` ; `principe Ch. 3, section 20`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, sec. 13"
          },
          {
            label: "Shove direct 84,5 bb (260 % pot)",
            verdict: "bad",
            bien: "Tu empêches un brelan de voir une river pour pas cher.",
            attention: "Un overbet de 260 % pot fait folder `AJ`, `QQ`, `TT` avec pique et `QJ` qui auraient payé 20 bb turn puis réfléchi river.",
            pourquoi: "Deux bets équilibrés (turn + river) maximisent ta value sur l'ensemble de sa range (`Ch. 3, sections 19 et 20`).",
            ref: "Ch. 3 · Postflop, sections 19 et 20"
          }
        ]
      },
      {
        name: "River",
        prompt: "River `6♦` (brique totale). Le LJ checke. Pot : `72,5 bb`, il te reste exactement `64,5 bb` (~89 % du pot). Que fais-tu avec ta couleur hauteur Roi ?",
        table: {
          heroPos: "HJ", heroHand: ["K♠", "J♠"], heroStack: "64,5 bb", pot: "72,5 bb", street: "RIVER · VALUE SHOVE",
          board: { flop: ["J♦", "8♠", "4♠"], turn: "2♠", river: "6♦" },
          seats: {
            LJ: { status: "villain", tag: "Reg", stack: "64,5 bb", bet: "Check" },
            CO: { status: "fold" }, BTN: { status: "fold" }, SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "River 6♦ : brique → value shove All-in (64,5 bb ~89 % pot) avec couleur hauteur Roi.",
        options: [
          {
            label: "Value bet all-in (64,5 bb — ~89 % pot)",
            verdict: "best",
            bien: "Value shove évident avec la 2e nut flush : tu fais payer ses `AA`/`QQ` avec pique, `AJ`, brelans (`JJ`, `88`, `44`) et flushes inférieures (`Q♠T♠`, `T♠9♠`).",
            attention: "Seule la nut flush (`A♠x♠`) te bat, et le LJ en a très peu de combos qui n'ont pas 4-bet preflop ni check-raisé avant : tu es massivement devant.",
            pourquoi: "Nuts / quasi-nuts → gros sizing (`principe Ch. 3, sections 1, 19 et 20` ; `Ch. 4, section 13` ; *source PDF, à valider Ch. 6*).",
            ref: "Ch. 3, secs. 1, 19 & 20 (à valider Ch. 6)"
          },
          {
            label: "Petit bet 20 bb (~28 % pot) pour te faire payer sûr",
            verdict: "warn",
            bien: "Tu obtiens un call très fréquent de `AJ` ou `QQ`.",
            attention: "Tu laisses 44,5 bb de value sur la table contre ses brelans, ses flushes plus petites et ses `AA`/`QQ` avec pique.",
            pourquoi: "Réduire sa taille avec une main nutted diminue ton winrate (`Ch. 4, section 13` ; `Ch. 3, section 19`).",
            ref: "Ch. 3, sec. 19 · Ch. 4, sec. 13"
          },
          {
            label: "Check-back de peur qu'il ait l'As de pique",
            verdict: "bad",
            bien: "Tu sécurises le pot sans jamais te faire payer par `A♠x♠`.",
            attention: "Erreur énorme : tu ne peux pas checker derrière avec une flush hauteur Roi en 3-bet pot quand il a bien plus de mains pires que de nut flushes !",
            pourquoi: "Un value bet qui bat très largement plus de 51 % de la range de call doit toujours être misé (`Ch. 3, section 1`).",
            ref: "Ch. 3 · Postflop, section 1"
          }
        ]
      }
    ]
  },

  /* === MAIN 22 : LJ · Micros 6-max · SRP OOP & Raise Turn sur Doublette (A♠ Q♠) [Leaks #3, #5] === */
  {
    id: "h22",
    orbit: 4,
    pos: "LJ",
    title: "LJ · SRP OOP — TPTK face au Raise 3x Turn sur Doublette (Leak #3)",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["A♠", "Q♠"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "C-bet OOP ta Catégorie 1 (`A♠ Q♠` sur `Q♥ 7♣ 4♦`) puis value bet la turn (`Ch. 4, sections 18 et 19`). Mais quand la doublette du `7♠` tombe et qu'un TAG des micros te **raise 3x à la turn**, une simple top pair sans read est écrasée : applique ton **Leak #3** et folde dès la turn !",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. Tu es premier de parole au LJ avec `A♠ Q♠`. Que fais-tu ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "Q♠"], heroStack: "100 bb", pot: "1,5 bb", street: "PREFLOP",
          seats: {
            HJ: { status: "wait" }, CO: { status: "wait" },
            BTN: { status: "wait", tag: "TAG micros" },
            SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : tu open 2,5 bb au LJ, seul le BTN (TAG micros) call (pot 6,5 bb · SPR 15).",
        options: [
          {
            label: "Open Raise à 2,5 bb",
            verdict: "best",
            bien: "Open pur du haut de ta range au LJ avec une main premium suited à taille unique online.",
            attention: "Si le BTN te 3-bet, rappelle-toi que `AQs` est un call solide même OOP (`Ch. 2, section 20`).",
            pourquoi: "`AQs` est dans le haut de ta range d'open LJ (`Ch. 2, sections 5 et 8`).",
            ref: "Ch. 2 · Preflop, sections 5 et 8"
          },
          {
            label: "Open Raise à 4 bb pour éviter les callers",
            verdict: "warn",
            bien: "Tu grossis le pot avec une main forte.",
            attention: "Changer ta taille d'open online te rend exploitable par les regs attentifs.",
            pourquoi: "Une seule taille d'open par position online (`Ch. 2, section 5`).",
            ref: "Ch. 2 · Preflop, section 5"
          },
          {
            label: "Limp 1 bb",
            verdict: "bad",
            bien: "Tu gardes le pot petit en début de parole.",
            attention: "Jamais d'open-limp online avec une premium comme `A♠ Q♠`.",
            pourquoi: "Toujours ouvrir en raise les mains de ta range d'open (`Ch. 2, section 2`).",
            ref: "Ch. 2 · Preflop, section 2"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Flop `Q♥ 7♣ 4♦` (sec). Tu as top pair top kicker + backdoor nut flush (Catégorie 1) OOP contre le BTN (TAG micros). Quelle action ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "Q♠"], heroStack: "97,5 bb", pot: "6,5 bb", spr: "15", street: "FLOP · SRP OOP",
          board: { flop: ["Q♥", "7♣", "4♦"] },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "TAG micros", stack: "97,5 bb" },
            SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop Q♥ 7♣ 4♦ : tu c-bet 3 bb (~46 %), BTN call (pot 12,5 bb · reste 94,5 bb).",
        options: [
          {
            label: "C-bet 40–55 % (3 bb)",
            verdict: "best",
            bien: "Tu extrais de la value OOP sur ses `KQ`, `QJ`, `QT`, `88–JJ` et `7x`, sans risquer qu'il check-back ses mains moyennes.",
            attention: "Tu joues OOP contre une range de cold-call du BTN qui contient des paires moyennes (`77`, `44`) et des suited connectors (`87s`, `76s`) : surveille la texture turn.",
            pourquoi: "Sur board sec avec une Catégorie 1 OOP aux micros, c-bet ~45–60 % pour prendre de la value (`Ch. 4, sections 6, 18 et 19`).",
            ref: "Ch. 4 · Flop, sections 6, 18 et 19"
          },
          {
            label: "Check-fold",
            verdict: "bad",
            bien: "Tu évites tout risque OOP.",
            attention: "Impossible de check-fold TPTK sur `Q 7 4` arc-en-ciel !",
            pourquoi: "`AQ` sur `Q 7 4` est une Catégorie 1 forte (`Ch. 3, section 15`).",
            ref: "Ch. 3 · Postflop, section 15"
          },
          {
            label: "Overbet 140 % (9 bb)",
            verdict: "warn",
            bien: "Tu nies toute equity aux tirages backdoor.",
            attention: "Trop gros pour une simple top pair sur board sec : tu chasses `88–JJ` et `7x` et t'isoles contre `77` et `44`.",
            pourquoi: "Une paire sur board sec préfère un sizing moyen (`Ch. 3, section 13` ; `Ch. 4, sections 6 et 18`).",
            ref: "Ch. 3, sec. 13 · Ch. 4, secs. 6 et 18"
          }
        ]
      },
      {
        name: "Turn",
        isGoodFold: true,
        goodFold: true,
        continueIfCall: "Scénario pédagogique : voyons ce qui arrive à la river si tu paies quand même ce raise 3x à la turn…",
        foldNote: "Scénario pédagogique : voyons ce qui arrive à la river si tu paies quand même ce raise 3x à la turn…",
        prompt: "Turn `7♠` (doublette du 7). Tu fais un 2e barrel de 8 bb (~64 % pot) en value... et le **BTN (TAG micros) te raise 3x à 24 bb** ! Tu dois ajouter 16 bb dans un pot de 44,5 bb (26,4 % requis) avec une simple top pair et un backdoor flush draw.",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "Q♠"], heroStack: "86,5 bb", heroBet: "Bet 8 bb", pot: "44,5 bb", street: "TURN · RAISÉ 3X",
          board: { flop: ["Q♥", "7♣", "4♦"], turn: "7♠" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "TAG micros", stack: "70,5 bb", bet: "Raise 24 bb (3x)" },
            SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn 7♠ (si tu call quand même) : tu paies 16 bb sur son raise 3x (pot 60,5 bb · reste 70,5 bb).",
        options: [
          {
            label: "Fold discipliné (Leak #3)",
            verdict: "best",
            bien: "Discipline en or ! Sur la doublette du `7♠`, un raise 3x à la turn d'un TAG micros représente massivement trips (`A7s`, `87s`, `76s`) ou full (`44`, `QQ`) : ta top pair est écrasée (seulement 2 outs souvent dead !).",
            attention: "Attention : même si tu as 2 piques en main, il n'y a que 2 piques au total (pas de flush draw !). Et si tu paies 16 bb turn, il va te mettre tapis à la river.",
            pourquoi: "C'est directement ton **Leak #3** (`poker.md`) : **ne call pas un raise à la turn sans main très forte ni read**. Sur `Q 7 4 7`, un raise 3x aux micros est calibré pour shover river en value (`principe Ch. 3, sections 10 et 20` ; *source PDF, à valider Ch. 5*).",
            ref: "Ch. 3, secs. 10 & 20 · Leak #3 (à valider Ch. 5)"
          },
          {
            label: "Call 16 bb : il peut bluffer un tirage quinte (`65s`)",
            verdict: "bad",
            leak: 3,
            bien: "Tu gardes ses rares bluffs (`65s`) dans le pot si tu décides d'aller au bout.",
            attention: "Les TAG micros raisent très peu en bluff à la turn (surtout sur une doublette où les tirages sont rares !) et tu joues OOP sans plan face à un shove river de `70,5 bb`.",
            pourquoi: "Exactement ton **Leak #3** : payer un raise turn aux micros avec une simple paire sans read coûte une fortune (`principe Ch. 3, sections 7 et 10`).",
            ref: "Ch. 3, secs. 7 & 10 · Leak #3"
          },
          {
            label: "3-bet all-in (94,5 bb) pour lui faire passer un 7 faible",
            verdict: "bad",
            leak: 3,
            bien: "Tu mets tout son tapis en jeu immédiatement.",
            attention: "Aucun joueur des micros ne folde trips `7x` ou full `44` sur un 3-bet shove turn ! Tu te fais snap-call par 100 % des mains qui te battent.",
            pourquoi: "Un raise ne bat pas 51 % de sa range de call ici (`principe Ch. 3, section 1`) et transforme TPTK en mauvais bluff.",
            ref: "Ch. 3 · Postflop, section 1 · Leak #3"
          }
        ]
      },
      {
        name: "River",
        prompt: "Tu as payé le raise turn… River `2♣` (brique). Tu checkes OOP et le BTN (TAG micros) **shove All-in pour 70,5 bb** (116 % du pot) — exactement ce que la pot geometry du raise 3x turn annonçait (`Ch. 3, section 20`) ! Que fais-tu ?",
        table: {
          heroPos: "LJ", heroHand: ["A♠", "Q♠"], heroStack: "70,5 bb", heroBet: "Check", pot: "60,5 bb", street: "RIVER · SHOVE 116 % POT",
          board: { flop: ["Q♥", "7♣", "4♦"], turn: "7♠", river: "2♣" },
          seats: {
            HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "TAG micros", stack: "0 bb", bet: "All-in 70,5 bb" },
            SB: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "River 2♣ : BTN TAG shove 70,5 bb (116 % pot) → fold discipliné.",
        options: [
          {
            label: "Fold discipliné",
            verdict: "best",
            bien: "Tu sauves au moins tes `70,5 bb` restants ! Et tu constates pourquoi le fold dès le raise turn t'économisait `16 bb` de plus.",
            attention: "Retiens ce schéma de pot geometry (`Ch. 3, section 20`) : quand un adversaire te raise 3x à la turn, il prépare presque toujours un shove d'environ 1x le pot à la river.",
            pourquoi: "Face à raise 3x turn + overbet shove river d'un TAG micros, sa range est trips `7x` ou full (`principe Ch. 3, sections 10 et 20` ; **Leaks #3 et #5** ; *à valider Ch. 6*).",
            ref: "Ch. 3, secs. 10 & 20 · Leaks #3 & #5"
          },
          {
            label: "Call 70,5 bb « pour voir » : j'ai déjà trop mis dans le pot !",
            verdict: "bad",
            leak: 5,
            bien: "Tu attrapes un rarissime `65s` qui 2-barrel shove river.",
            attention: "Biais des coûts irrécupérables + **Leak #5** ! Il te faut 35 % d'equity (`70,5 ÷ 201,5`), et tu es battu presque tout le temps.",
            pourquoi: "L'argent déjà investi ne t'appartient plus : ne paie jamais un all-in « pour voir » contre une ligne ultra-value (`Ch. 1, section 5` ; `principe Ch. 3, section 10` ; **Leak #5**).",
            ref: "Ch. 1, sec. 5 · Ch. 3, sec. 10 · Leak #5"
          },
          {
            label: "Call en espérant partager contre un autre AQ",
            verdict: "bad",
            leak: 5,
            bien: "Tu te dis qu'un `AQ` aurait pu jouer agressivement.",
            attention: "Un TAG micros ne raise presque jamais `AQ` 3x à la turn sur une doublette pour overbet shove river — et en plus tu bloques déjà `A♠` et `Q♠` !",
            pourquoi: "Lecture de range irréaliste qui mène directement au **Leak #5** (`principe Ch. 3, section 10`).",
            ref: "Ch. 3 · Postflop, section 10 · Leak #5"
          }
        ]
      }
    ]
  },

  /* === MAIN 23 : BB · Live $1/$2 · Cold 4-Bet BB vs BTN+SB (A♠ K♦) [Leak #2] === */
  {
    id: "h23",
    orbit: 4,
    pos: "BB",
    title: "BB · Live $1/$2 — Cold 4-Bet vs BTN + SB & Jeu à SPR < 1",
    context: "Live $1/$2",
    contextLabel: "Live $1/$2 · 100 bb ($200)",
    hand: ["A♠", "K♦"],
    cats: ["live", "leaks"],
    leaks: true,
    lesson: "Le spot le plus fréquent de **cold 4-bet** est l'open du BTN suivi d'un 3-bet de la SB (`Ch. 2, section 23`) : **cold 4-bet ou fold, jamais de cold call** en sandwich (Leak #2) ! Quand tu touches top pair top kicker à SPR < 1 au flop, fais payer tout de suite (`Ch. 4, section 13`).",
    streets: [
      {
        name: "Preflop",
        prompt: "Live `$1/$2` (100 bb / `$200`). Le BTN (Récréatif loose) ouvre à 4 bb (`$8`) et la SB (Reg agressif live) 3-bet à 14 bb (`$28`). Tu es à la BB avec `A♠ K♦`. Quelle action ?",
        table: {
          heroPos: "BB", heroHand: ["A♠", "K♦"], heroStack: "99 bb ($198)", heroBet: "BB 1 bb", heroBetKind: "blind", pot: "19 bb ($38)", street: "PREFLOP · COLD 4-BET LIVE",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" },
            BTN: { status: "villain", tag: "Récréatif loose", stack: "96 bb", bet: "Open 4 bb ($8)" },
            SB: { status: "villain", tag: "Reg agressif", stack: "86 bb", bet: "3-bet 14 bb ($28)" }
          }
        },
        recap: "Preflop : tu cold 4-bet à 36 bb ($72) en BB, BTN folde, SB call (pot 76 bb / $152 · SPR 0,84).",
        options: [
          {
            label: "Cold 4-bet à 36 bb ($72 — ~2,6x le 3-bet)",
            verdict: "best",
            bien: "Ligne exacte de ta Bible : tu profites de tes blockers (`A`, `K`), tu isoles ou gagnes les `19 bb` tout de suite, et tu joueras en position sur la SB si elle call !",
            attention: "Si la SB te 5-bet all-in à 100 bb, tu es largement engagé et `AK` appelle ce 5-bet contre un reg agressif BvB (`Ch. 2, section 23`).",
            pourquoi: "Règle absolue de `Ch. 2, section 23` : **cold 4-bet ou fold, jamais de cold call** (sandwich entre deux joueurs, range lisible). En BB vs BTN open + SB 3-bet, `AKo` est un cold 4-bet pur ; en live on garde le multiple (~2,5–3x le 3-bet).",
            ref: "Ch. 2 · Preflop, section 23"
          },
          {
            label: "Cold-call 13 bb ($26) pour voir un flop pas cher",
            verdict: "bad",
            leak: 2,
            bien: "Tu gardes le récréatif au BTN dans le coup si tu touches un As ou un Roi.",
            attention: "Tu te mets en sandwich entre deux joueurs, tu donnes un prix génial au BTN pour entrer 3-way (ou te 4-bet !), et tu renonces à gagner `19 bb` immédiatement.",
            pourquoi: "Jamais de cold call d'un 3-bet (`Ch. 2, section 23`) : entre dans un pot seulement si tu peux le gagner preflop ou fermer l'action (**Leak #2**).",
            ref: "Ch. 2 · Preflop, section 23 · Leak #2"
          },
          {
            label: "Shove all-in direct 100 bb ($200)",
            verdict: "warn",
            bien: "Tu réalises 100 % de ton equity et mets une énorme pression preflop.",
            attention: "Shover 100 bb dans un pot de 19 bb fait folder presque toutes les mains que tu domines (`AQ`, `AJ`, `KQ`, `JJ`) et ne te fait payer que par `AA`, `KK`, `QQ` et `AK` !",
            pourquoi: "Correction majeure de ta Bible (`Ch. 2, section 23`) : ne pas over-shove 100 bb en cold 4-bet, fais un 4-bet normal (2,5–3x) puis call le 5-bet shove.",
            ref: "Ch. 2 · Preflop, section 23"
          },
          {
            label: "Fold : deux joueurs ont déjà montré de la force",
            verdict: "bad",
            bien: "Tu ne risques pas ton tapis dans un gros pot preflop.",
            attention: "Beaucoup trop tight : le BTN est un récréatif loose et la SB 3-bet large en live agressif — `AKo` écrase leurs ranges !",
            pourquoi: "`AKo` fait partie du noyau dur de ta range de cold 4-bet en BB (`Ch. 2, section 23`).",
            ref: "Ch. 2 · Preflop, section 23"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "Le BTN folde, la SB (Reg agressif) call ton cold 4-bet ! Flop `A♥ 9♣ 6♠` (sec). Pot : `76 bb` (`$152`), tapis effectifs : `64 bb` (`$128`, **SPR = 0,84**). La SB checke. Quelle action IP ?",
        table: {
          heroPos: "BB", heroHand: ["A♠", "K♦"], heroStack: "64 bb ($128)", pot: "76 bb ($152)", spr: "0,84", street: "FLOP · 4-BET POT SPR 0,84",
          board: { flop: ["A♥", "9♣", "6♠"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            SB: { status: "villain", tag: "Reg agressif", stack: "64 bb", bet: "Check" }
          }
        },
        recap: "Flop A♥ 9♣ 6♠ : SB check, tu c-bet petit 24 bb ($48, ~32 % pot), SB call (pot 124 bb / $248 · reste 40 bb / $80).",
        options: [
          {
            label: "Petit c-bet ~30–35 % (24 bb / $48)",
            verdict: "best",
            bien: "À SPR 0,84 avec TPTK, un petit c-bet garde ses `KK`, `QQ`, `JJ`, `TT` et ses `AQ`/`AJ` qui paieront tout de suite, et laisse un shove turn facile de 40 bb (~32 % pot) !",
            attention: "Si la SB te check-raise all-in au flop, snap-call immédiatement : à SPR 0,84 avec TPTK tu ne foldes jamais.",
            pourquoi: "Double règle de ta Bible : **l'As au flop avec un As en main → fais payer maintenant** (`Ch. 4, section 13`), et à très bas SPR un petit c-bet 30 % optimise la pot geometry (`Ch. 3, section 20`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, secs. 6 et 13"
          },
          {
            label: "Check-back pour piéger ses KK et QQ",
            verdict: "warn",
            bien: "Tu le laisses parfois bluffer la turn ou payer une street de moins sans peur.",
            attention: "En live, beaucoup de joueurs paient un petit c-bet au flop avec `KK`/`QQ`/`AQ`, mais checkent ou foldent si tu attends trop tard — et à SPR 0,84 tu veux tout mettre en 2 streets.",
            pourquoi: "Aux micros et en live, fais payer dès le flop quand tu touches ton As (`Ch. 4, section 13`).",
            ref: "Ch. 4 · Flop, section 13"
          },
          {
            label: "Shove direct 64 bb ($128 — 84 % pot)",
            verdict: "warn",
            bien: "Tu mets tout au milieu dès le flop et refuses toute equity à `KK`/`QQ`.",
            attention: "Sur `A 9 6` sec, un shove direct 84 % pot fait folder plus souvent `QQ`, `JJ` et `TT` qui auraient payé un petit c-bet de `$48` puis se seraient sentis commis turn.",
            pourquoi: "Un petit c-bet flop (30 %) suivi d'un shove turn (32 %) extrait plus souvent les jetons des paires sous l'As (`Ch. 3, section 20`).",
            ref: "Ch. 3 · Postflop, section 20"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Turn `3♦` (brique totale). La SB checke. Le pot fait `124 bb` (`$248`) et il reste seulement `40 bb` (`$80`, **32 % du pot**) derrière ! Que fais-tu IP ?",
        table: {
          heroPos: "BB", heroHand: ["A♠", "K♦"], heroStack: "40 bb ($80)", pot: "124 bb ($248)", street: "TURN · 32 % POT DERRIÈRE",
          board: { flop: ["A♥", "9♣", "6♠"], turn: "3♦" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" }, CO: { status: "fold" }, BTN: { status: "fold" },
            SB: { status: "villain", tag: "Reg agressif", stack: "40 bb", bet: "Check" }
          }
        },
        recap: "Turn 3♦ : 32 % du pot derrière avec TPTK → value shove All-in (40 bb / $80).",
        options: [
          {
            label: "Value bet all-in (40 bb / $80 — 32 % pot)",
            verdict: "best",
            bien: "Value shove automatique : avec seulement 32 % du pot derrière, la SB est totalement pot-committed avec `AQ`, `AJ`, `KK`, `QQ` et `JJ` !",
            attention: "Même s'il révèle un rare `99` ou `AA` slowplayé, ta décision est 100 % gagnante sur le long terme.",
            pourquoi: "Avec moins d'un demi-pot derrière en value pure, on met tout au milieu (`Ch. 3, sections 1 et 20` ; `Ch. 4, section 6` ; *à valider Ch. 5*).",
            ref: "Ch. 3, secs. 1 & 20 · Ch. 4, sec. 6"
          },
          {
            label: "Check-back pour éviter un check-raise",
            verdict: "bad",
            bien: "Tu vois la river gratuitement.",
            attention: "Il ne reste que 32 % du pot ! Checker derrière laisse une carte gratuite à `KK`/`QQ`/`JJ` et risque de tuer l'action si une mauvaise carte tombe river.",
            pourquoi: "Jamais de check-back en value pure avec un tiers de pot derrière (`principe Ch. 3, sections 1 et 20`).",
            ref: "Ch. 3 · Postflop, sections 1 et 20"
          },
          {
            label: "Mini-bet 15 bb ($30) pour garder 25 bb à la river",
            verdict: "bad",
            bien: "Tu mets encore un peu d'argent au milieu.",
            attention: "Laisser `$50` dans un pot de `$308` n'a aucun sens stratégique : shove directement les `$80` !",
            pourquoi: "En pot geometry, quand il reste moins d'un demi-pot derrière, c'est all-in (`Ch. 3, section 20` ; `Ch. 4, section 6`).",
            ref: "Ch. 3, sec. 20 · Ch. 4, sec. 6"
          }
        ]
      }
    ]
  },

  /* === MAIN 24 : SB · Micros 6-max · 3-Bet Pur 99 SB vs CO & OOP Board Connecté (9♠ 9♦) [Audit C3, Leaks #2, #4, #5] === */
  {
    id: "h24",
    orbit: 4,
    pos: "SB",
    title: "SB · 3-Bet Pur 99 vs CO (Audit C3) — Contrôle OOP & Fold Turn",
    context: "Micros 6-max",
    contextLabel: "Micros 6-max · 100 bb",
    hand: ["9♠", "9♦"],
    cats: ["micros", "leaks"],
    leaks: true,
    lesson: "Contrairement à l'ancien mythe « pas de 3-bet avec 99 », **`99` est un 3-bet pur de la SB contre tous** (`Ch. 2, sections 13 et 16`, Audit C3) à 4x OOP ! Sur un flop moyen connecté (`T♣ 8♠ 6♦`) qui frappe le caller, checke OOP ta C2 — et si le `K♥` tombe turn face à un gros 2e barrel, folde proprement (Leaks #2 et #5).",
    streets: [
      {
        name: "Preflop",
        prompt: "Cash 6-max micros, 100 bb. LJ et HJ foldent ; le CO (Reg) ouvre à 2,5 bb, BTN folde. Tu es à la SB avec `9♠ 9♦`. Que disent tes charts Upswing (corrigées par l'Audit C3) ?",
        table: {
          heroPos: "SB", heroHand: ["9♠", "9♦"], heroStack: "99,5 bb", heroBet: "SB 0,5 bb", heroBetKind: "blind", pot: "4 bb", street: "PREFLOP · SB VS CO",
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg", stack: "97,5 bb", bet: "Open 2,5 bb" },
            BTN: { status: "fold" },
            BB: { status: "wait", bet: "1 bb", betKind: "blind" }
          }
        },
        recap: "Preflop : CO open 2,5 bb, tu 3-bet à 10 bb (4x OOP) en SB avec 9♠ 9♦, BB folde, CO call (pot 21 bb · SPR 4,3).",
        options: [
          {
            label: "3-bet à 10 bb (4x OOP)",
            verdict: "best",
            bien: "3-bet pur de la SB contre le CO : tu sors la BB et son equity, tu ne joues pas un pot multiway OOP avec `99`, et tu punis l'open large du CO.",
            attention: "Si le CO te 4-bet à 22–23 bb, `99` est une décision serrée/fold aux micros contre un reg standard qui ne 4-bet bluff presque pas.",
            pourquoi: "La SB joue en **3-bet ou fold** sur les charts Upswing (`Ch. 2, section 13`), **`99` est un 3-bet pur de la SB contre toutes les positions** (`Ch. 2, section 16`, Audit C3), à **4x OOP** (`Ch. 2, section 15`).",
            ref: "Ch. 2 · Preflop, sections 11, 13, 15 et 16"
          },
          {
            label: "Cold-call 2 bb pour set-miner",
            verdict: "warn",
            bien: "Tu gardes un petit pot si tu rates le flop.",
            attention: "En cold-callant de la SB, tu donnes un prix génial à la BB pour compléter (3-way OOP !) ou squeezer, et tu laisses le CO jouer toute la main en position sur toi.",
            pourquoi: "La chart Upswing ne calle jamais de la SB (`Ch. 2, section 13`) : 3-bet ou fold !",
            ref: "Ch. 2 · Preflop, sections 11 et 13"
          },
          {
            label: "Fold : 99 est trop faible OOP",
            verdict: "bad",
            bien: "Tu évites de jouer un 3-bet pot hors position.",
            attention: "Beaucoup trop serré : `99` domine largement la range d'open 22–29 % du CO !",
            pourquoi: "En SB vs CO, ta range de 3-bet pur commence à `99+` (et même `88`/`77` en mixte ; `Ch. 2, section 13`).",
            ref: "Ch. 2 · Preflop, section 13"
          }
        ]
      },
      {
        name: "Flop",
        prompt: "BB folde, le CO call ton 3-bet. Flop `T♣ 8♠ 6♦` (**moyen et connecté** — excellent board pour la range de call du CO !). Tu as 2e paire + gutshot au `7` (Catégorie 2) OOP à SPR 4,3. Quelle action ?",
        table: {
          heroPos: "SB", heroHand: ["9♠", "9♦"], heroStack: "90 bb", pot: "21 bb", spr: "4,3", street: "FLOP · 3-BET POT OOP",
          board: { flop: ["T♣", "8♠", "6♦"] },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg", stack: "90 bb" },
            BTN: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Flop T♣ 8♠ 6♦ : tu check OOP (C2), CO bet 7 bb (1/3 pot), tu check-call (pot 35 bb · reste 83 bb).",
        options: [
          {
            label: "Check (C2 OOP, prêt à check-call un bet petit/moyen)",
            verdict: "best",
            bien: "Sur un board moyen connecté qui frappe fort la range de call du CO (`TT`, `88`, `T9s`, `98s`, `97s`, `JTs`, `QTs`, `JJ`), tu contrôles le pot OOP et gardes sa range de stab large.",
            attention: "Check-call un petit bet 1/3 pot au flop reste très bon grâce à ta paire + ton gutshot au `7`, mais garde la discipline si une overcard tombe turn.",
            pourquoi: "OOP comme preflop raiser, tes catégories se resserrent sur les boards qui avantagent le caller (`Ch. 4, sections 11, 18 et 19`) : `99` est une Catégorie 2 claire à jouer en check-call.",
            ref: "Ch. 4 · Flop, sections 11, 18 et 19"
          },
          {
            label: "C-bet 50 % (10,5 bb) pour protéger 99",
            verdict: "warn",
            bien: "Tu refuses l'equity des overcards (`AK`, `AQ`, `KQ`, `AJ`).",
            attention: "En misant OOP sur `T 8 6` dans un 3-bet pot, tu t'isoles contre `JJ`, `TT`, `88`, `AT`, `KT`, `QT`, `JT` et tu te fais souvent raiser hors position.",
            pourquoi: "Sur un board connecté où le caller a de nombreuses mains fortes, le raiser OOP joue prudemment ses mains moyennes (`Ch. 4, sections 11 et 18`).",
            ref: "Ch. 4 · Flop, sections 11 et 18"
          },
          {
            label: "Check-fold dès le flop face à n'importe quel bet",
            verdict: "bad",
            bien: "Tu ne perds plus rien si le CO a déjà mieux.",
            attention: "Beaucoup trop faible face à un petit bet 1/3 pot (20 % requis) alors que tu as 2e paire + gutshot (`7`) + 2 outs de set (`9`) !",
            pourquoi: "Une Catégorie 2 avec du potentiel ne se check-fold pas face à un petit bet au flop (`Ch. 4, section 19`).",
            ref: "Ch. 4 · Flop, section 19"
          }
        ]
      },
      {
        name: "Turn",
        prompt: "Après ton check-call sur son bet de 7 bb au flop, la turn est le `K♥` ! Cette carte donne top pair à `AK`, `KQ`, `KJs`, `KTs` (deux paires !). Tu checkes OOP et le CO envoie un **gros 2e barrel de 24 bb (~69 % pot → 29 % requis)**. Que fais-tu ?",
        table: {
          heroPos: "SB", heroHand: ["9♠", "9♦"], heroStack: "83 bb", heroBet: "Check", pot: "35 bb", street: "TURN · OVERCARD K♥",
          board: { flop: ["T♣", "8♠", "6♦"], turn: "K♥" },
          seats: {
            LJ: { status: "fold" }, HJ: { status: "fold" },
            CO: { status: "villain", tag: "Reg", stack: "59 bb", bet: "2e barrel 24 bb" },
            BTN: { status: "fold" }, BB: { status: "fold" }
          }
        },
        recap: "Turn K♥ : CO envoie 24 bb (69 % pot) → check-fold discipliné.",
        options: [
          {
            label: "Check-fold discipliné",
            verdict: "best",
            bien: "Reclassement impeccable : sur le `K♥`, ta paire de 9 est devenue une 3e paire avec un simple gutshot (4 outs de `7` + 2 outs de `9` ≈ 13 % d'equity vs 29 % requis) face à une range lourde en `Kx` et `Tx`.",
            attention: "Même si tu touches un `7` river, tu seras parfois dominé par `J9` ou battu par un `K` qui ne paiera pas toujours ; inutile de chasser hors cotes OOP.",
            pourquoi: "Reclassement en Catégorie 4 (`principe Ch. 3, sections 14 et 16`) + pot odds (`Ch. 1, section 5` : 13 % vs 29 % requis) + résistance aux **Leaks #2 et #5** (*source PDF, à valider Ch. 5*).",
            ref: "Ch. 1, sec. 5 · Ch. 3, secs. 14 & 16 · Leaks #2 & #5"
          },
          {
            label: "Call 24 bb « pour voir » si un 7 ou un 9 tombe",
            verdict: "bad",
            leak: 5,
            bien: "Tu gardes 6 outs potentiels vers une quinte ou un brelan.",
            attention: "Tu paies 24 bb avec ~13 % d'equity quand il t'en faut 29 % (`24 ÷ 83`), OOP, sans savoir ce que tu fais si une brique tombe river !",
            pourquoi: "Double piège des **Leaks #2 et #5** (call trop large hors cotes / call « pour voir » ; `Ch. 1, section 5` ; `principe Ch. 3, section 10`).",
            ref: "Ch. 1, sec. 5 · Ch. 3, sec. 10 · Leaks #2 & #5"
          },
          {
            label: "Check-raise all-in (83 bb) en bluff",
            verdict: "bad",
            leak: 4,
            bien: "Tu essaies de faire folder un `Tx` ou un faible `Kx` en représentant `AA`/`KK`.",
            attention: "Mauvais blockers (`99` bloque ses tirages ratés `J9`/`Q9`, pas ses `AK`/`KQ`/`KT`/`TT`/`88` !) et tu risques 83 bb contre une range très forte.",
            pourquoi: "Ne transforme pas une paire moyenne en bluff contre un gros 2e barrel quand tu bloques sa range de fold (`Ch. 1, section 7` ; `principe Ch. 3, sections 4 et 5` ; **Leak #4**).",
            ref: "Ch. 1, sec. 7 · Ch. 3, secs. 4 & 5 · Leak #4"
          }
        ]
      }
    ]
  }
];
