/* =========================================================
   POKER TRAINER — DONNÉES VÉRIFIÉES (BIBLE DE PHILIP)
   50 spots Charts Preflop (p1..p50) · 40 questions Quiz Bible (q1..q40)
   Vérifié sur poker/source/charts-upswing.md, poker/manuel/01..04d,
   poker.md (5 leaks) et _gemini/poker-audit-ch1-4.md (C1–C9, R1–R3, P1–P6).
   ========================================================= */
(function () {
  "use strict";

  var PREFLOP_SPOTS = [
    /* =======================================================
       A. OPEN (RFI) — 12 spots (p1..p5 + p19..p25)
       ======================================================= */
    {
      id: "p1",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "LJ",
      hand: ["A♠", "9♦"],
      handCode: "A9o",
      title: "LJ · Open (RFI) — A9o",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      table: {
        heroPos: "LJ",
        heroHand: ["A♠", "9♦"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          HJ: { status: "wait" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 0,
      rule: "Au LJ, ta range d'open offsuit commence à `ATo+` et `KJo+`. `A9o` est hors range (il n'entre qu'au CO).",
      nuance: "Aux micros et en live, on resserre même le bas du LJ (ex. `K9s`, `Q9s`) : `A9o` est un fold net.",
      micros: "Aux micros et en live, on resserre même le bas du LJ (ex. `K9s`, `Q9s`) : `A9o` est un fold net.",
      ref: "Ch. 2 · Preflop, sections 3 et 8"
    },
    {
      id: "p2",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "LJ",
      hand: ["K♥", "9♥"],
      handCode: "K9s",
      title: "LJ · Open (RFI) — K9s",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      table: {
        heroPos: "LJ",
        heroHand: ["K♥", "9♥"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          HJ: { status: "wait" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "Au LJ, les suited en open pur sont tous les `Axs`, `K9s+`, `Q9s+`, `J9s+`, `T9s`. `K9s` est le seuil exact d'open pur (`K8s` est borderline).",
      nuance: "Micros : contre une table très loose ou agressive derrière toi, `K9s` et `Q9s` au LJ sont les premières mains que tu peux retirer.",
      micros: "Micros : contre une table très loose ou agressive derrière toi, `K9s` et `Q9s` au LJ sont les premières mains que tu peux retirer.",
      ref: "Ch. 2 · Preflop, sections 3 et 8"
    },
    {
      id: "p3",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "HJ",
      hand: ["5♦", "5♣"],
      handCode: "55",
      title: "HJ · Open (RFI) — 55",
      action: "Cash 6-max, 100bb. Le LJ folde, c'est à toi au HJ.",
      prompt: "Cash 6-max, 100bb. Le LJ folde, c'est à toi au HJ.",
      table: {
        heroPos: "HJ",
        heroHand: ["5♦", "5♣"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "Au HJ, toutes les paires `55+` sont en open pur (`44` et `33` sont borderline). Au LJ, `55` n'était que borderline (`77+` pur).",
      nuance: "Jamais d'open-limp avec une petite paire en EP/MP : tu raises si la chart le dit, sinon tu foldes.",
      micros: "Jamais d'open-limp avec une petite paire en EP/MP : tu raises si la chart le dit, sinon tu foldes.",
      ref: "Ch. 2 · Preflop, sections 2 et 8"
    },
    {
      id: "p4",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "CO",
      hand: ["K♠", "9♦"],
      handCode: "K9o",
      title: "CO · Open (RFI) — K9o",
      action: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      prompt: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["K♠", "9♦"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 0,
      rule: "Au CO, les offsuit en open pur sont `A9o+`, `KJo+`, `QJo` (avec `A8o`, `KTo`, `QTo`, `JTo` borderline). `K9o` est un fold pur au CO (il n'entre qu'au BTN avec `K8o+`).",
      nuance: "Une main offsuit dominée joue mal hors position contre le BTN si celui-ci call ou 3-bet.",
      micros: "Une main offsuit dominée joue mal hors position contre le BTN si celui-ci call ou 3-bet.",
      ref: "Ch. 2 · Preflop, section 8"
    },
    {
      id: "p5",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "BTN",
      hand: ["A♥", "5♣"],
      handCode: "A5o",
      title: "BTN · Open (RFI) — A5o",
      action: "Cash 6-max, 100bb. LJ, HJ et CO foldent jusqu'à toi au BTN.",
      prompt: "Cash 6-max, 100bb. LJ, HJ et CO foldent jusqu'à toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["A♥", "5♣"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2 à 2,5bb)"],
      correct: 1,
      rule: "Au BTN, les offsuit en open pur sont `A5o+`, `K8o+`, `Q9o+`, `J9o+`, `T9o` (`A4o` est borderline). `A5o` est donc un open pur.",
      nuance: "Garde une seule taille d'open au BTN (2 à 2,5bb online) pour toute ta range afin de rester illisible.",
      micros: "Garde une seule taille d'open au BTN (2 à 2,5bb online) pour toute ta range afin de rester illisible.",
      ref: "Ch. 2 · Preflop, sections 5 et 8"
    },

    /* =======================================================
       B. VS OPEN — 12 spots (p6..p10 + p26..p32)
       ======================================================= */
    {
      id: "p6",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "CO",
      hand: ["A♠", "5♠"],
      handCode: "A5s",
      title: "CO vs HJ · A5s",
      action: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb. C'est à toi au CO.",
      prompt: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb. C'est à toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["A♠", "5♠"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "Hors du BTN et de la BB, le CO joue **3-bet ou fold** (aucun call). CO vs HJ : `88+`, `A9s+`, `A5s`, `A4s`, `KTs+`, `QTs+`, `JTs`, `AQo+`, `KQo` en 3-bet pur. Taille IP : 3x.",
      nuance: "Exploit micros/live : contre une calling station qui ne folde jamais aux 3-bets, retire `A5s` et passe en 3-bet linéaire value.",
      micros: "Exploit micros/live : contre une calling station qui ne folde jamais aux 3-bets, retire `A5s` et passe en 3-bet linéaire value.",
      ref: "Ch. 2 · Preflop, sections 11, 13 et 15"
    },
    {
      id: "p7",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "BTN",
      hand: ["Q♥", "J♥"],
      handCode: "QJs",
      title: "BTN vs CO · QJs",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb. C'est à toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb. C'est à toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["Q♥", "J♥"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "Au BTN contre le CO (ainsi que contre le LJ et le HJ), `QJs` et `QTs` sont des **3-bets purs** (`QQ+`, `AK`, `AQs`, `QJs`, `QTs`).",
      nuance: "BTN vs CO est le meilleur spot pour 3-bet : son open est large et tu joueras en position toute la main.",
      micros: "BTN vs CO est le meilleur spot pour 3-bet : son open est large et tu joueras en position toute la main.",
      ref: "Ch. 2 · Preflop, sections 13 et 16"
    },
    {
      id: "p8",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "BTN",
      hand: ["K♦", "J♦"],
      handCode: "KJs",
      title: "BTN vs LJ · KJs",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, HJ et CO foldent. À toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, HJ et CO foldent. À toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["K♦", "J♦"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 1,
      rule: "Au BTN contre le LJ, la chart Upswing joue `KJs` en **call pur** (avec `99` à `66`, `AJs`, `ATs`, `KQs`, `JTs`). Contre le HJ et le CO, `KJs` devient mixte 3-bet ou call.",
      nuance: "Pas de contradiction avec `QJs` : la chart 3-bet `QJs`/`QTs` et flat `KJs`/`JTs` contre l'open serré du LJ.",
      micros: "Pas de contradiction avec `QJs` : la chart 3-bet `QJs`/`QTs` et flat `KJs`/`JTs` contre l'open serré du LJ.",
      ref: "Ch. 2 · Preflop, sections 13 et 16"
    },
    {
      id: "p9",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "SB",
      hand: ["7♠", "7♥"],
      handCode: "77",
      title: "SB vs BTN · 77",
      action: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb. C'est à toi à la SB.",
      prompt: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb. C'est à toi à la SB.",
      table: {
        heroPos: "SB",
        heroHand: ["7♠", "7♥"],
        heroStack: "99,5 bb",
        heroBet: "SB 0,5 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (4x)"],
      correct: 2,
      rule: "À la SB contre le BTN, **toujours 3-bet ou fold, jamais call** : `77+` est un 3-bet pur (`66` et `55` mixtes). Taille OOP : 4x l'open.",
      nuance: "Un call en SB te laisse OOP toute la main et offre un super prix à la BB pour overcaller ou squeezer.",
      micros: "Un call en SB te laisse OOP toute la main et offre un super prix à la BB pour overcaller ou squeezer.",
      ref: "Ch. 2 · Preflop, sections 13, 15 et 16"
    },
    {
      id: "p10",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "HJ",
      hand: ["8♣", "8♦"],
      handCode: "88",
      title: "HJ vs LJ · 88",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb. C'est à toi au HJ.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb. C'est à toi au HJ.",
      table: {
        heroPos: "HJ",
        heroHand: ["8♣", "8♦"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 0,
      rule: "HJ contre LJ = **3-bet ou fold** (aucun call). `TT+` est en 3-bet pur, `99` est mixte (3-bet ou fold), et `88` et moins sont des **folds purs**.",
      nuance: "Caller `88` au HJ cappe ta range et invite le CO, le BTN et les blinds à entrer ou à squeezer.",
      micros: "Caller `88` au HJ cappe ta range et invite le CO, le BTN et les blinds à entrer ou à squeezer.",
      ref: "Ch. 2 · Preflop, sections 11 et 13"
    },

    /* =======================================================
       C. VS 3-BET — 10 spots (p11..p14 + p33..p38)
       ======================================================= */
    {
      id: "p11",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "CO",
      hand: ["K♠", "Q♠"],
      handCode: "KQs",
      title: "CO vs 3-bet du BTN · KQs",
      action: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg standard) 3-bet à 7,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg standard) 3-bet à 7,5bb.",
      table: {
        heroPos: "CO",
        heroHand: ["K♠", "Q♠"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Reg", bet: "3-bet 7,5 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,5–2,8x)"],
      correct: 1,
      rule: "CO contre le 3-bet du BTN : `KQs` et `AQs` sont des **calls purs** (`KQs` n'est pas un 4-bet bluff, il réalise trop bien son equity en call).",
      nuance: "Exploit micros/live : contre un 3-bettor nit (3-bet ≤ 5 %), tu peux folder `KQs` hors position.",
      micros: "Exploit micros/live : contre un 3-bettor nit (3-bet ≤ 5 %), tu peux folder `KQs` hors position.",
      ref: "Ch. 2 · Preflop, sections 20 et 22"
    },
    {
      id: "p12",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "SB",
      hand: ["A♦", "Q♦"],
      handCode: "AQs",
      title: "SB vs 3-bet de la BB · AQs",
      action: "Cash 6-max, 100bb. Tu ouvres à la SB à 3bb, la BB (reg standard) 3-bet à 9,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres à la SB à 3bb, la BB (reg standard) 3-bet à 9,5bb.",
      table: {
        heroPos: "SB",
        heroHand: ["A♦", "Q♦"],
        heroStack: "97 bb",
        heroBet: "Open 3 bb",
        pot: "12,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          BB: { status: "villain", tag: "Reg", bet: "3-bet 9,5 bb" }
        }
      },
      options: ["Fold", "Call", "4-bet (25bb)"],
      correct: 2,
      rule: "En SB contre une BB standard, la chart Upswing joue `AQs` et `TT` en **4-bet pur**. Ici, 25 bb font environ 2,6× le 3-bet.",
      nuance: "Un taux global autour de 5 % est un indice de range serrée. Regarde comment la BB joue face à tes opens de SB, le nombre d’occasions derrière la stat et le sizing avant d’ajuster ta défense.",
      micros: "Un taux global autour de 5 % est un indice de range serrée. Regarde comment la BB joue face à tes opens de SB, le nombre d’occasions derrière la stat et le sizing avant d’ajuster ta défense.",
      ref: "Ch. 2 · Preflop, sections 9, 20 et 22"
    },
    {
      id: "p13",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "HJ",
      hand: ["A♥", "J♣"],
      handCode: "AJo",
      title: "HJ vs 3-bet du CO · AJo",
      action: "Cash 6-max, 100bb. Tu ouvres au HJ à 2,5bb, le CO (reg) 3-bet à 7,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au HJ à 2,5bb, le CO (reg) 3-bet à 7,5bb.",
      table: {
        heroPos: "HJ",
        heroHand: ["A♥", "J♣"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "3-bet 7,5 bb" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,5–2,8x)"],
      correct: 0,
      rule: "La chart Upswing joue `AJo` en **fold pur** après ton open au HJ face au 3-bet du CO. Hors position, tu risques notamment d’être dominé par `AK` ou `AQ`.",
      nuance: "Pour travailler ton **leak #1**, pars de la chart pour ces deux positions, puis ajuste au prix, à la range adverse et à l’equity que tu peux réaliser. Ici, `AQs` call, tandis que `KQs` et `TT` mixent call et 4-bet.",
      micros: "Pour travailler ton **leak #1**, pars de la chart pour ces deux positions, puis ajuste au prix, à la range adverse et à l’equity que tu peux réaliser. Ici, `AQs` call, tandis que `KQs` et `TT` mixent call et 4-bet.",
      ref: "Ch. 2 · Preflop, sections 19 et 20"
    },
    {
      id: "p14",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "BTN",
      hand: ["5♠", "5♥"],
      handCode: "55",
      title: "BTN vs 3-bet de la SB · 55",
      action: "Cash 6-max, 100bb. Tu ouvres au BTN à 2,5bb, la SB (reg) 3-bet à 10bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au BTN à 2,5bb, la SB (reg) 3-bet à 10bb.",
      table: {
        heroPos: "BTN",
        heroHand: ["5♠", "5♥"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "13,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "villain", tag: "Reg", bet: "3-bet 10 bb" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,2–2,3x)"],
      correct: 1,
      rule: "BTN contre le 3-bet de la SB (le spot le plus fréquent) : en position, **toutes les paires `99` à `22` sont en call pur** sur la chart Upswing.",
      nuance: "Aux micros, si la SB est un nit (≤ 5 % de 3-bet) ou fait un méga 3-bet (5–6x), tu peux folder les petites paires.",
      micros: "Aux micros, si la SB est un nit (≤ 5 % de 3-bet) ou fait un méga 3-bet (5–6x), tu peux folder les petites paires.",
      ref: "Ch. 2 · Preflop, sections 19 et 20"
    },

    /* =======================================================
       D. DÉFENSE BB — 10 spots (p15..p18 + p45..p50)
       ======================================================= */
    {
      id: "p15",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["J♣", "T♣"],
      handCode: "JTs",
      title: "BB vs BTN (2,5bb) · JTs",
      action: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb, la SB folde. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb, la SB folde. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["J♣", "T♣"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "3-bet (4–5x)"],
      correct: 2,
      rule: "À la BB contre un open du BTN, la chart Upswing **3-bet en pur** `JTs`, `J9s` et `T9s` (en plus de `TT+`, `AQs+`, `AKo`). Taille OOP de la BB : 4 à 5x.",
      nuance: "Ne tombe pas dans le piège de tout caller en BB : tes suited connectors hauts bâtissent des 3-bets équilibrés qui jouent bien postflop.",
      micros: "Ne tombe pas dans le piège de tout caller en BB : tes suited connectors hauts bâtissent des 3-bets équilibrés qui jouent bien postflop.",
      ref: "Ch. 2 · Preflop, sections 10, 15 et 16"
    },
    {
      id: "p16",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["A♠", "5♠"],
      handCode: "A5s",
      title: "BB vs SB (3bb) · A5s",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui ouvre à 3bb. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui ouvre à 3bb. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["A♠", "5♠"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "villain", tag: "Reg", bet: "Open 3 bb" }
        }
      },
      options: ["Fold", "Call", "3-bet (9,5bb)"],
      correct: 2,
      rule: "BB contre SB : `A5s` est un **3-bet pur** dans les deux charts Upswing. En position contre la SB, la taille standard est ~3x (9,5bb).",
      nuance: "Contre une SB qui call trop de 3-bets, resserre tes bluffs et 3-bet plus gros en value linéaire.",
      micros: "Contre une SB qui call trop de 3-bets, resserre tes bluffs et 3-bet plus gros en value linéaire.",
      ref: "Ch. 2 · Preflop, sections 9 et 16"
    },
    {
      id: "p17",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["T♥", "T♣"],
      handCode: "TT",
      title: "BB vs LJ (2,5bb) · TT",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["T♥", "T♣"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "3-bet (4–5x)"],
      correct: 1,
      rule: "Face à l’open du LJ, la chart Upswing joue **`TT` en call pur**. `QQ+`, `AKs` et `AKo` sont des 3-bets purs. `JJ` mixe 3-bet et call.",
      nuance: "Erreur fréquente : 3-bet `TT` OOP contre UTG/LJ t'isole contre le haut d'une range serrée. Le call garde ses mains dominées en jeu.",
      micros: "Erreur fréquente : 3-bet `TT` OOP contre UTG/LJ t'isole contre le haut d'une range serrée. Le call garde ses mains dominées en jeu.",
      ref: "Ch. 2 · Preflop, sections 10 et 16"
    },
    {
      id: "p18",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["K♦", "8♦"],
      handCode: "K8s",
      title: "BB vs CO (2,5bb) · K8s",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, BTN et SB foldent. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, BTN et SB foldent. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["K♦", "8♦"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "3-bet (4–5x)"],
      correct: 1,
      rule: "BB contre CO (open 2,5bb) : tu paies 1,5bb pour un pot final de 5,5bb (27 % d'equity requise), tu fermes l'action et `K8s` est un **call pur**.",
      nuance: "Avec un rake élevé aux micros, resserre tes calls marginaux en BB. Les mains suited comme `K8s` gardent en général une meilleure jouabilité que les offsuits comparables.",
      micros: "Avec un rake élevé aux micros, resserre tes calls marginaux en BB. Les mains suited comme `K8s` gardent en général une meilleure jouabilité que les offsuits comparables.",
      ref: "Ch. 2 · Preflop, section 10"
    },

    /* =======================================================
       NOUVEAUX SPOTS OPEN (RFI) : p19..p25
       ======================================================= */
    {
      id: "p19",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "LJ",
      hand: ["A♣", "2♣"],
      handCode: "A2s",
      title: "LJ · Open (RFI) — A2s",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      table: {
        heroPos: "LJ",
        heroHand: ["A♣", "2♣"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          HJ: { status: "wait" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "En 6-max, **tous les `Axs`** (`A2s` à `AKs`) sont des opens purs dès le LJ (nut flush + bloqueur d'As + potentiel de wheel).",
      nuance: "En 9-max live (UTG/UTG+1), `A2s` redevient borderline : ne confonds pas ta chart 6-max (LJ) avec UTG en full ring.",
      micros: "En 9-max live (UTG/UTG+1), `A2s` redevient borderline : ne confonds pas ta chart 6-max (LJ) avec UTG en full ring.",
      ref: "Ch. 2 · Preflop, section 8"
    },
    {
      id: "p20",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "LJ",
      hand: ["K♦", "T♣"],
      handCode: "KTo",
      title: "LJ · Open (RFI) — KTo",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi au LJ.",
      table: {
        heroPos: "LJ",
        heroHand: ["K♦", "T♣"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          HJ: { status: "wait" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 0,
      rule: "Au LJ (et même au HJ), la frontière offsuit est **`ATo+` et `KJo+`**. `KTo` est un fold pur en EP/MP et ne devient borderline qu'au CO.",
      nuance: "Main offsuit facilement dominée (`AK`, `KQ`, `KJ`, `AT`) avec 5 joueurs derrière : aux micros comme en live, fold net.",
      micros: "Main offsuit facilement dominée (`AK`, `KQ`, `KJ`, `AT`) avec 5 joueurs derrière : aux micros comme en live, fold net.",
      ref: "Ch. 2 · Preflop, section 8"
    },
    {
      id: "p21",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "HJ",
      hand: ["5♠", "4♠"],
      handCode: "54s",
      title: "HJ · Open (RFI) — 54s",
      action: "Cash 6-max, 100bb. Le LJ folde, c'est à toi au HJ.",
      prompt: "Cash 6-max, 100bb. Le LJ folde, c'est à toi au HJ.",
      table: {
        heroPos: "HJ",
        heroHand: ["5♠", "4♠"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "Au HJ, tous les suited connectors **`98s`, `87s`, `76s`, `65s` et `54s`** entrent en open pur (au LJ, `98s–65s` étaient borderline et `54s` hors range).",
      nuance: "Sur une table très loose ou avec des short stacks (< 70bb) derrière, `54s` perd ses implied odds et peut se folder.",
      micros: "Sur une table très loose ou avec des short stacks (< 70bb) derrière, `54s` perd ses implied odds et peut se folder.",
      ref: "Ch. 2 · Preflop, sections 4 et 8"
    },
    {
      id: "p22",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "CO",
      hand: ["2♥", "2♠"],
      handCode: "22",
      title: "CO · Open (RFI) — 22",
      action: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      prompt: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["2♥", "2♠"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "Dès le CO, **toutes les paires `22+`** sont en open pur (`77+` pur au LJ, `55+` pur au HJ, `22+` pur au CO/BTN/SB).",
      nuance: "Jamais d'open-limp avec `22` : tu raises 2,5bb (ou tu foldes si un short stack agressif 3-bet shove souvent derrière).",
      micros: "Jamais d'open-limp avec `22` : tu raises 2,5bb (ou tu foldes si un short stack agressif 3-bet shove souvent derrière).",
      ref: "Ch. 2 · Preflop, sections 2 et 8"
    },
    {
      id: "p23",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "CO",
      hand: ["K♣", "6♣"],
      handCode: "K6s",
      title: "CO · Open (RFI) — K6s",
      action: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      prompt: "Cash 6-max, 100bb. LJ et HJ foldent, c'est à toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["K♣", "6♣"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2,5bb)"],
      correct: 1,
      rule: "Au CO, la frontière exacte des Rois suited en open pur est **`K6s+`** (`K5s` à `K3s` sont borderline, `K2s` fold). Au LJ et au HJ, le seuil pur était `K9s+`.",
      nuance: "Retiens l'escalier des `Kxs` en open pur : `K9s+` (LJ/HJ) → `K6s+` (CO) → tous les `Kxs` (BTN/SB).",
      micros: "Retiens l'escalier des `Kxs` en open pur : `K9s+` (LJ/HJ) → `K6s+` (CO) → tous les `Kxs` (BTN/SB).",
      ref: "Ch. 2 · Preflop, section 8"
    },
    {
      id: "p24",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "BTN",
      hand: ["K♠", "2♠"],
      handCode: "K2s",
      title: "BTN · Open (RFI) — K2s",
      action: "Cash 6-max, 100bb. LJ, HJ et CO foldent jusqu'à toi au BTN.",
      prompt: "Cash 6-max, 100bb. LJ, HJ et CO foldent jusqu'à toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["K♠", "2♠"],
        heroStack: "100 bb",
        pot: "1,5 bb",
        street: "PREFLOP · OPEN (RFI)",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "wait", bet: "SB 0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (2 à 2,5bb)"],
      correct: 1,
      rule: "Au BTN (38 % en open pur), **tous les `Axs` et tous les `Kxs`** (`K2s+`) s'ouvrent en pur, avec `Q4s+`, `J6s+`, `T7s+` et `97s+`.",
      nuance: "En position contre deux blinds, un Roi suited réalise très bien son equity grâce au flush draw haut et à la position.",
      micros: "En position contre deux blinds, un Roi suited réalise très bien son equity grâce au flush draw haut et à la position.",
      ref: "Ch. 2 · Preflop, sections 7 et 8"
    },
    {
      id: "p25",
      cat: "rfi",
      catLabel: "Open (RFI)",
      pos: "SB",
      hand: ["J♠", "9♣"],
      handCode: "J9o",
      title: "SB · Open (RFI) — J9o",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi à la SB contre la BB.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à toi à la SB contre la BB.",
      table: {
        heroPos: "SB",
        heroHand: ["J♠", "9♣"],
        heroStack: "99,5 bb",
        heroBet: "SB 0,5 bb",
        heroBetKind: "blind",
        pot: "1,5 bb",
        street: "PREFLOP · SB VS BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          BB: { status: "wait", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Raise (3bb)"],
      correct: 1,
      rule: "En SB (chart raise-only), la range d'open pur est identique au BTN : `A5o+`, `K8o+`, `Q9o+`, **`J9o+`**, `T9o`. Taille standard OOP : **3bb**.",
      nuance: "Contre une BB qui call trop, resserre ta range de SB et ouvre plus gros ; contre une BB qui overfolde, élargis avec tes borderline (`J8o`, `Q8o`).",
      micros: "Contre une BB qui call trop, resserre ta range de SB et ouvre plus gros ; contre une BB qui overfolde, élargis avec tes borderline (`J8o`, `Q8o`).",
      ref: "Ch. 2 · Preflop, sections 5, 8 et 9"
    },

    /* =======================================================
       NOUVEAUX SPOTS VS OPEN : p26..p32
       ======================================================= */
    {
      id: "p26",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "HJ",
      hand: ["Q♠", "J♠"],
      handCode: "QJs",
      title: "HJ vs LJ · QJs",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb. C'est à toi au HJ.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb. C'est à toi au HJ.",
      table: {
        heroPos: "HJ",
        heroHand: ["Q♠", "J♠"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "HJ contre LJ = **3-bet ou fold** (aucun call). Sur la chart Upswing, `QJs` est un **3-bet pur** (`TT+`, `AJs+`, `A5s`, `A4s`, `KJs+`, `QJs`, `AQo+`).",
      nuance: "Aux micros contre un nit UTG/LJ qui ouvre très serré, tu peux simplifier en foldant `QJs` plutôt que de le cold-caller.",
      micros: "Aux micros contre un nit UTG/LJ qui ouvre très serré, tu peux simplifier en foldant `QJs` plutôt que de le cold-caller.",
      ref: "Ch. 2 · Preflop, sections 11 et 13"
    },
    {
      id: "p27",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "CO",
      hand: ["9♥", "9♦"],
      handCode: "99",
      title: "CO vs LJ · 99",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, le HJ folde. À toi au CO.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, le HJ folde. À toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["9♥", "9♦"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "CO contre LJ = **3-bet ou fold** : sur la chart Upswing, **`99+` est un 3-bet pur** (`88` est mixte 3-bet ou fold). Presque toutes les positions 6-max 3-bettent `99` ou moins.",
      nuance: "Oublie le vieux réflexe « pas de 3-bet avec 99 et moins » : au CO, un call donne un super prix au BTN qui aura la position sur toi.",
      micros: "Oublie le vieux réflexe « pas de 3-bet avec 99 et moins » : au CO, un call donne un super prix au BTN qui aura la position sur toi.",
      ref: "Ch. 2 · Preflop, sections 11, 13 et 16"
    },
    {
      id: "p28",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "CO",
      hand: ["K♣", "Q♦"],
      handCode: "KQo",
      title: "CO vs HJ · KQo",
      action: "Cash 6-max, 100bb. Le LJ folde, le HJ ouvre à 2,5bb. À toi au CO.",
      prompt: "Cash 6-max, 100bb. Le LJ folde, le HJ ouvre à 2,5bb. À toi au CO.",
      table: {
        heroPos: "CO",
        heroHand: ["K♣", "Q♦"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "CO contre HJ : aucun call ; **`KQo` est un 3-bet pur** (`88+`, `A9s+`, `A5s`, `A4s`, `KTs+`, `QTs+`, `JTs`, `AQo+`, `KQo`).",
      nuance: "Contre un récréatif qui call trop les 3-bets, `KQo` reste un excellent 3-bet de value linéaire qui domine ses `Kx` et `Qx`.",
      micros: "Contre un récréatif qui call trop les 3-bets, `KQo` reste un excellent 3-bet de value linéaire qui domine ses `Kx` et `Qx`.",
      ref: "Ch. 2 · Preflop, sections 13 et 14"
    },
    {
      id: "p29",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "BTN",
      hand: ["A♦", "J♦"],
      handCode: "AJs",
      title: "BTN vs HJ · AJs",
      action: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb, le CO folde. C'est à toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb, le CO folde. C'est à toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["A♦", "J♦"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          CO: { status: "fold" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 1,
      rule: "Au BTN contre le HJ (et contre le LJ), **`AJs` et `ATs` sont des calls purs** (avec `99` à `66`). Ils ne passent en mixte 3-bet/call que contre le CO.",
      nuance: "En position au BTN, caller `AJs` garde les mains dominées du HJ et réalise superbement son equity postflop.",
      micros: "En position au BTN, caller `AJs` garde les mains dominées du HJ et réalise superbement son equity postflop.",
      ref: "Ch. 2 · Preflop, section 13"
    },
    {
      id: "p30",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "BTN",
      hand: ["A♥", "5♥"],
      handCode: "A5s",
      title: "BTN vs LJ · A5s",
      action: "Cash 6-max, 100bb. Le LJ (reg) ouvre à 2,5bb, HJ et CO foldent. À toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le LJ (reg) ouvre à 2,5bb, HJ et CO foldent. À toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["A♥", "5♥"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (3x)"],
      correct: 2,
      rule: "Au BTN contre le LJ (et contre le HJ), **`A5s` et `A4s` sont des 3-bets purs** (bloqueur d'As + nut flush + wheel ; mixtes 3-bet/call contre le CO).",
      nuance: "Aux micros contre un joueur loose qui ne folde jamais aux 3-bets, retire tes semi-bluffs `A5s`/`A4s` et joue linéaire en value.",
      micros: "Aux micros contre un joueur loose qui ne folde jamais aux 3-bets, retire tes semi-bluffs `A5s`/`A4s` et joue linéaire en value.",
      ref: "Ch. 2 · Preflop, sections 13, 14 et 16"
    },
    {
      id: "p31",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "SB",
      hand: ["K♠", "T♠"],
      handCode: "KTs",
      title: "SB vs LJ · KTs",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la SB.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la SB.",
      table: {
        heroPos: "SB",
        heroHand: ["K♠", "T♠"],
        heroStack: "99,5 bb",
        heroBet: "SB 0,5 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (4x)"],
      correct: 2,
      rule: "SB contre LJ = **3-bet ou fold** : sur la chart Upswing, `KTs` est un **3-bet pur** (`99+`, `ATs+`, `A5s`, `KTs+`, `QJs`, `AKo`). Taille OOP : 4x.",
      nuance: "À la SB, la chart ne cold-call jamais ; un call invite la BB avec d'excellentes pot odds et te condamne OOP.",
      micros: "À la SB, la chart ne cold-call jamais ; un call invite la BB avec d'excellentes pot odds et te condamne OOP.",
      ref: "Ch. 2 · Preflop, sections 11, 13 et 15"
    },
    {
      id: "p32",
      cat: "vs_open",
      catLabel: "Vs Open",
      pos: "SB",
      hand: ["6♣", "6♦"],
      handCode: "66",
      title: "SB vs CO · 66",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, le BTN folde. C'est à toi à la SB.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, le BTN folde. C'est à toi à la SB.",
      table: {
        heroPos: "SB",
        heroHand: ["6♣", "6♦"],
        heroStack: "99,5 bb",
        heroBet: "SB 0,5 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BTN: { status: "fold" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Call", "3-bet (4x)"],
      correct: 0,
      rule: "SB contre CO : **aucun call**. `99+` est en 3-bet pur, `88` et `77` sont mixtes (3-bet ou fold), et **`66` et moins sont des folds purs**.",
      nuance: "Cold-caller `66` en SB pour set-miner OOP est un leak classique : la BB peut squeezer et tu réalises mal ton equity.",
      micros: "Cold-caller `66` en SB pour set-miner OOP est un leak classique : la BB peut squeezer et tu réalises mal ton equity.",
      ref: "Ch. 2 · Preflop, sections 11, 13 et 16"
    },

    /* =======================================================
       NOUVEAUX SPOTS VS 3-BET : p33..p38
       ======================================================= */
    {
      id: "p33",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "LJ",
      hand: ["A♠", "K♠"],
      handCode: "AKs",
      title: "LJ vs 3-bet du HJ (Micros) · AKs",
      action: "Cash 6-max micros, 100bb. Tu ouvres au LJ à 2,5bb, le HJ (pool micros serré) te 3-bet à 7,5bb. Quelle ligne privilégie Philip (Splitsuit) dans ta Bible ?",
      prompt: "Cash 6-max micros, 100bb. Tu ouvres au LJ à 2,5bb, le HJ (pool micros serré) te 3-bet à 7,5bb. Quelle ligne privilégie Philip (Splitsuit) dans ta Bible ?",
      table: {
        heroPos: "LJ",
        heroHand: ["A♠", "K♠"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          HJ: { status: "villain", tag: "Micros serré", bet: "3-bet 7,5 bb" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call (flat AKs)", "4-bet (20bb)"],
      correct: 1,
      rule: "**Choix de Philip (Splitsuit, *Optimizing AK*)** : après ton open EP/MP contre un 3-bet serré, **flat `AKs`** (elle joue superbement postflop) et réserve plutôt le 4-bet à `AKo` quand tu mixes.",
      nuance: "La chart Upswing 4-bet `AKs` en pur contre un reg actif, mais aux micros où le 3-bet vs LJ est très serré, Philip applique Splitsuit d'abord.",
      micros: "La chart Upswing 4-bet `AKs` en pur contre un reg actif, mais aux micros où le 3-bet vs LJ est très serré, Philip applique Splitsuit d'abord.",
      ref: "Ch. 2 · Preflop, section 20"
    },
    {
      id: "p34",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "CO",
      hand: ["A♦", "K♣"],
      handCode: "AKo",
      title: "CO vs 3-bet du BTN · AKo",
      action: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg actif) te 3-bet à 7,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg actif) te 3-bet à 7,5bb.",
      table: {
        heroPos: "CO",
        heroHand: ["A♦", "K♣"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Reg actif", bet: "3-bet 7,5 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,5–2,8x)"],
      correct: 2,
      rule: "À 100 bb, en CO contre un BTN actif, la chart Upswing joue `AKo` en **4-bet pur**. Ta Bible privilégie le 4-bet dans ce spot. Si tu mixes avec `AK`, elle reprend le repère de Splitsuit : 4-bet plutôt `AKo` et call plutôt `AKs`.",
      nuance: "Contre un BTN dont la range est serrée dans ce spot, le call se défend si le prix et la réalisation d’equity le justifient. À 120 bb ou plus, ta Bible privilégie le call avec `AK` la plupart du temps. À 100 bb contre un reg standard dans ce spot, elle retient le 4-bet suivi d’un call du shove.",
      micros: "Contre un BTN dont la range est serrée dans ce spot, le call se défend si le prix et la réalisation d’equity le justifient. À 120 bb ou plus, ta Bible privilégie le call avec `AK` la plupart du temps. À 100 bb contre un reg standard dans ce spot, elle retient le 4-bet suivi d’un call du shove.",
      ref: "Ch. 2 · Preflop, sections 20 et 22"
    },
    {
      id: "p35",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "CO",
      hand: ["A♥", "7♥"],
      handCode: "A7s",
      title: "CO vs 3-bet du BTN · A7s",
      action: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg) te 3-bet à 7,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb, le BTN (reg) te 3-bet à 7,5bb.",
      table: {
        heroPos: "CO",
        heroHand: ["A♥", "7♥"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Reg", bet: "3-bet 7,5 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,5–2,8x)"],
      correct: 0,
      rule: "Retiens les seuils `Axs` face au 3-bet : `A9s` au LJ/HJ, **`A8s` au CO** (et encore, contre le BTN même `A8s` se folde !), `A7s` au BTN, `A2s` à la SB. Au CO, `A7s` est un **fold pur**.",
      nuance: "Les petits `Axs` qui continuent en 4-bet bluff sont `A5s`/`A4s` (potentiel de wheel), pas `A7s`/`A6s` qui jouent mal OOP (Leak #1).",
      micros: "Les petits `Axs` qui continuent en 4-bet bluff sont `A5s`/`A4s` (potentiel de wheel), pas `A7s`/`A6s` qui jouent mal OOP (Leak #1).",
      ref: "Ch. 2 · Preflop, sections 20 et 22"
    },
    {
      id: "p36",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "BTN",
      hand: ["A♣", "9♣"],
      handCode: "A9s",
      title: "BTN vs 3-bet de la BB · A9s",
      action: "Cash 6-max, 100bb. Tu ouvres au BTN à 2,5bb, la SB folde, la BB (reg) te 3-bet à 11bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres au BTN à 2,5bb, la SB folde, la BB (reg) te 3-bet à 11bb.",
      table: {
        heroPos: "BTN",
        heroHand: ["A♣", "9♣"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "14 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Reg", bet: "3-bet 11 bb" }
        }
      },
      options: ["Fold", "Call", "4-bet (2,2–2,3x)"],
      correct: 1,
      rule: "La chart Upswing joue `A9s` en **call pur** au BTN face à la BB. Ici, tu as 8,5 bb à payer pour un pot final de 22,5 bb, dont 0,5 bb de SB, soit **37,8 % avant rake**.",
      nuance: "Pour le même open à 2,5 bb, la Bible donne **32,3 %** contre un 3-bet à 7,5 bb. À 11 bb, tiens compte du prix plus élevé, de la range que tu attribues à la BB et de l’equity que tu peux réaliser en position.",
      micros: "Pour le même open à 2,5 bb, la Bible donne **32,3 %** contre un 3-bet à 7,5 bb. À 11 bb, tiens compte du prix plus élevé, de la range que tu attribues à la BB et de l’equity que tu peux réaliser en position.",
      ref: "Ch. 2 · Preflop, sections 19 et 20"
    },
    {
      id: "p37",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "SB",
      hand: ["T♠", "T♦"],
      handCode: "TT",
      title: "SB vs 3-bet de la BB · TT",
      action: "Cash 6-max, 100bb. Tu ouvres à la SB à 3bb, la BB (reg standard) te 3-bet à 9,5bb.",
      prompt: "Cash 6-max, 100bb. Tu ouvres à la SB à 3bb, la BB (reg standard) te 3-bet à 9,5bb.",
      table: {
        heroPos: "SB",
        heroHand: ["T♠", "T♦"],
        heroStack: "97 bb",
        heroBet: "Open 3 bb",
        pot: "12,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          BB: { status: "villain", tag: "Reg", bet: "3-bet 9,5 bb" }
        }
      },
      options: ["Fold", "Call", "4-bet (25bb)"],
      correct: 2,
      rule: "Sur la chart Upswing, en SB contre BB, `TT` et `AQs` sont des **4-bets purs**. Avec `TT`, la chart mixe call et 4-bet dans d’autres spots, dont CO contre BTN, HJ contre CO et BTN contre SB.",
      nuance: "Le 4-bet à 25 bb fait environ 2,6× le 3-bet. Le 19 % est un repère de la chart à fréquences BB contre SB. Contre une BB très serrée dans ce spot, réévalue sa range, le prix du call et l’equity que tu peux réaliser hors position.",
      micros: "Le 4-bet à 25 bb fait environ 2,6× le 3-bet. Le 19 % est un repère de la chart à fréquences BB contre SB. Contre une BB très serrée dans ce spot, réévalue sa range, le prix du call et l’equity que tu peux réaliser hors position.",
      ref: "Ch. 2 · Preflop, sections 9, 20 et 27"
    },
    {
      id: "p38",
      cat: "vs_3bet",
      catLabel: "Vs 3-Bet",
      pos: "CO",
      hand: ["J♥", "J♣"],
      handCode: "JJ",
      title: "CO vs 3-bet du BTN (Micros/Live) · JJ",
      action: "Cash 6-max micros, 100bb. Tu ouvres au CO à 2,5bb, le BTN (joueur standard des micros) te 3-bet à 7,5bb.",
      prompt: "Cash 6-max micros, 100bb. Tu ouvres au CO à 2,5bb, le BTN (joueur standard des micros) te 3-bet à 7,5bb.",
      table: {
        heroPos: "CO",
        heroHand: ["J♥", "J♣"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "11,5 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Micros std", bet: "3-bet 7,5 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "4-bet (20bb)"],
      correct: 1,
      rule: "Contre ce BTN standard des micros, ta Bible retient le **call** avec `JJ`. Si tu 4-bet à 20 bb et que le BTN shove 100 bb, il te reste 80 bb à payer pour un pot final de 201,5 bb, soit **39,7 % avant rake**. `JJ` a environ 36 % contre `QQ+` et `AK`.",
      nuance: "La chart Upswing joue `JJ` en 4-bet pur en CO contre BTN. Ta Bible retient le 4-bet suivi d’un call du shove avec `JJ` contre un BTN qui 3-bet très large dans ce spot. Contre un joueur standard ou serré aux micros ou en live, elle privilégie le call du 3-bet.",
      micros: "La chart Upswing joue `JJ` en 4-bet pur en CO contre BTN. Ta Bible retient le 4-bet suivi d’un call du shove avec `JJ` contre un BTN qui 3-bet très large dans ce spot. Contre un joueur standard ou serré aux micros ou en live, elle privilégie le call du 3-bet.",
      ref: "Ch. 2 · Preflop, sections 20 et 27"
    },

    /* =======================================================
       E. SQUEEZE & 4-BET — 6 spots (p39..p44)
       ======================================================= */
    {
      id: "p39",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "BB",
      hand: ["A♥", "J♥"],
      handCode: "AJs",
      title: "BB · Squeeze vs CO + BTN — AJs",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, le BTN call, la SB folde. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, le BTN call, la SB folde. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["A♥", "J♥"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "6,5 bb",
        street: "PREFLOP · SQUEEZE",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Opener", bet: "Open 2,5 bb" },
          BTN: { status: "villain", tag: "Caller", bet: "Call 2,5 bb" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call (1,5bb)", "Squeeze (12–13bb)"],
      correct: 2,
      rule: "De la BB après CO open + BTN call, **`AJs` est un squeeze pur** (`TT+`, `ATs+`, `KTs+`, `QTs+`, `JTs`, `T9s`, `AQo+`). Taille OOP : 4x + 1 à 1,5 open par caller (~12 à 13,5bb).",
      nuance: "La range du BTN caller est capée (il aurait 3-bet ses premiums). Aux micros, squeeze encore plus linéaire en value si les deux callent trop.",
      micros: "La range du BTN caller est capée (il aurait 3-bet ses premiums). Aux micros, squeeze encore plus linéaire en value si les deux callent trop.",
      ref: "Ch. 2 · Preflop, sections 15 et 17"
    },
    {
      id: "p40",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "BTN",
      hand: ["A♠", "J♦"],
      handCode: "AJo",
      title: "BTN · Squeeze vs HJ + CO — AJo",
      action: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb, le CO call. C'est à toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le HJ ouvre à 2,5bb, le CO call. C'est à toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["A♠", "J♦"],
        heroStack: "100 bb",
        pot: "6,5 bb",
        street: "PREFLOP · SQUEEZE",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "villain", tag: "Opener", bet: "Open 2,5 bb" },
          CO: { status: "villain", tag: "Caller", bet: "Call 2,5 bb" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      options: ["Fold", "Overcall (2,5bb)", "Squeeze (10bb)"],
      correct: 2,
      rule: "Du BTN après HJ open + CO call, la chart Upswing joue **`AJo` en squeeze pur** (~9,75–10bb, avec `88+`, `ATs+`, `KTs+`, `QTs+`, `JTs`, `AQo+`).",
      nuance: "Garde les overcalls au BTN pour les petites paires et suited connectors (implied odds en multiway) ; contre un HJ nit, tu peux toutefois folder `AJo`.",
      micros: "Garde les overcalls au BTN pour les petites paires et suited connectors (implied odds en multiway) ; contre un HJ nit, tu peux toutefois folder `AJo`.",
      ref: "Ch. 2 · Preflop, sections 15 et 17"
    },
    {
      id: "p41",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "BTN",
      hand: ["K♠", "Q♦"],
      handCode: "KQo",
      title: "BTN (caller) face au squeeze de la BB · KQo",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, tu call au BTN, la BB squeeze à 12bb et le CO folde. À toi au BTN.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, tu call au BTN, la BB squeeze à 12bb et le CO folde. À toi au BTN.",
      table: {
        heroPos: "BTN",
        heroHand: ["K♠", "Q♦"],
        heroStack: "97,5 bb",
        heroBet: "Call 2,5 bb",
        pot: "17,5 bb",
        street: "PREFLOP · FACE AU SQUEEZE",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold", tag: "Open → Fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Squeezer", bet: "Squeeze 12 bb" }
        }
      },
      options: ["Fold", "Call (9,5bb)", "4-bet (25bb)"],
      correct: 0,
      rule: "Quand tu as callé au BTN et que la BB squeeze, **`KQo` est un fold pur** sur la chart Upswing (avec `AJo`, `A9s–A6s`, `T9s`, `33`, `22`). De plus, le CO a foldé : le prix est moins bon.",
      nuance: "Aux micros et en live, le squeeze de la BB est très orienté value : ne défends que le haut de ta range de call (`JJ–99`, `AQs`, `AJs`, `KQs`).",
      micros: "Aux micros et en live, le squeeze de la BB est très orienté value : ne défends que le haut de ta range de call (`JJ–99`, `AQs`, `AJs`, `KQs`).",
      ref: "Ch. 2 · Preflop, section 21"
    },
    {
      id: "p42",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "BB",
      hand: ["A♠", "Q♠"],
      handCode: "AQs",
      title: "BB · Cold 4-bet vs BTN + SB — AQs",
      action: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb, la SB 3-bet à 10bb. C'est à toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le BTN ouvre à 2,5bb, la SB 3-bet à 10bb. C'est à toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["A♠", "Q♠"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "13,5 bb",
        street: "PREFLOP · COLD 4-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Opener", bet: "Open 2,5 bb" },
          SB: { status: "villain", tag: "3-bettor", bet: "3-bet 10 bb" }
        }
      },
      options: ["Fold", "Cold call (9bb)", "Cold 4-bet (23–24bb)"],
      correct: 2,
      rule: "Face à un open + un 3-bet, c'est **cold 4-bet ou fold — jamais cold call** (sandwich entre deux joueurs). Dans ce spot le plus fréquent (BTN + SB), `AQs` est un **cold 4-bet pur** à 23–24bb.",
      nuance: "Si la SB 5-bet all-in, la chart calle `AQs` contre la SB (et le folde contre le BTN), mais aux micros/live resserre tes calls de 5-bet à `QQ+` et `AK`.",
      micros: "Si la SB 5-bet all-in, la chart calle `AQs` contre la SB (et le folde contre le BTN), mais aux micros/live resserre tes calls de 5-bet à `QQ+` et `AK`.",
      ref: "Ch. 2 · Preflop, section 23"
    },
    {
      id: "p43",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "BB",
      hand: ["A♦", "Q♣"],
      handCode: "AQo",
      title: "BB face au 4-bet de la SB (Micros) · AQo",
      action: "Cash 6-max micros, 100bb. La SB (joueur standard des micros) ouvre à 3bb, tu 3-bet à 9,5bb en BB, et la SB te 4-bet à 25bb.",
      prompt: "Cash 6-max micros, 100bb. La SB (joueur standard des micros) ouvre à 3bb, tu 3-bet à 9,5bb en BB, et la SB te 4-bet à 25bb.",
      table: {
        heroPos: "BB",
        heroHand: ["A♦", "Q♣"],
        heroStack: "90,5 bb",
        heroBet: "3-bet 9,5 bb",
        pot: "34,5 bb",
        street: "PREFLOP · FACE AU 4-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "villain", tag: "Micros std", bet: "4-bet 25 bb" }
        }
      },
      options: ["Fold", "Call (15,5bb)", "5-bet All-in"],
      correct: 0,
      rule: "Aux micros et en live, **respecte le 4-bet** (`AA`, `KK`, parfois `QQ`/`AK`) : `AQo` (comme `AQs` et `77`) est un **fold** discipliné. Ne calle jamais un 4-bet « pour voir le flop » (25 % du stack).",
      nuance: "Contre un reg online équilibré en BB vs SB, la chart Upswing continue `AQo` en **5-bet ou call** (`R51 C49`), mais aux micros le pool 4-bet beaucoup trop value.",
      micros: "Contre un reg online équilibré en BB vs SB, la chart Upswing continue `AQo` en **5-bet ou call** (`R51 C49`), mais aux micros le pool 4-bet beaucoup trop value.",
      ref: "Ch. 2 · Preflop, sections 3 et 24"
    },
    {
      id: "p44",
      cat: "squeeze_4bet",
      catLabel: "Squeeze & 4-Bet",
      pos: "CO",
      hand: ["J♠", "J♥"],
      handCode: "JJ",
      title: "CO face au cold 4-bet du BTN (Micros) · JJ",
      action: "Cash 6-max micros, 100bb. Le HJ ouvre à 2,5bb, tu 3-bet à 7,5bb au CO, le BTN (inconnu des micros) fait un cold 4-bet à 20bb et le HJ folde.",
      prompt: "Cash 6-max micros, 100bb. Le HJ ouvre à 2,5bb, tu 3-bet à 7,5bb au CO, le BTN (inconnu des micros) fait un cold 4-bet à 20bb et le HJ folde.",
      table: {
        heroPos: "CO",
        heroHand: ["J♠", "J♥"],
        heroStack: "92,5 bb",
        heroBet: "3-bet 7,5 bb",
        pot: "31,5 bb",
        street: "PREFLOP · FACE AU COLD 4-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold", tag: "Open → Fold" },
          BTN: { status: "villain", tag: "Micros", bet: "Cold 4-bet 20 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      options: ["Fold", "Call (12,5bb)", "5-bet All-in"],
      correct: 0,
      rule: "Le cold 4-bet est **massivement sous-bluffé aux micros et en live** (`QQ+` et `AK`, souvent `KK+` chez un passif). Aux micros et en live, ta Bible recommande de **folder `JJ`** (et de garder `AA`/`KK` en 5-bet).",
      nuance: "Sur la chart Upswing contre un reg online équilibré, le CO call `JJ`, `TT` et `AQs` face au cold 4-bet du BTN — mais c'est beaucoup trop large aux micros.",
      micros: "Sur la chart Upswing contre un reg online équilibré, le CO call `JJ`, `TT` et `AQs` face au cold 4-bet du BTN — mais c'est beaucoup trop large aux micros.",
      ref: "Ch. 2 · Preflop, sections 3, 25 et 27"
    },

    /* =======================================================
       NOUVEAUX SPOTS DÉFENSE BB : p45..p50
       ======================================================= */
    {
      id: "p45",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["K♠", "9♦"],
      handCode: "K9o",
      title: "BB vs LJ (2,5bb) · K9o",
      action: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb, tout le monde folde jusqu'à toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["K♠", "9♦"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "3-bet (4–5x)"],
      correct: 0,
      rule: "Face au LJ, **`K9o` est un fold pur**. La chart call `AQo`, `KQo`, `AJo`, `KJo` et `ATo`, mixe call et fold avec `QJo` et 3-bet `AKo` en pur. Dans la grille Upswing sans fréquences, `K9o` se call face au BTN et face à la SB.",
      nuance: "Même avec un bon prix en BB, un offsuit dominé OOP contre une range EP serrée réalise très mal son equity et crée de lourdes reverse implied odds.",
      micros: "Même avec un bon prix en BB, un offsuit dominé OOP contre une range EP serrée réalise très mal son equity et crée de lourdes reverse implied odds.",
      ref: "Ch. 2 · Preflop, section 10"
    },
    {
      id: "p46",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["J♥", "J♦"],
      handCode: "JJ",
      title: "BB vs CO (2,5bb) · JJ",
      action: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, BTN et SB foldent. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, BTN et SB foldent. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["J♥", "J♦"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call", "3-bet (4–5x)"],
      correct: 2,
      rule: "Seuils des paires en 3-bet pur de la BB (charts Upswing) : `QQ+` vs LJ/HJ, **`JJ+` vs CO** (`TT` mixte), et `TT+` vs BTN/SB. Contre le CO, `JJ` est un **3-bet pur**.",
      nuance: "Taille OOP de la BB, 4 à 5x l’open, soit 10 à 12,5 bb contre 2,5 bb. Tu prends de la value sur son open large (22 à 29 %) et tu nies l’equity de ses overcards quand elles foldent.",
      micros: "Taille OOP de la BB, 4 à 5x l’open, soit 10 à 12,5 bb contre 2,5 bb. Tu prends de la value sur son open large (22 à 29 %) et tu nies l’equity de ses overcards quand elles foldent.",
      ref: "Ch. 2 · Preflop, sections 10, 15 et 16"
    },
    {
      id: "p47",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["K♣", "4♦"],
      handCode: "K4o",
      title: "BB vs min-raise du BTN (2bb) · K4o",
      action: "Cash 6-max, 100bb. Le BTN ouvre en min-raise à 2bb, la SB folde. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Le BTN ouvre en min-raise à 2bb, la SB folde. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["K♣", "4♦"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "3,5 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Min-raise", bet: "Open 2 bb" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call (1bb)", "3-bet (4–5x)"],
      correct: 1,
      rule: "Face à un min-raise de **2bb** du BTN, tu paies 1bb pour 4,5bb (**22 % d'equity requise**) : la défense totale monte à **66 %** (*GTO Gems*, Gem #9), descendant jusqu'à `K4o` et `64o` en **call**.",
      nuance: "Avec un rake élevé aux micros, tu peux resserrer les pires offsuits bas (`64o`), mais ne rate pas la différence énorme entre un open 2bb (66 %) et 3bb (31 %).",
      micros: "Avec un rake élevé aux micros, tu peux resserrer les pires offsuits bas (`64o`), mais ne rate pas la différence énorme entre un open 2bb (66 %) et 3bb (31 %).",
      ref: "Ch. 2 · Preflop, sections 3 et 10"
    },
    {
      id: "p48",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["Q♠", "9♦"],
      handCode: "Q9o",
      title: "BB vs gros open du BTN (3bb) · Q9o",
      action: "Cash 6-max micros, 100bb. Le BTN ouvre gros à 3bb, la SB folde. À toi à la BB.",
      prompt: "Cash 6-max micros, 100bb. Le BTN ouvre gros à 3bb, la SB folde. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["Q♠", "9♦"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4,5 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Open 3bb", bet: "Open 3 bb" },
          SB: { status: "fold" }
        }
      },
      options: ["Fold", "Call (2bb)", "3-bet (4–5x)"],
      correct: 0,
      rule: "À 2,5 bb, `Q9o` mixe call et fold chez Upswing et se call en pur dans *GTO Gems*. Dans la grille *GTO Gems* à 3 bb, **`Q9o` fold** et la défense totale passe de 44 % à 31 %. Ici, tu paies 2 bb pour un pot final de 6,5 bb, soit environ **31 % avant rake**.",
      nuance: "Plus l'open est gros, plus tu resserres tes calls offsuits (les suited gardent mieux leur jouabilité) et plus une grande part de ta défense passe en 3-bet.",
      micros: "Plus l'open est gros, plus tu resserres tes calls offsuits (les suited gardent mieux leur jouabilité) et plus une grande part de ta défense passe en 3-bet.",
      ref: "Ch. 2 · Preflop, sections 3 et 10"
    },
    {
      id: "p49",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["T♠", "T♥"],
      handCode: "TT",
      title: "BB vs SB (3bb) · TT",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui ouvre à 3bb. À toi à la BB.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui ouvre à 3bb. À toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["T♠", "T♥"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "4 bb",
        street: "PREFLOP · DÉFENSE BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "villain", tag: "Reg", bet: "Open 3 bb" }
        }
      },
      options: ["Fold", "Call (2bb)", "3-bet (9,5bb)"],
      correct: 2,
      rule: "En BB contre la SB, **`TT+` est un 3-bet pur** dans les deux charts Upswing. `99` et `88` mixent 3-bet et call. Avec `77`, la grille à fréquences mixe **22 % de 3-bet et 78 % de call**. La grille sans fréquences joue call pur. En position, le repère est **9,5 bb**.",
      nuance: "Contre la range la plus large de la table (38–48 %), `TT` en position est une main premium qui veut bâtir le pot tout de suite.",
      micros: "Contre la range la plus large de la table (38–48 %), `TT` en position est une main premium qui veut bâtir le pot tout de suite.",
      ref: "Ch. 2 · Preflop, sections 9, 15 et 16"
    },
    {
      id: "p50",
      cat: "bb_def",
      catLabel: "Défense BB",
      pos: "BB",
      hand: ["9♠", "8♠"],
      handCode: "98s",
      title: "BB face au limp de la SB · 98s",
      action: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui complète (limp 1bb). C'est à toi à la BB.",
      prompt: "Cash 6-max, 100bb. Tout le monde folde jusqu'à la SB qui complète (limp 1bb). C'est à toi à la BB.",
      table: {
        heroPos: "BB",
        heroHand: ["9♠", "8♠"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "2 bb",
        street: "PREFLOP · VS LIMP SB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "villain", tag: "Limp", bet: "Limp 1 bb" }
        }
      },
      options: ["Check", "Raise (4bb)"],
      correct: 1,
      rule: "Face au limp de la SB, la BB iso-raise à **4bb** (~3,5 à 4,5x) 38 % du temps : **`98s` est un raise pur** sur la chart Upswing (avec `77+`, `98s–65s`, `ATs+`, `K9s+`, `Q9s+`, `J9s+`, `T8s+`, `AJo+`, `KQo`).",
      nuance: "En position contre une range de limp souvent capée, bâtis le pot avec tes mains à forte jouabilité et mets la SB sous pression postflop.",
      micros: "En position contre une range de limp souvent capée, bâtis le pot avec tes mains à forte jouabilité et mets la SB sous pression postflop.",
      ref: "Ch. 2 · Preflop, sections 5 et 9"
    }
  ];

  var QUIZ_QUESTIONS = [
    /* =======================================================
       A. MES 5 LEAKS — 8 questions (q1..q5 + q17..q19)
       ======================================================= */
    {
      id: "q1",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #1",
      title: "Face au 3-bet d'un nit, hors position",
      hand: ["K♦", "Q♣"],
      table: {
        heroPos: "CO",
        heroHand: ["K♦", "Q♣"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "12 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Nit · 3-bet 4 %", bet: "3-bet 8 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max, 100bb. Tu ouvres au CO à 2,5bb. Le BTN (joueur serré, 3-bet à 4 %) te 3-bet à 8bb. Que fais-tu ?",
      options: [
        "Call pour voir le flop : KQo a deux grosses cartes",
        "Fold : hors position contre un 3-bettor ≤ 5 %, ta main est trop souvent dominée",
        "4-bet bluff à 21bb pour profiter de tes bloqueurs K et Q",
        "Call au flop seulement si tu touches top pair"
      ],
      correct: 1,
      explain: "C'est ton **leak #1** : caller un 3-bet OOP avec une main moyenne coûte très cher. Contre un 3-bet ≤ 5 %, sa range ressemble à `TT+`, `AK`, `AQ`, `AJs`, `KQs` : même `KQs` OOP se folde en exploit, et aucun 4-bet bluff contre un nit.",
      ref: "Ch. 2 · Preflop, sections 19 et 20 · Leak #1"
    },
    {
      id: "q2",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #2",
      title: "Top pair kicker faible en pot multiway",
      hand: ["A♠", "8♠"],
      flop: ["A♦", "T♣", "9♣"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♠", "8♠"],
        pot: "Multiway (3-way)",
        street: "FLOP · LIVE 1/2",
        board: { flop: ["A♦", "T♣", "9♣"] },
        seats: {
          LJ: { status: "villain", tag: "Passif", bet: "Bet 75 % pot" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Caller", bet: "Call 75 %" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Live 1/2, pot 3-way au flop. Le joueur EP (très passif) bet 75 % du pot et le CO call devant toi. C'est à toi au BTN avec top pair.",
      options: [
        "Call : j'ai top pair et le pot grossit",
        "Raise pour protection contre le flush draw",
        "Fold : en multiway, tout descend d'un cran et ta main est écrasée",
        "Call pour évaluer la turn en position"
      ],
      correct: 2,
      explain: "En multiway, **tout descend d'un cran** : face à un gros bet d'un passif ET un caller devant toi sur un board connecté, `A8` est très souvent dominé (meilleur As, deux paires, set) ou en danger contre des combo draws. C'est ton **leak #2** (call trop large) : ne cède rien inutilement.",
      ref: "Ch. 3 · Postflop, sections 14, 16 et 22 · Leak #2"
    },
    {
      id: "q3",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #3",
      title: "Check-raisé à la turn après un bet de protection",
      hand: ["A♥", "2♥"],
      flop: ["9♣", "7♦", "3♣"],
      turn: "2♦",
      table: {
        heroPos: "BTN",
        heroHand: ["A♥", "2♥"],
        heroBet: "Bet 40 %",
        pot: "SRP · Turn",
        street: "TURN · CHECK-RAISÉ",
        board: { flop: ["9♣", "7♦", "3♣"], turn: "2♦" },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Passif", bet: "Check-raise 3x" }
        }
      },
      prompt: "Cash 6-max micros, 100bb. Tu ouvres au BTN, la BB (joueur passif inconnu) call. Check-check au flop. À la turn, il checke, tu fais un petit bet de protection (40 % du pot) et il te **check-raise 3x**.",
      options: [
        "Call une street : tu as top kicker et l'As de cœur",
        "Fold : un raise à la turn aux micros sans main très forte ni read est surtout de la value",
        "3-bet bluff pour représenter un brelan de 2",
        "Call pour voir la river, car tu es en position"
      ],
      correct: 1,
      explain: "Exemple exact de ta Bible (`Ch. 3, section 7`) et ton **leak #3** : ton petit bet de protection à la turn était bon pour nier l'equity de ses overcards, mais face à un **raise à la turn** d'un passif sans main très forte ni read, la réponse est un fold discipliné.",
      ref: "Ch. 3 · Postflop, section 7 · Leak #3"
    },
    {
      id: "q4",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #4",
      title: "Bluffer contre le preflop raiser sur son board",
      hand: ["7♠", "6♠"],
      flop: ["K♣", "J♦", "4♥"],
      table: {
        heroPos: "BB",
        heroHand: ["7♠", "6♠"],
        heroBet: "Check",
        pot: "Live 1/2 · SRP",
        street: "FLOP · OOP",
        board: { flop: ["K♣", "J♦", "4♥"] },
        seats: {
          LJ: { status: "villain", tag: "Open 4x", bet: "C-bet 2/3 pot" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Live 1/2. Un joueur standard ouvre EP à 4x, tu défends en BB. Tu checks, il c-bet 2/3 du pot. Tu te dis qu'il a peut-être raté avec TT ou AQ.",
      options: [
        "Check-raise 3x en bluff pour représenter KJ ou 44",
        "Call pour donk bet la turn",
        "Fold : ce board frappe massivement le preflop raiser et tu n'as ni paire ni draw",
        "Call pour floater OOP et prendre le pot plus tard"
      ],
      correct: 2,
      explain: "Ton **leak #4** (bluffer contre un joueur qui a raisé preflop fonctionne rarement) rejoint la règle du check-raise en BB (`Ch. 4, sections 5 et 26`) : sur un board haut qui favorise le preflop raiser (`KJ4`, `AK9`, `KJT`), la BB ne check-raise qu'environ **5 %**. Sans paire ni tirage, fold net.",
      ref: "Ch. 4 · Flop, sections 5, 25 et 26 · Leak #4"
    },
    {
      id: "q5",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #5",
      title: "Call « pour voir le flop » face à un 4-bet",
      hand: ["A♥", "Q♣"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♥", "Q♣"],
        heroStack: "92,5 bb",
        heroBet: "3-bet 7,5 bb",
        pot: "33 bb",
        street: "PREFLOP · FACE AU 4-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Micros", bet: "4-bet 24 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max micros, 100bb. Le CO (inconnu des micros) ouvre à 2,5bb, tu 3-bet à 7,5bb au BTN, et il te **4-bet à 24bb**. Tu es tenté de payer « pour voir ce qui tombe ».",
      options: [
        "Call : tu es en position et c'est seulement 16,5bb de plus",
        "5-bet all-in pour faire folder ses bluffs",
        "Fold : aux micros le 4-bet est massivement value et engage ~25 % du stack",
        "Call si le vilain n'est pas un nit confirmé au HUD"
      ],
      correct: 2,
      explain: "Ton **leak #5** (call « pour voir ») touche directement la règle d'or face au 4-bet : **ne calle jamais un 4-bet « pour voir le flop »** — il engage environ 25 % de ton stack. Aux micros et en live, respecte le 4-bet (`AA`, `KK`, parfois `QQ`/`AK`) : `AQo` se folde.",
      ref: "Ch. 2 · Preflop, section 24 · Leak #5"
    },

    /* =======================================================
       B. FONDATIONS — 8 questions (q6..q8 + q20..q24)
       ======================================================= */
    {
      id: "q6",
      cat: "fondations",
      catLabel: "Fondations",
      title: "L'erreur des pot odds avec AKo face à un 4-bet",
      hand: ["A♠", "K♦"],
      table: {
        heroPos: "HJ",
        heroHand: ["A♠", "K♦"],
        heroStack: "92,5 bb",
        heroBet: "3-bet 7,5 bb",
        pot: "31 bb",
        street: "PREFLOP · POT ODDS FALLACY",
        seats: {
          LJ: { status: "villain", tag: "EP · QQ+", bet: "4-bet 22 bb" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Tu 3-bet un open EP et il te 4-bet (range estimée `QQ+`). Tes pot odds demandent 29 % et `AKo` a 31 % d'equity brute contre `QQ+`. Pourquoi le call reste-t-il perdant ?",
      options: [
        "Parce que 31 % ne couvre pas le rake de 5 %",
        "Parce qu'il reste des stacks : quand tu touches, ses paires plus basses paient rarement, et quand tu rates (71 %), tu réalises très mal ton equity",
        "Parce que AKo ne touche une paire au flop que 15 % du temps",
        "Parce qu'un 4-bet d'EP ne contient jamais QQ"
      ],
      correct: 1,
      explain: "C'est la **pot odds fallacy** (`Ch. 1, section 14`, Splitsuit *Optimizing AK*) : les pot odds brutes ne suffisent que s'il n'y a plus d'action derrière. Avec des stacks derrière, la vraie question est ce qui se passe postflop. Contre un 4-bet, `AKo` est 5-bet ou fold.",
      ref: "Ch. 1 · Fondations, section 14 · Ch. 2, section 24"
    },
    {
      id: "q7",
      cat: "fondations",
      catLabel: "Fondations",
      title: "Ratio bluff/value vs Breakeven % sur un bet pot",
      table: null,
      prompt: "À la river, tu fais un bet **pot** (100 %) polarisé contre un reg équilibré. Quelle part de ta range de bet doit être des bluffs, et combien de fois un bluff pur doit-il passer ?",
      options: [
        "50 % de bluffs dans ta range ; doit passer 33 % du temps",
        "33 % de bluffs (1 sur 3) dans ta range ; doit passer 50 % du temps",
        "50 % de bluffs dans ta range ; doit passer 50 % du temps",
        "25 % de bluffs (1 sur 4) dans ta range ; doit passer 33 % du temps"
      ],
      correct: 1,
      explain: "Ce sont deux questions distinctes (`Ch. 1, sections 8 et 10` ; `Ch. 3, section 12`). La part de bluffs égale les pot odds offertes au défenseur (2:1 → **1/3 = 33 % de bluffs**, 2/3 de value). Le breakeven % du bluff pur = bet ÷ (pot + bet) = **50 %**. La value reste toujours majoritaire.",
      ref: "Ch. 1 · Fondations, sections 8 et 10 · Ch. 3, section 12"
    },
    {
      id: "q8",
      cat: "fondations",
      catLabel: "Fondations",
      title: "Choisir ses blockers en bluff vs en bluff-catch",
      table: null,
      prompt: "À la river contre un reg compétent, sur un board où la couleur à pique est rentrée, quel principe de blockers guide le choix d'un **bluff** ?",
      options: [
        "Bloquer sa range de fold (ses tirages ratés) pour qu'il ait moins de mains faibles",
        "Bloquer sa range de call (ex. tenir l'A♠ pour retirer des nut flushes), pas sa range de fold",
        "Les blockers décident de la ligne même contre une calling station des micros",
        "En bluff-catch, on veut bloquer ses bluffs plutôt que sa value"
      ],
      correct: 1,
      explain: "Règle de *GTO Gems* (`Ch. 1, section 7`) : en **bluff**, bloque sa range de **call** (et laisse-lui ses mains qui foldent) ; en **bluff-catch**, bloque sa **value** (pas ses bluffs). Contre les joueurs faibles, les blockers décident rarement de la ligne.",
      ref: "Ch. 1 · Fondations, section 7"
    },

    /* =======================================================
       C. PREFLOP — 8 questions (q9..q11 + q25..q29)
       ======================================================= */
    {
      id: "q9",
      cat: "preflop",
      catLabel: "Preflop",
      title: "3-bet contre un joueur qui call trop preflop",
      table: {
        heroPos: "BTN",
        heroRangeLabel: "Ta range de 3-bet ?",
        pot: "4 bb",
        street: "PREFLOP · EXPLOIT 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Station · <30 % fold", bet: "Open 2,5 bb" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      prompt: "Cash 6-max micros. Un récréatif ouvre très large au CO (ex. `75o`, `K8o`) et folde moins de 30 % aux 3-bets. Tu es au BTN. Comment ajustes-tu ta stratégie de 3-bet ?",
      options: [
        "3-bet polarisé avec plus de bluffs (`A5s`, `87s`, `76s`) et un sizing plus petit",
        "3-bet linéaire et plus gros avec les mains qui dominent sa range de call (paires moyennes+, `AJ+`, `KQ`) ; aucun bluff",
        "Ne jamais 3-bet et tout caller pour voir le flop IP",
        "Garder exactement la chart Upswing équilibrée pour rester inexploitable"
      ],
      correct: 1,
      explain: "C'est la meilleure contre-stratégie contre un joueur loose preflop (`Ch. 2, sections 14 et 15`) : 3-bet **linéaire et plus gros** en value, sans suited connectors ni petits `Axs` en bluff. Il joue un gros pot OOP dominé.",
      ref: "Ch. 2 · Preflop, sections 14 et 15"
    },
    {
      id: "q10",
      cat: "preflop",
      catLabel: "Preflop",
      title: "Choisir le bon 4-bet bluff contre un reg agressif",
      table: {
        heroPos: "CO",
        heroBet: "Open 2,5 bb",
        heroRangeLabel: "4-bet bluff ?",
        pot: "11,5 bb",
        street: "PREFLOP · 4-BET BLUFF",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "LAG · 3-bet >10 %", bet: "3-bet 7,5 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max, 100bb. Tu ouvres au CO et un reg actif au BTN (3-bet > 10 %) te 3-bet. Quelle main est ton **4-bet bluff** de référence dans la Bible ?",
      options: [
        "`KQs`, parce qu'elle bloque `KK` et `QQ`",
        "`A5s` ou `A4s` : l'As bloque `AA`/`AK` et garde ~30 % d'equity avec nut flush et wheel",
        "`77`, parce que c'est difficile à jouer OOP",
        "`JTs`, pour avoir de la jouabilité si payé"
      ],
      correct: 1,
      explain: "`Ch. 2, section 22` : `A5s`, `A4s` (et `A3s`) sont tes 4-bets bluff naturels contre les gros 3-bettors (ratio ~1 bluff pour 2 value ; jamais contre un nit ou un récréatif). `KQs` n'est pas un 4-bet bluff : elle réalise bien son equity en call.",
      ref: "Ch. 2 · Preflop, section 22"
    },
    {
      id: "q11",
      cat: "preflop",
      catLabel: "Preflop",
      title: "KK à 200bb en live 1/2 face à un 5-bet shove",
      hand: ["K♠", "K♥"],
      table: {
        heroPos: "BTN",
        heroHand: ["K♠", "K♥"],
        heroStack: "200 bb",
        heroBet: "4-bet 26 bb",
        pot: "226 bb",
        street: "LIVE 1/2 · 200 BB DEEP",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Serré / Passif", stack: "200 bb", bet: "5-bet All-in" }
        }
      },
      prompt: "Live 1/2 au Playground, 200bb effectif. Tu 4-bet `KK` et un joueur serré/passif te **5-bet shove pour 200bb**. Que dit ta Bible sur la différence entre 100bb online et 200bb live ?",
      options: [
        "On ne folde jamais KK preflop, peu importe la profondeur ni le joueur",
        "À 100bb online c'est un call presque toujours (cooler), mais à 200bb live contre un serré/passif qui 5-bet shove, le fold se défend",
        "Il faut 4-bet à 4x en live pour s'engager dès le 4-bet",
        "Il faut toujours caller pour essayer de frapper un brelan"
      ],
      correct: 1,
      explain: "`Ch. 2, section 26` : sépare le cooler du leak ! À 100bb online, `KK` vs `AA` est un cooler normal. En live 1/2 deep (150–250bb), les 5-bets/6-bets d'un passif sont surtout `AA` : le fold se défend (et garde tes 4-bets plus petits en live pour ne pas t'engager).",
      ref: "Ch. 2 · Preflop, section 26"
    },

    /* =======================================================
       D. POSTFLOP — 8 questions (q12..q13 + q30..q35)
       ======================================================= */
    {
      id: "q12",
      cat: "postflop",
      catLabel: "Postflop",
      title: "Nut flush draw seul, hors position au flop",
      hand: ["A♠", "4♠"],
      flop: ["K♠", "9♠", "5♦"],
      table: {
        heroPos: "BB",
        heroHand: ["A♠", "4♠"],
        heroBet: "Check",
        pot: "SRP · Flop",
        street: "FLOP · OOP",
        board: { flop: ["K♠", "9♠", "5♦"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "PFR", bet: "C-bet 50 %" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max SRP, 100bb. Tu défends en BB et tu flopes le **nut flush draw seul** (sans paire ni straight draw). Le preflop raiser c-bet. Quelle est la règle par défaut ?",
      options: [
        "Check-raise presque toujours pour bâtir un gros pot dès le flop",
        "Check-call par défaut ; réserve le check-raise aux gros draws combinés (straight draw / overcards) ou aux flush draws très faibles",
        "Donk bet 75 % au flop pour prendre l'initiative",
        "Fold face à un bet demi-pot parce que tu es hors position"
      ],
      correct: 1,
      explain: "`Ch. 3, sections 17 et 21` (*20 Flush Draw Rules*, règle 6) et `Ch. 4, section 19` : **OOP avec le nut flush draw seul = check-call** par défaut. Le check-raise s'ouvre quand il cumule straight draw / overcards / backdoor straight (ex. `A♦ 9♦` sur `8♣ 6♦ 3♦`), ou avec les flush draws très faibles qui jouent mal à la turn après un call (règle 7).",
      ref: "Ch. 3 · Postflop, sections 17 et 21 · Ch. 4, section 19"
    },
    {
      id: "q13",
      cat: "postflop",
      catLabel: "Postflop",
      title: "Middle set sur board sec aux micros : fastplay ou slowplay ?",
      hand: ["8♠", "8♦"],
      flop: ["K♣", "8♥", "3♠"],
      table: {
        heroPos: "CO",
        heroHand: ["8♠", "8♦"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · IP",
        board: { flop: ["K♣", "8♥", "3♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Passif micros", bet: "Check" }
        }
      },
      prompt: "Cash 6-max micros, 100bb. Tu ouvres au CO, la BB (joueur passif des micros) call. La BB checke sur `K♣ 8♥ 3♠`. Que fais-tu avec ton brelan ?",
      options: [
        "Check-back pour piéger (slowplay), le board est sec",
        "Bet (~60 % aux micros, 80 %+ contre une calling station) : aux micros, slowplay seulement quads ou mieux",
        "Min-bet 15 % du pot pour l'inciter à bluffer",
        "Check-back flop et turn pour induire un bluff à la river"
      ],
      correct: 1,
      explain: "Exemple exact de ta Bible (`Ch. 4, section 13`) : aux micros, les joueurs sont passifs — si tu checkes pour être « tricky », ils checkent derrière et tu perds la value d'une main rare (*make fastplay the new slowplay*). Slowplay seulement quads ou mieux quand tu as l'initiative.",
      ref: "Ch. 4 · Flop, section 13"
    },

    /* =======================================================
       E. FLOP — 8 questions (q14..q16 + q36..q40)
       ======================================================= */
    {
      id: "q14",
      cat: "flop",
      catLabel: "Flop",
      title: "Board monotone avec TPTK : gros bet ou petit bet ?",
      hand: ["A♣", "K♦"],
      flop: ["K♠", "J♠", "T♠"],
      table: {
        heroPos: "CO",
        heroHand: ["A♣", "K♦"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · MONOTONE",
        board: { flop: ["K♠", "J♠", "T♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Check" }
        }
      },
      prompt: "Cash 6-max SRP. Tu ouvres au CO, la BB call. Le flop tombe `K♠ J♠ T♠` (monotone) et la BB checke. Quelle taille de c-bet correspond à ta Bible ?",
      options: [
        "Bet gros (75–100 %) pour faire payer cher les tirages couleur",
        "Plus petit ou check : sans l'avantage de nuts sur board monotone, « toujours bet gros sur les boards à draws » est qualifié de pire conseil",
        "Overbet 125 % pour protéger top pair",
        "Shove au flop tant que tu es devant"
      ],
      correct: 1,
      explain: "`Ch. 4, section 6` (*Optimizing AK*) et `Ch. 3, section 15` : sur un board monotone, top pair sans pique descend en catégorie 2 et ta range n'a pas l'avantage de nuts. Un gros bet ne fait continuer que les mains qui te battent ou te dominent : **plus petit ou check**.",
      ref: "Ch. 4 · Flop, section 6 · Ch. 3, section 15"
    },
    {
      id: "q15",
      cat: "flop",
      catLabel: "Flop",
      title: "Face au donk bet IP : quelle main forte raiser d'abord ?",
      hand: ["J♠", "T♠"],
      flop: ["J♥", "T♦", "5♣"],
      table: {
        heroPos: "CO",
        heroHand: ["J♠", "T♠"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · DONK BET",
        board: { flop: ["J♥", "T♦", "5♣"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Donk bet" }
        }
      },
      prompt: "Cash 6-max SRP. Tu ouvres au CO, la BB donk bet sur `J♥ T♦ 5♣`. Entre `J♠ T♠` (top two pair) et `TT` (middle set), laquelle passe en priorité dans ta range de raise au flop ?",
      options: [
        "`TT`, parce qu'on raise toujours la main la plus forte en premier",
        "`J♠ T♠`, parce qu'on raise d'abord la main forte la plus vulnérable (`KQ`, `Q9`, `98` ont beaucoup d'outs)",
        "Aucune des deux : on call toujours un donk bet IP",
        "Seulement si le donk bet fait 75 % du pot ou plus"
      ],
      correct: 1,
      explain: "Exemple exact de ta Bible (`Ch. 4, section 16`, *Optimizing AK*) : **raise la main la plus vulnérable, pas la plus forte**. `JTs` craint plus les turns qui complètent les straights et veut bâtir le pot tout de suite, alors que `TT` bloque les T et craint moins les cartes gratuites.",
      ref: "Ch. 4 · Flop, section 16"
    },
    {
      id: "q16",
      cat: "flop",
      catLabel: "Flop",
      title: "BB caller OOP sur board bas : donk bet ou check-raise ?",
      hand: ["8♣", "6♣"],
      flop: ["8♦", "6♥", "3♠"],
      table: {
        heroPos: "BB",
        heroHand: ["8♣", "6♣"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · À TOI EN BB",
        board: { flop: ["8♦", "6♥", "3♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BTN: { status: "villain", tag: "PFR · Open 2,5 bb" }
        }
      },
      prompt: "Cash 6-max SRP heads-up. Le BTN ouvre à 2,5bb, tu défends la BB. Tu flopes top two pair sur `8♦ 6♥ 3♠`. Quelle est ta ligne de base en BB ?",
      options: [
        "Donk bet 75 % tout de suite pour ne pas lui laisser checker derrière",
        "Check 100 % du flop comme base, puis check-raise (~3x) son c-bet (sur board bas, la BB check-raise > 15 %)",
        "Donk bet 33 % pour le piéger",
        "Check-call seulement pour cacher ta main jusqu'à la river"
      ],
      correct: 1,
      explain: "`Ch. 4, sections 5, 23, 24 et 26` : en SRP heads-up, la BB **checke 100 % du flop** par défaut (donker tes mains fortes affaiblit ta range de check). Sur un board bas (`8 6 3`), tu as l'avantage de nuts et tu check-raises **plus de 15 %** de ta range (~3x en SRP).",
      ref: "Ch. 4 · Flop, sections 5, 23, 24 et 26"
    },

    /* =======================================================
       NOUVELLES QUESTIONS LEAKS : q17..q19
       ======================================================= */
    {
      id: "q17",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #1",
      title: "Petite paire OOP face au 3-bet d'un joueur serré",
      hand: ["7♠", "7♥"],
      table: {
        heroPos: "CO",
        heroHand: ["7♠", "7♥"],
        heroStack: "97,5 bb",
        heroBet: "Open 2,5 bb",
        pot: "12 bb",
        street: "PREFLOP · VS 3-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Nit · 3-bet 4 %", bet: "3-bet 8 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max micros, 100bb. Tu ouvres `7♠ 7♥` au CO (2,5bb), le BTN (3-bet à 4 %) te 3-bet à 8bb. Tu songes à payer pour set-miner. Que dit ta Bible ?",
      options: [
        "Call : les paires ont toujours les implied odds pour set-miner à 100bb",
        "4-bet bluff à 21bb pour reprendre l'initiative",
        "Fold : hors position contre un 3-bettor ≤ 5 %, on folde `77` et moins (Leak #1)",
        "Call seulement si la SB et la BB ont foldé"
      ],
      correct: 2,
      explain: "`Ch. 2, sections 19 et 20` (BlackRain *Defend 3bets* + charts Upswing) : **hors position contre un 5 % ou moins, folde `77` et moins**. Tu ne frappes un set que 12 % du temps et tu réalises très mal ton equity OOP en 3-bet pot (**Leak #1**).",
      ref: "Ch. 2 · Preflop, sections 19 et 20 · Leak #1"
    },
    {
      id: "q18",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leaks #3 & #5",
      title: "All-in river d'un joueur passif en live 1/2",
      hand: ["K♠", "Q♠"],
      flop: ["K♦", "9♥", "4♣"],
      turn: "6♥",
      river: "8♥",
      table: {
        heroPos: "BTN",
        heroHand: ["K♠", "Q♠"],
        heroStack: "60 bb",
        pot: "40 bb",
        street: "RIVER · LIVE 1/2",
        board: { flop: ["K♦", "9♥", "4♣"], turn: "6♥", river: "8♥" },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Très passif", stack: "0 bb", bet: "All-in 60 bb" }
        }
      },
      prompt: "Live 1/2. Tu as c-bet flop et 2e barrel turn avec top pair bon kicker (`K♠ Q♠`). Sur la river `8♥` (qui complète flush à cœur et quinte `T7`/`75`), la BB très passive **donk-shove 150 % du pot**. Que fais-tu ?",
      options: [
        "Call « pour voir » : j'ai déjà mis 20bb dans le pot avec top pair",
        "Call pour respecter le MDF théorique de 40 %",
        "Call parce que je bloque `KQ` et `KK`",
        "Fold discipliné : un joueur très passif en live qui shove sur une river complétant flush et quinte ne bluffe presque jamais"
      ],
      correct: 3,
      explain: "En live low stakes (`Ch. 3, section 10` ; `Ch. 1, section 8`), certains joueurs passifs ne misent gros qu'avec les nuts : l'overfold est l'exploit rentable. Résiste au biais de **caller « pour voir » face à un all-in** (**Leak #5**) et aux calls contre grosse agression river sans main très forte (**Leak #3**).",
      ref: "Ch. 1, sec. 8 · Ch. 3, sec. 10 · Leaks #3 & #5"
    },
    {
      id: "q19",
      cat: "leaks",
      catLabel: "Mes 5 leaks · Leak #2",
      title: "Cold-caller un open EP avec une main offsuit moyenne",
      hand: ["K♦", "J♣"],
      table: {
        heroPos: "HJ",
        heroHand: ["K♦", "J♣"],
        heroStack: "100 bb",
        pot: "4 bb",
        street: "PREFLOP · VS OPEN",
        seats: {
          LJ: { status: "villain", tag: "Reg", bet: "Open 2,5 bb" },
          CO: { status: "wait" },
          BTN: { status: "wait" },
          SB: { status: "wait", bet: "0,5 bb", betKind: "blind" },
          BB: { status: "wait", bet: "1 bb", betKind: "blind" }
        }
      },
      prompt: "Cash 6-max, 100bb. Le LJ ouvre à 2,5bb. Tu es au HJ avec `K♦ J♣`. Pourquoi le cold-call est-il une erreur typique de ton Leak #2 ?",
      options: [
        "Parce qu'hors BTN/BB c'est 3-bet ou fold : un cold-call cappe ta range, t'expose à la domination (`AK`, `KQ`, `AJ`) et invite les joueurs derrière à entrer ou squeezer",
        "Parce que `KJo` est assez fort pour 3-bet en value contre le LJ",
        "Parce qu'il faut seulement cold-caller `KJo` quand les blinds sont agressives",
        "Parce que `KJo` se joue uniquement en overlimp"
      ],
      correct: 0,
      explain: "`Ch. 2, sections 11 et 13` : si tu calles un raise plus d'une fois par orbite, tu calles probablement trop (**Leak #2**). Au HJ contre le LJ, `KJo` est un **fold pur** : ni assez fort pour 3-bet, ni rentable en cold-call avec quatre joueurs derrière.",
      ref: "Ch. 2 · Preflop, sections 11 et 13 · Leak #2"
    },

    /* =======================================================
       NOUVELLES QUESTIONS FONDATIONS : q20..q24
       ======================================================= */
    {
      id: "q20",
      cat: "fondations",
      catLabel: "Fondations · EV",
      title: "Calculer l'EV d'un call sans compter ta mise deux fois",
      table: null,
      prompt: "À la river, le pot fait **100 $**, le vilain mise **50 $** et tu estimes ton equity à **30 %**. Quelle formule calcule correctement l'EV de ton call ?",
      options: [
        "0,30 × 200 $ − 0,70 × 50 $ = +25 $",
        "0,30 × 100 $ − 0,70 × 50 $ = −5 $",
        "0,30 × 150 $ − 0,70 × 50 $ = +10 $",
        "0,30 × 150 $ − 0,70 × 100 $ = −25 $"
      ],
      correct: 2,
      explain: "`Ch. 1, section 2` : `EV = (%W × $W) − (%L × $L)`. **`$W` = ce qui est déjà au milieu** (pot 100 $ + bet 50 $ = **150 $**) ; `$L` = ton call (**50 $**). Compter ton propre call dans `$W` (200 $) le compte deux fois ! Résultat : `45 − 35 = +10 $` (cohérent avec pot odds 25 % < 30 %).",
      ref: "Ch. 1 · Fondations, section 2"
    },
    {
      id: "q21",
      cat: "fondations",
      catLabel: "Fondations · Outs (4/2)",
      title: "Règle du 4/2 corrigée au-delà de 8 outs",
      hand: ["8♥", "7♥"],
      flop: ["9♥", "6♣", "2♥"],
      table: {
        heroPos: "BB",
        heroHand: ["8♥", "7♥"],
        heroBet: "All-in",
        pot: "Tapis au flop",
        street: "FLOP · 15 OUTS (2 CARTES)",
        board: { flop: ["9♥", "6♣", "2♥"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BTN: { status: "villain", tag: "Overpair", bet: "All-in" }
        }
      },
      prompt: "Tu es à tapis au flop avec un monster draw de **15 outs propres** (flush draw + open-ended, 2 cartes à voir). Pourquoi `15 × 4 = 60 %` surestime-t-il, et quelle correction applique ta Bible ?",
      options: [
        "Au-delà de 8 outs, on fait `×4 − (outs − 8)` → `60 − 7 = 53 %` (valeur exacte : 54 %)",
        "Au-delà de 8 outs, on fait `outs × 3` → `45 %`",
        "On utilise toujours `outs × 2` au flop, même à tapis → `30 %`",
        "La règle du ×4 est exacte jusqu'à 15 outs"
      ],
      correct: 0,
      explain: "`Ch. 1, section 3` : au-delà de 8 outs, le ×4 surestime ton equity parce que deux outs peuvent tomber ensemble. Utilise **`×4 − (outs − 8)`** (15 outs → `53 %`, exact `54 %` ; 12 outs → `44 %`, exact `45 %`), et retire toujours les **dirty outs** avant de multiplier.",
      ref: "Ch. 1 · Fondations, section 3"
    },
    {
      id: "q22",
      cat: "fondations",
      catLabel: "Fondations · SPR",
      title: "SPR sous 3 en 3-bet pot : engagé ou non ?",
      hand: ["A♠", "K♦"],
      flop: ["K♣", "8♦", "3♠"],
      table: {
        heroPos: "CO",
        heroHand: ["A♠", "K♦"],
        heroStack: "75 bb",
        pot: "30 bb",
        spr: "2,5",
        street: "FLOP · 3-BET POT",
        board: { flop: ["K♣", "8♦", "3♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Reg", stack: "75 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Au flop, le pot fait 30bb et le stack effectif est de 75bb (**SPR = 2,5**). Que dit ta Bible sur l'engagement à SPR < 3 ?",
      options: [
        "À SPR < 3, il faut systématiquement faire all-in dès le flop avec top pair",
        "On n'est engagé avec top pair qu'en dessous d'un SPR de 1",
        "Le SPR se recalcule à la turn et à la river pour savoir si on est engagé",
        "À SPR < 3, top pair+ et gros tirages sont à peu près engagés (sauf contre un nit), mais rien n'oblige à shove dès le flop"
      ],
      correct: 3,
      explain: "`Ch. 1, section 9` et `Ch. 4, section 4` : sous **SPR 3**, top pair+ est engagée (à SPR 2,5, face à un shove il faut `2,5 ÷ 6 = 41,7 %`) — sauf contre un nit qui ne shove que mieux. Mais à petit SPR, bet flop et shove turn (ou même checker pour piéger) marche tout aussi bien.",
      ref: "Ch. 1 · Fondations, section 9 · Ch. 4, section 4"
    },
    {
      id: "q23",
      cat: "fondations",
      catLabel: "Fondations · MDF & Pot odds",
      title: "MDF théorique vs Overfold face à un gros bet passif",
      hand: ["A♦", "J♣"],
      flop: ["J♠", "8♣", "4♦"],
      turn: "6♠",
      river: "2♣",
      table: {
        heroPos: "BB",
        heroHand: ["A♦", "J♣"],
        heroBet: "Check",
        pot: "20 bb",
        street: "RIVER · GROS BET PASSIF",
        board: { flop: ["J♠", "8♣", "4♦"], turn: "6♠", river: "2♣" },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Passif micros", bet: "Bet 20 bb (Pot)" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Un joueur passif des micros mise **pot (100 %)** à la river. Tes pot odds demandent 33 % et le MDF théorique est de **50 %**. Pourquoi peux-tu quand même overfold ?",
      options: [
        "Parce que le MDF ne s'applique jamais à la river",
        "Parce que le MDF est `bet ÷ (pot + bet)` et vaut 33 % ici",
        "Parce que le MDF sert à empêcher les bluffs d'être auto-profit ; contre un passif qui sous-bluffe ses gros bets, défendre 50 % fait perdre de l'argent",
        "Parce qu'en BB on ne défend jamais plus de 25 % à la river"
      ],
      correct: 2,
      explain: "`Ch. 1, section 8`, `Ch. 3, section 10` et `Ch. 4, section 1` : le **MDF (`pot ÷ (pot + bet)`)** protège contre un adversaire qui bluffe à fréquence équilibrée. Si le vilain bluffe beaucoup moins que 1 fois sur 3 sur un bet pot, l'exploit optimal est l'**overfold**.",
      ref: "Ch. 1, sec. 8 · Ch. 3, sec. 10 · Ch. 4, sec. 1"
    },
    {
      id: "q24",
      cat: "fondations",
      catLabel: "Fondations · Combos & Probas",
      title: "Compter les combos de AK avec tes blockers",
      hand: ["K♣", "Q♣"],
      flop: ["A♠", "8♦", "2♣"],
      table: {
        heroPos: "BB",
        heroHand: ["K♣", "Q♣"],
        pot: "SRP · Flop",
        street: "FLOP · COMBOS",
        board: { flop: ["A♠", "8♦", "2♣"] },
        seats: {
          LJ: { status: "villain", tag: "PFR", bet: "C-bet 33 %" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Flop `A♠ 8♦ 2♣`, tu tiens `K♣ Q♣`. Combien de combos de `AK` (suited + offsuit) reste-t-il au vilain, et à quelle fréquence une main non pairée touche-t-elle au moins une paire au flop ?",
      options: [
        "9 combos de `AK` (`3 As × 3 Rois`) ; une main non pairée touche au moins une paire **32,4 %** du temps",
        "12 combos de `AK` ; une main non pairée touche au moins une paire 29 % du temps",
        "6 combos de `AK` ; une main non pairée touche au moins une paire 48,7 % du temps",
        "16 combos de `AK` ; une main non pairée touche au moins une paire 32,4 % du temps"
      ],
      correct: 0,
      explain: "`Ch. 1, sections 7 et 13` : retire les cartes du board ET tes propres blockers → 3 As non vus × 3 Rois non vus = **9 combos de `AK`**. Au flop, une main non pairée fait **au moins une paire 32,4 %** du temps (deux paires et trips compris ; avec `AK`, top pair ou mieux = 33 %, et exactement une de tes cartes touche = 29 %).",
      ref: "Ch. 1 · Fondations, sections 7 et 13"
    },

    /* =======================================================
       NOUVELLES QUESTIONS PREFLOP : q25..q29
       ======================================================= */
    {
      id: "q25",
      cat: "preflop",
      catLabel: "Preflop · Iso-raise",
      title: "Taille d'iso-raise depuis les blinds contre deux limpers",
      hand: ["A♠", "Q♠"],
      table: {
        heroPos: "BB",
        heroHand: ["A♠", "Q♠"],
        heroStack: "99 bb",
        heroBet: "BB 1 bb",
        heroBetKind: "blind",
        pot: "3,5 bb",
        street: "PREFLOP · ISO-RAISE",
        seats: {
          LJ: { status: "villain", tag: "Récréatif", bet: "Limp 1 bb" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Récréatif", bet: "Limp 1 bb" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max online, 100bb. Deux récréatifs limpent (LJ et CO), BTN et SB foldent. Tu es à la **BB** avec `A♠ Q♠`. Quelle taille d'iso-raise recommande ta Bible ?",
      options: [
        "3bb : on garde toujours le même sizing d'open",
        "4bb : 2bb + 1bb par limper",
        "6bb : 3bb + 1bb par limper + 1bb supplémentaire des blinds pour compenser la position OOP",
        "Check pour voir un flop gratuit en multiway"
      ],
      correct: 2,
      explain: "`Ch. 2, sections 5 et 6` (BlackRain, *Starting Hand Cheat Sheets*) : online, la base d'iso-raise est **3bb + 1bb par limper**, plus **1bb des blinds** pour compenser le jeu OOP → avec 2 limpers, **6bb** ! Et ne rate jamais un iso-raise de value avec `AQs`.",
      ref: "Ch. 2 · Preflop, sections 5 et 6"
    },
    {
      id: "q26",
      cat: "preflop",
      catLabel: "Preflop · Micros & Live",
      title: "La règle des micros et du live pour tout le Preflop",
      table: null,
      prompt: "Quelle est la « règle des micros et du live » posée en tête du chapitre Preflop pour adapter les charts Upswing ?",
      options: [
        "Élargir tes 4-bets bluff et tes cold calls parce que le pool joue mal postflop",
        "Ne jamais utiliser de charts et jouer au feeling selon la table",
        "Toujours ouvrir 4bb online pour empêcher les calls multiway",
        "Respecter davantage les 3-bets, 4-bets, squeezes et cold 4-bets (surtout value) : resserre tes calls et tes 5-bets, retire le bas des ranges et garde tes bluffs pour les regs actifs"
      ],
      correct: 3,
      explain: "`Ch. 2, section 3` (BlackRain *12 tips* ; OneNote) : les charts Upswing supposent des regs online équilibrés. Aux micros et en live, l'agression preflop (3-bet, 4-bet, squeeze, cold 4-bet) est **surtout de la value** : joue plus linéaire contre les faibles et resserre face aux gros ré-raises.",
      ref: "Ch. 2 · Preflop, section 3"
    },
    {
      id: "q27",
      cat: "preflop",
      catLabel: "Preflop · Squeeze",
      title: "Caller au BTN face au squeeze : l'effet de l'action de l'opener",
      hand: ["K♦", "J♦"],
      table: {
        heroPos: "BTN",
        heroHand: ["K♦", "J♦"],
        heroStack: "97,5 bb",
        heroBet: "Call 2,5 bb",
        pot: "27 bb",
        street: "PREFLOP · FACE AU SQUEEZE",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Opener", bet: "Call 12 bb" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Squeezer", bet: "Squeeze 12 bb" }
        }
      },
      prompt: "Cash 6-max, 100bb. Le CO ouvre à 2,5bb, tu call `K♦ J♦` au BTN, la BB squeeze à 12bb… et le **CO call le squeeze**. Comment ce call du CO change-t-il ta décision ?",
      options: [
        "Tu fermes l'action IP avec un bien meilleur prix (~26 % requis au lieu de ~35 %) : tu peux overcaller plus large tes suited et paires moyennes (`AJs`, `KQs`, `KJs`, `QJs`, `JTs`)",
        "Tu dois presque toujours folder parce qu'il y a maintenant deux adversaires",
        "Tu dois toujours 4-bet shove `KJs` pour isoler la BB",
        "L'action du CO ne change rien aux pot odds"
      ],
      correct: 0,
      explain: "`Ch. 2, section 21` : si l'opener **call** le squeeze, tu fermes l'action en position et tes pot odds passent d'environ 35 % à **~26 %** (`9,5 ÷ 36,5`), ce qui rend l'overcall très rentable avec des mains suited/connectées (`KJs`, `QJs`, `JTs`) et paires moyennes (méfie-toi par contre des offsuits dominés). S'il **fold**, défends seulement le haut.",
      ref: "Ch. 2 · Preflop, section 21"
    },
    {
      id: "q28",
      cat: "preflop",
      catLabel: "Preflop · 4-Bet & 23 %",
      title: "Le repère des 23 % du stack face à un 4-bet",
      hand: ["A♠", "Q♠"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♠", "Q♠"],
        heroStack: "92,5 bb",
        heroBet: "3-bet 7,5 bb",
        pot: "35 bb",
        street: "PREFLOP · TAILLE DU 4-BET",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "Reg", bet: "4-bet 26 bb" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Cash 6-max, 100bb. Après ton 3-bet, l'adversaire te 4-bet. Quel principe traduit le **repère des 23 %** de Splitsuit (*Optimizing AK*) ?",
      options: [
        "Sous ~23 % du stack effectif, le flat reste très viable ; au-dessus, c'est **5-bet jam ou fold**",
        "Il faut toujours 4-bet exactement 23 % de son stack, peu importe la position",
        "Si le 4-bet dépasse 23 % du stack, il faut toujours caller avec toute sa range de 3-bet",
        "À 100bb, un 5-bet non all-in de 45bb est recommandé"
      ],
      correct: 0,
      explain: "`Ch. 2, sections 22 et 24` (*Optimizing AK*, ch. 5) : un 4-bet de moins de ~23 % du stack effectif laisse assez de profondeur pour rendre le flat viable avec de bonnes mains ; au-dessus de 23 % (gros 4-bet de 25–30bb à 100bb), la stratégie devient **5-bet all-in ou fold** (à 100bb, un 5-bet = all-in).",
      ref: "Ch. 2 · Preflop, sections 22 et 24"
    },
    {
      id: "q29",
      cat: "preflop",
      catLabel: "Preflop · Blind vs Blind",
      title: "Ajuster son open en SB contre une BB qui call trop",
      table: {
        heroPos: "SB",
        heroStack: "99,5 bb",
        heroBet: "SB 0,5 bb",
        heroBetKind: "blind",
        heroRangeLabel: "Range & taille ?",
        pot: "1,5 bb",
        street: "PREFLOP · SB VS BB",
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "fold" },
          BB: { status: "villain", tag: "Calling station", bet: "BB 1 bb", betKind: "blind" }
        }
      },
      prompt: "Sur une table régulière 6-max, ça folde jusqu'à toi à la **SB**. Tu sais que la **BB call beaucoup trop** preflop. Comment ajustes-tu ta range et ta taille d'open ?",
      options: [
        "Ouvre plus large et plus petit (2bb) pour voir plus de flops pas cher",
        "Open-limp 100 % de ta range pour garder le pot petit",
        "Ouvre avec la même range large mais min-raise seulement tes premiums",
        "Range **plus tight et plus linéaire**, et open **plus gros** (3bb+) pour faire payer cher tes mains qui dominent sa range"
      ],
      correct: 3,
      explain: "`Ch. 2, section 9` : contre une BB qui call trop, tu n'as pas de fold equity et tu joueras toute la main OOP. Jette tes mains faibles, joue une range **plus tight et linéaire** (mains qui dominent son call) et **ouvre plus gros** pour extraire un maximum de value.",
      ref: "Ch. 2 · Preflop, section 9"
    },

    /* =======================================================
       NOUVELLES QUESTIONS POSTFLOP : q30..q35
       ======================================================= */
    {
      id: "q30",
      cat: "postflop",
      catLabel: "Postflop · Catégories",
      title: "Reclassement quand la turn double le board",
      hand: ["7♠", "6♠"],
      flop: ["7♣", "5♣", "4♦"],
      turn: "5♠",
      table: {
        heroPos: "BB",
        heroHand: ["7♠", "6♠"],
        heroBet: "Check",
        pot: "SRP · Turn",
        street: "TURN · RECLASSEMENT",
        board: { flop: ["7♣", "5♣", "4♦"], turn: "5♠" },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "villain", tag: "PFR", bet: "Bet 2/3 pot" },
          BTN: { status: "fold" },
          SB: { status: "fold" }
        }
      },
      prompt: "Exemple exact de ta Bible (`Ch. 3, sections 16 et 18`). Tu es BB caller avec `7♠ 6♠` sur `7♣ 5♣ 4♦` (top pair + open-ended) et tu check-call le flop. La turn est le **`5♠`** et le vilain bet 2/3 pot. Dans quelle catégorie passes-tu ?",
      options: [
        "Catégorie 2 : check-call (le double du board affaiblit ta top pair et ton tirage quinte)",
        "Catégorie 1 : check-raise pour value et protection",
        "Catégorie 3 : check-raise all-in en semi-bluff",
        "Catégorie 4 : fold immédiat dès que le board se double"
      ],
      correct: 0,
      explain: "`Ch. 3, sections 14, 16 et 18` (Exemple 4) : **reclasse toujours à chaque street** ! Au flop, `76` sur `7 5 4` était à la limite de la Catégorie 1 (ou check-call OOP). Sur la turn `5♠`, les `5x` font trips et ta quinte peut tomber contre un full : `7♠ 6♠` devient une **Catégorie 2 (check-call)**.",
      ref: "Ch. 3 · Postflop, sections 14, 16 et 18"
    },
    {
      id: "q31",
      cat: "postflop",
      catLabel: "Postflop · Protection",
      title: "Choisir la bonne taille pour un bet de protection",
      hand: ["9♦", "9♣"],
      flop: ["7♠", "6♠", "2♥"],
      table: {
        heroPos: "BTN",
        heroHand: ["9♦", "9♣"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · PROTECTION",
        board: { flop: ["7♠", "6♠", "2♥"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Check" }
        }
      },
      prompt: "Tu es IP au BTN avec `9♦ 9♣` (overpair basse vulnérable) sur `7♠ 6♠ 2♥` et la BB checke. Quelle taille correspond au principe du **bet de protection** dans ta Bible ?",
      options: [
        "Petite taille (~1/3 à 1/2 pot) : nie l'equity des overcards et draws faibles, se fait payer par pire, et perd moins contre mieux",
        "Overbet 150 % pour empêcher toute couleur ou overcard de toucher",
        "Check-back systématique pour contrôler le pot",
        "Bet pot (100 %) pour faire folder toutes les paires de 7"
      ],
      correct: 0,
      explain: "`Ch. 3, sections 6 et 7` : un bet de protection cherche un **petit sizing (~1/3 à 1/2 pot)** — *GTO Gems* rappelle que les ranges condensées aiment les petites tailles. Trop gros fait folder les mains faibles qui t'auraient payé et ne garde que ce qui te bat.",
      ref: "Ch. 3 · Postflop, sections 6 et 7"
    },
    {
      id: "q32",
      cat: "postflop",
      catLabel: "Postflop · Pot geometry",
      title: "Taille du raise à la turn pour préparer le shove river",
      hand: ["A♥", "5♦"],
      flop: ["7♣", "5♣", "4♦"],
      turn: "5♠",
      table: {
        heroPos: "BB",
        heroHand: ["A♥", "5♦"],
        heroStack: "94 bb",
        heroBet: "Check",
        pot: "12,7 bb",
        street: "TURN · POT GEOMETRY",
        board: { flop: ["7♣", "5♣", "4♦"], turn: "5♠" },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BTN: { status: "villain", tag: "PFR", stack: "85,5 bb", bet: "Bet 8,5 bb" }
        }
      },
      prompt: "SRP à 100bb. Le pot est de 12,7bb à la turn et le BTN mise **8,5bb**. Tu veux check-raiser tes trips pour laisser un shove d'environ **1 pot** à la river. Quelle taille de raise choisis-tu ?",
      options: [
        "Min-raise à 17bb (2x), ce qui laisse exactement 1 pot à la river",
        "Shove direct 94bb à la turn pour ne pas compliquer",
        "Environ **3x (25bb)**, ce qui crée un pot d'environ 63bb à la river avec ~69bb derrière (~110 % du pot)",
        "Raise à 40bb (~5x) pour engager le vilain tout de suite"
      ],
      correct: 2,
      explain: "`Ch. 3, sections 9 et 20` : en SRP à 100bb, le raise turn standard est d'environ **3x (`25bb`)**, laissant un shove propre d'environ **110 % du pot** à la river (`68,9 ÷ 62,7`). À 2x (`17bb`), il resterait un énorme overbet de `165 %` du pot à la river !",
      ref: "Ch. 3 · Postflop, sections 9 et 20"
    },
    {
      id: "q33",
      cat: "postflop",
      catLabel: "Postflop · Flush draws",
      title: "Quels flush draws raiser au flop selon 20 Flush Draw Rules ?",
      hand: ["6♠", "4♠"],
      flop: ["K♠", "9♠", "2♦"],
      table: {
        heroPos: "BB",
        heroHand: ["6♠", "4♠"],
        heroBet: "Check",
        pot: "SRP · 5,5 bb",
        street: "FLOP · FLUSH DRAW",
        board: { flop: ["K♠", "9♠", "2♦"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BTN: { status: "villain", tag: "PFR", bet: "C-bet 33 %" }
        }
      },
      prompt: "Selon Upswing (*20 Flush Draw Rules*, `Ch. 3, section 21`), quels flush draws privilégies-tu pour un **raise ou check-raise** au flop ?",
      options: [
        "Les flush draws **gros** (avec straight draw ou overcards) ou **très faibles** (qui jouent mal à la turn après un call)",
        "Uniquement le nut flush draw seul (`A♠ x♠`) pour maximiser le pot",
        "Paire moyenne + flush draw, pour protéger sa paire",
        "Tous les flush draws sans exception, 100 % du temps"
      ],
      correct: 0,
      explain: "`Ch. 3, sections 17 et 21` (règles 3, 4, 6 et 7) : le nut flush draw seul (OOP) et paire moyenne + flush draw préfèrent le **check-call**. En revanche, on raise les **gros draws combinés** (straight draw / overcards) et les **flush draws très faibles** (comme `6♠ 4♠`), qui se retrouvent dans des spots pénibles à la turn après un simple call.",
      ref: "Ch. 3 · Postflop, sections 17 et 21"
    },
    {
      id: "q34",
      cat: "postflop",
      catLabel: "Postflop · Multiway",
      title: "Co-equity et ajustements en pot multiway (24 Rules)",
      hand: ["K♠", "J♦"],
      flop: ["K♣", "8♥", "5♦"],
      table: {
        heroPos: "CO",
        heroHand: ["K♠", "J♦"],
        pot: "Multiway (3-way) · 8 bb",
        street: "FLOP · 3-WAY",
        board: { flop: ["K♣", "8♥", "5♦"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          BTN: { status: "villain", tag: "Caller" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Check" }
        }
      },
      prompt: "En pot multiway (3 joueurs ou plus), quels principes de *24 Rules for Multiway Pots* (`Ch. 3, section 22`) guident ton jeu au flop ?",
      options: [
        "Miser plus gros (75–100 %) pour chasser les deux joueurs et garder la même fréquence de c-bet",
        "Transformer tes check-calls heads-up en bluffs pour compenser le manque de fold equity",
        "Toujours défendre le même MDF de 60 % individuellement face à 2/3 pot",
        "Tout descend d'un cran (une value bet HU checke parfois, un check-call peut folder, un bluff abandonne), c-bet moins souvent (≤ 50 %) et plus petit, et défense plus tight grâce à la co-equity"
      ],
      correct: 3,
      explain: "`Ch. 3, section 22` et `Ch. 4, section 10` : en multiway, **tout descend d'un cran** (un check-call heads-up peut **folder**, un bluff abandonne). Tu c-bet moins souvent (**≤ 50 %** contre 2 joueurs) et **plus petit** ; face à un bet, la **co-equity** partagée entre les callers te permet de défendre plus serré qu'en heads-up.",
      ref: "Ch. 3 · Postflop, section 22 · Ch. 4, section 10"
    },
    {
      id: "q35",
      cat: "postflop",
      catLabel: "Postflop · Calling stations",
      title: "Adapter bluffs et sizings contre une calling station",
      hand: ["A♥", "Q♥"],
      flop: ["Q♦", "8♣", "3♠"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♥", "Q♥"],
        pot: "SRP · 6 bb",
        street: "FLOP · VS CALLING STATION",
        board: { flop: ["Q♦", "8♣", "3♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Calling Station", bet: "Check" }
        }
      },
      prompt: "Contre une calling station récréative aux micros ou en live 1/2, quelle approche recommande ta Bible pour tes bluffs et tes tailles de mise ?",
      options: [
        "Garder environ 25 % de bluffs pour qu'elle ne puisse pas s'ajuster à ta range",
        "Utiliser uniquement de petits sizings (25–33 %) avec tes nuts pour ne pas la faire fuir",
        "Montrer un bluff de temps en temps pour qu'elle te paie encore plus",
        "Zéro bluff, 100 % value, et gros sizings (80 %+) avec tes mains fortes (la value mince peut rester petite)"
      ],
      correct: 3,
      explain: "`Ch. 3, sections 11 et 13` et `Ch. 4, section 6` : une calling station récréative **ne s'ajuste pas** (*GTO Gems*, Gem 4). Donc **zéro bluff**, **100 % value**, et **gros sizings (80 %+)** sur tes fortes mains (et ne montre jamais tes cartes par défaut).",
      ref: "Ch. 3, secs. 11 & 13 · Ch. 4, sec. 6"
    },

    /* =======================================================
       NOUVELLES QUESTIONS FLOP : q36..q40
       ======================================================= */
    {
      id: "q36",
      cat: "flop",
      catLabel: "Flop · Textures",
      title: "Boards secs, petits boards pairés et boards bas connectés",
      hand: ["A♠", "K♦"],
      flop: ["7♥", "5♣", "4♦"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♠", "K♦"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · BAS & CONNECTÉ",
        board: { flop: ["7♥", "5♣", "4♦"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Check" }
        }
      },
      prompt: "Tu es preflop raiser IP au BTN contre la BB qui checke. Parmi les textures suivantes, laquelle avantage le plus la BB (où elle check-raise > 15 % et où tu évites de c-bet sans main) ?",
      options: [
        "Un board haut et sec (`K♣ 7♥ 2♠`)",
        "Un board bas et sec (`9♠ 4♦ 2♣`)",
        "Un petit board pairé (`6♣ 6♦ 3♠` ou `4♦ 4♣ 2♠`)",
        "Un board **bas et connecté** (`7♥ 5♣ 4♦` ou `6♠ 5♦ 4♣`)"
      ],
      correct: 3,
      explain: "`Ch. 4, sections 2, 5, 11 et 12` : les vrais boards du caller sont les **boards bas et connectés** (`765`, `754`, `654`), où la BB a plus de sets, deux paires et straights et check-raise **> 15 %**. Sur un board sec (`K72r`, `942r`) ou un **petit board pairé** (`663`, `669`, `442`), un petit c-bet reste jouable.",
      ref: "Ch. 4 · Flop, sections 2, 5, 11 et 12"
    },
    {
      id: "q37",
      cat: "flop",
      catLabel: "Flop · Range-bet",
      title: "Quand simplifier par un range-bet 100 % à 1/3 pot ?",
      hand: ["A♠", "J♦"],
      flop: ["K♣", "7♥", "2♠"],
      table: {
        heroPos: "BTN",
        heroHand: ["A♠", "J♦"],
        pot: "SRP · 5,5 bb",
        street: "FLOP · RANGE-BET",
        board: { flop: ["K♣", "7♥", "2♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Caller", bet: "Check" }
        }
      },
      prompt: "Tu as lu qu'on peut simplifier le flop par un **range-bet 100 % à 1/3 pot**. Dans quel cas exact ta Bible valide-t-elle cette simplification ?",
      options: [
        "Uniquement sur les boards où ta range c-bet déjà plus de 50 % du temps (dry qui frappent ta range, ex. `K♣ 7♥ 2♠`) ; sur un board coordonné (`J♥ T♠ 5♦`), il faut checker une bonne partie",
        "Sur 100 % des flops en SRP et en 3-bet pot, c'est toujours le plus rentable",
        "Seulement sur les boards monotones et très connectés",
        "Seulement hors position en multiway"
      ],
      correct: 0,
      explain: "`Ch. 4, sections 6, 7 et 12` (*GTO Gems* ; *Optimizing AK*) : sur `K72r`, un range-bet à 1/3 ne perd presque pas d'EV (`2,84bb → 2,74bb`). En revanche, sur `JT5`, le solveur c-bet moins d'une fois sur deux : un range-bet y coûte cher. Et en 3-bet pot, le sizing par défaut est plutôt ~50 %.",
      ref: "Ch. 4 · Flop, sections 6, 7 et 12"
    },
    {
      id: "q38",
      cat: "flop",
      catLabel: "Flop · Face au check-raise",
      title: "IP avec overpair sur board sec face à un check-raise",
      hand: ["K♠", "K♦"],
      flop: ["9♣", "5♦", "2♠"],
      table: {
        heroPos: "BTN",
        heroHand: ["K♠", "K♦"],
        heroBet: "C-bet 2 bb",
        pot: "13,5 bb",
        street: "FLOP · FACE AU CHECK-RAISE",
        board: { flop: ["9♣", "5♦", "2♠"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "fold" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "villain", tag: "Reg", bet: "Check-raise 6 bb" }
        }
      },
      prompt: "Cash 6-max SRP, 100bb. Tu c-bet `K♠ K♦` IP sur `9♣ 5♦ 2♠` (sec) et la BB te check-raise à 3x. Quelle est ta réponse par défaut ?",
      options: [
        "3-bet tout de suite au flop pour protéger ton overpair",
        "Fold : un check-raise sur board sec représente toujours un brelan",
        "Call par défaut : tu gardes ses bluffs dans le pot et profites de ta position (réserve le 3-bet aux mains vulnérables sur board mouillé ou SPR ≤ 3)",
        "3-bet all-in directement pour 100bb"
      ],
      correct: 2,
      explain: "`Ch. 3, section 15` et `Ch. 4, section 15` : face à un check-raise IP, **call par défaut** avec presque toute ta Catégorie 1 (top pair, overpair, set sur board sec). Tu gardes ses bluffs et profites de la position ; le 3-bet flop sert surtout pour une main forte vulnérable sur board mouillé, à SPR ≤ 3 ou contre un check-raiseur hyper agressif.",
      ref: "Ch. 3, sec. 15 · Ch. 4, sec. 15"
    },
    {
      id: "q39",
      cat: "flop",
      catLabel: "Flop · PFR OOP",
      title: "Preflop raiser OOP au flop : ajuster ses catégories",
      hand: ["A♥", "Q♦"],
      flop: ["Q♣", "9♠", "6♦"],
      table: {
        heroPos: "HJ",
        heroHand: ["A♥", "Q♦"],
        pot: "SRP · 6,5 bb",
        street: "FLOP · PFR OOP",
        board: { flop: ["Q♣", "9♠", "6♦"] },
        seats: {
          LJ: { status: "fold" },
          CO: { status: "fold" },
          BTN: { status: "villain", tag: "Caller IP" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Tu ouvres au HJ, le BTN call, et tu joues le flop **OOP comme preflop raiser**. Comment ta stratégie de c-bet change-t-elle par rapport à IP (`Ch. 4, sections 18 et 20`) ?",
      options: [
        "Tu c-bet encore plus souvent pour compenser ton manque de position",
        "Tu dois toujours check-fold toutes tes mains sans paire (AK/AQ/AJ)",
        "Tu dois overbet 150 % dès le flop pour réduire l'avantage de position du BTN",
        "Tes catégories se resserrent (moins bonnes C1 passent en C2 contre un reg, certaines C2 en C4, moins de C3 faibles) ; contre un passif des micros, mise quand même tes C1"
      ],
      correct: 3,
      explain: "`Ch. 4, sections 18 et 20` : OOP, ton avantage de range compense rarement la position. Tes catégories se resserrent et checker 100 % est même jouable contre un reg (ligne « hungry horse ») — mais **contre les passifs des micros, mise tes Catégories 1**, sinon ils checkent derrière et tu perds toute ta value.",
      ref: "Ch. 4 · Flop, sections 18 et 20"
    },
    {
      id: "q40",
      cat: "flop",
      catLabel: "Flop · Float IP",
      title: "Les deux ingrédients du float IP contre un TAGfish",
      hand: ["J♥", "T♥"],
      flop: ["9♠", "7♥", "3♣"],
      table: {
        heroPos: "BTN",
        heroHand: ["J♥", "T♥"],
        pot: "SRP · 6,5 bb",
        street: "FLOP · FLOAT IP",
        board: { flop: ["9♠", "7♥", "3♣"] },
        seats: {
          LJ: { status: "fold" },
          HJ: { status: "villain", tag: "TAGfish · c-bet haut", bet: "C-bet 2,2 bb" },
          CO: { status: "fold" },
          SB: { status: "fold" },
          BB: { status: "fold" }
        }
      },
      prompt: "Un TAGfish (qui c-bet souvent le flop puis abandonne la turn) ouvre au HJ, tu call `J♥ T♥` au BTN. Sur `9♠ 7♥ 3♣`, il c-bet 1/3 pot. Pourquoi est-ce un **float de routine** selon BlackRain (`Ch. 4, section 22`) ?",
      options: [
        "Tu réunis les deux conditions — **position + un peu d'equity** (gutshot + backdoor flush) — pour prendre le pot à la turn dès qu'il checke",
        "Tu peux floater avec n'importe quelles deux cartes sans equity dès que tu es au BTN",
        "Il faut plutôt raiser tout de suite au flop avec `J♥ T♥` sur un board sec",
        "Le float ne fonctionne que contre les calling stations"
      ],
      correct: 0,
      explain: "Exemple exact de ta Bible (`Ch. 4, section 22`, BlackRain *Floating the flop*) : tu rates 2 flops sur 3. Le float demande **la position + un peu d'equity** (overcards, gutshot, backdoor flush) contre les nits, TAGfish ou regs qui c-bettent trop et abandonnent la turn (un demi-pot turn après son check n'a besoin que de 33 % de folds).",
      ref: "Ch. 4 · Flop, section 22"
    }
  ];

  window.POKER_PREFLOP = PREFLOP_SPOTS;
  window.POKER_QUIZ = QUIZ_QUESTIONS;
})();
