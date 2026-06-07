import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Gamepad2, CheckCircle2, AlertCircle, XCircle, RefreshCw, 
  HelpCircle, Trophy, Play, ArrowRight, Sparkles, Star, ChevronRight, Volume2 
} from 'lucide-react';
import { playSound, shuffleArray } from './utils';
import { IRREGULAR_VERBS, CONJUGATION_ENDINGS } from './data';

interface GamesSuiteProps {
  onScoreGained: (points: number) => void;
  onGameCompleted: (gameId: string) => void;
}

export default function GamesSuite({ onScoreGained, onGameCompleted }: GamesSuiteProps) {
  const [activeGame, setActiveGame] = useState<number | null>(null);

  // List of games
  const gamesList = [
    { id: 1, title: 'Բայի Խոնարհում (Conjugation Builder)', desc: 'Հավաքիր կանոնավոր բայերի պայմանական ձևերը մասնիկներով', level: 'Հեշտ', icon: '🧩' },
    { id: 2, title: 'Անկանոնների Գլուխկոտրուկ (Irregular Connector)', desc: 'Միացրու անկանոն բայի infinitivo-ն իր պայմանական հիմքի հետ', level: 'Միջին', icon: '🔗' },
    { id: 3, title: 'Simple թե՞ Perfecto (Situational Choice)', desc: 'Ընտրիր ճիշտ տարբերակը՝ ըստ իրավիճակի (ներկա, թե՞ անցյալ)', level: 'Միջին', icon: '⚖️' },
    { id: 4, title: 'Դասավորիր Նախադասությունը (Sentence Unscrambler)', desc: 'Կառուցիր ճիշտ նախադասություններ si (եթե) պայմանով', level: 'Դժվար', icon: '💬' },
    { id: 5, title: 'Քաղաքավարի Օգնական (Polite Request Bot)', desc: 'Դարձրու ուղղակի խոսքը քաղաքավարի՝ օգտագործելով պայմանական եղանակը', level: 'Հեշտ', icon: '🛎️' },
    { id: 6, title: 'Իսկական Թարգմանիչ (Translation Flashcards)', desc: 'Թարգմանիր նախադասությունները հայերենից իսպաներեն', level: 'Դժվար', icon: '🔮' },
  ];

  // Helper speech simulation
  const speakWord = (text: string) => {
    playSound('flip');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.95;
      window.speechSynthesis.speak(utterance);
    }
  };

  // State for Game 1: Conjugation Builder
  const [g1Verb, setG1Verb] = useState({ infinitive: 'comer', meaning: 'ուտել' });
  const [g1Pronoun, setG1Pronoun] = useState({ pronoun: 'nosotros/as', ending: 'íamos', armenianSymbol: 'մենք' });
  const [g1SelectedStem, setG1SelectedStem] = useState<string | null>(null);
  const [g1SelectedEnding, setG1SelectedEnding] = useState<string | null>(null);
  const [g1Feedback, setG1Feedback] = useState<{ isCorrect: boolean; message: string } | null>(null);
  const [g1Stems, setG1Stems] = useState<string[]>([]);
  const [g1Endings, setG1Endings] = useState<string[]>([]);

  const initGame1 = () => {
    playSound('click');
    const verbs = [
      { infinitive: 'hablar', meaning: 'խոսել' },
      { infinitive: 'comer', meaning: 'ուտել' },
      { infinitive: 'vivir', meaning: 'ապրել' },
      { infinitive: 'comprar', meaning: 'գնել' },
      { infinitive: 'estudiar', meaning: 'սովորել' },
      { infinitive: 'viajar', meaning: 'ճանապարհորդել' }
    ];
    const pickedVerb = verbs[Math.floor(Math.random() * verbs.length)];
    const pickedPr = CONJUGATION_ENDINGS[Math.floor(Math.random() * CONJUGATION_ENDINGS.length)];
    
    setG1Verb(pickedVerb);
    setG1Pronoun({ pronoun: pickedPr.pronoun, ending: pickedPr.ending, armenianSymbol: pickedPr.label });
    setG1SelectedStem(null);
    setG1SelectedEnding(null);
    setG1Feedback(null);

    // Stems options
    const possibleStems = shuffleArray([
      pickedVerb.infinitive,
      pickedVerb.infinitive.slice(0, -2), // incorrect base e.g. habl-
      'com-',
      'viv-',
      'viaj-'
    ].filter((v, i, self) => self.indexOf(v) === i).slice(0, 4));

    if (!possibleStems.includes(pickedVerb.infinitive)) {
      possibleStems[0] = pickedVerb.infinitive;
    }

    // Endings options 
    const possibleEndings = shuffleArray([
      pickedPr.ending,
      'ía',
      'íamos',
      'iendo',
      'ado',
      'iría'
    ].filter((v, i, self) => self.indexOf(v) === i).slice(0, 4));

    if (!possibleEndings.includes(pickedPr.ending)) {
      possibleEndings[0] = pickedPr.ending;
    }

    setG1Stems(shuffleArray(possibleStems));
    setG1Endings(shuffleArray(possibleEndings));
  };

  const handleCheckGame1 = () => {
    if (!g1SelectedStem || !g1SelectedEnding) {
      playSound('error');
      alert("Խնդրում ենք ընտրել թե՛ հիմքը, և թե՛ վերջավորությունը:");
      return;
    }

    const formedWord = `${g1SelectedStem}${g1SelectedEnding}`;
    const correctWord = `${g1Verb.infinitive}${g1Pronoun.ending}`;

    if (g1SelectedStem === g1Verb.infinitive && g1SelectedEnding === g1Pronoun.ending) {
      playSound('success');
      setG1Feedback({
        isCorrect: true,
        message: "Ճիշտ է: " + g1Pronoun.pronoun + " " + correctWord + " (" + g1Pronoun.armenianSymbol + " կատարում ենք գործողությունը՝ «" + g1Verb.meaning + "»)"
      });
      onScoreGained(15);
      speakWord(correctWord);
    } else {
      playSound('error');
      setG1Feedback({
        isCorrect: false,
        message: "Սխալ է: Հավաքեցիր «" + formedWord + "»: Ճիշտ ձևն էր՝ «" + correctWord + "» (" + g1Verb.infinitive + " + -" + g1Pronoun.ending + ")"
      });
    }
  };

  // State for Game 2: Irregular Connector
  const [g2SelectedInfinitive, setG2SelectedInfinitive] = useState<string | null>(null);
  const [g2SelectedStem, setG2SelectedStem] = useState<string | null>(null);
  const [g2Matches, setG2Matches] = useState<Record<string, string>>({}); // Inf -> Stem
  const [g2Infinitives, setG2Infinitives] = useState<string[]>([]);
  const [g2Stems, setG2Stems] = useState<string[]>([]);
  const [g2StepCompleted, setG2StepCompleted] = useState(false);

  const initGame2 = () => {
    playSound('click');
    setG2SelectedInfinitive(null);
    setG2SelectedStem(null);
    setG2Matches({});
    setG2StepCompleted(false);

    // Pick 5 random irregular verbs to match
    const pickedVerbs = shuffleArray(IRREGULAR_VERBS.slice(0, 8)).slice(0, 5);
    setG2Infinitives(shuffleArray(pickedVerbs.map(v => v.infinitive)));
    setG2Stems(shuffleArray(pickedVerbs.map(v => v.base)));
  };

  const handleG2InfinitiveClick = (inf: string) => {
    playSound('click');
    if (g2Matches[inf]) return; // Already solved
    setG2SelectedInfinitive(inf);

    // If step both selected
    if (g2SelectedStem) {
      checkG2Match(inf, g2SelectedStem);
    }
  };

  const handleG2StemClick = (stem: string) => {
    playSound('click');
    if (Object.values(g2Matches).includes(stem)) return; // Already solved
    setG2SelectedStem(stem);

    if (g2SelectedInfinitive) {
      checkG2Match(g2SelectedInfinitive, stem);
    }
  };

  const checkG2Match = (inf: string, stem: string) => {
    const verbObj = IRREGULAR_VERBS.find(v => v.infinitive === inf);
    if (verbObj && verbObj.base === stem) {
      playSound('success');
      const updated = { ...g2Matches, [inf]: stem };
      setG2Matches(updated);
      setG2SelectedInfinitive(null);
      setG2SelectedStem(null);
      onScoreGained(10);
      
      if (Object.keys(updated).length === g2Infinitives.length) {
        setG2StepCompleted(true);
        onGameCompleted('g2');
        playSound('levelUp');
      }
    } else {
      playSound('error');
      // Briefly show error and reset selection
      setG2SelectedInfinitive(null);
      setG2SelectedStem(null);
    }
  };

  // State for Game 3: Simple vs Perfecto (Situational Choices)
  const g3Scenarios = [
    {
      question: "Եթե երեկ շոգ չլիներ, ես Իսպանիա ճանապարհորդած կլինեի (բայց ափսոս, շատ շոգ էր)։",
      options: [
        { text: "Habría viajado a España.", isCorrect: true, exp: "Ճիշտ է: Խոսքը անցյալի չիրականացված գործողության մասին է, հետևաբար օգտագործվում է Condicional Perfecto:" },
        { text: "Viajaría a España.", isCorrect: false, exp: "Սխալ է: «Viajaría»-ն նշանակում է «կճանապարհորդեի» (հիմա կամ ապագայում), ոչ թե անցյալի ափսոսանք:" }
      ]
    },
    {
      question: "Եթե հիմա ժամանակ ունենայի, ես նրա հետ կխոսեի։",
      options: [
        { text: "Hablaría con ella.", isCorrect: true, exp: "Ճիշտ է: Սա հիպոթեթիկ ներկա է, որի համար օգտագործվում է Condicional Simple:" },
        { text: "Habría hablado con ella.", isCorrect: false, exp: "Սխալ է: «Habría hablado»-ն վերաբերում է անցյալին (խոսած կլինեի), բայց մենք խոսում ենք ներկայի մասին:" }
      ]
    },
    {
      question: "Եթե տոմսերը թանկ չլինեին, մենք կգնեինք դրանք երեկ։",
      options: [
        { text: "Los habríamos comprado.", isCorrect: true, exp: "Ճիշտ է: Երեկվա մասին է (գնած կլինեինք / կգնեինք), ուստի պահանջվում է Perfecto:" },
        { text: "Los compraríamos.", isCorrect: false, exp: "Սխալ է: This means we would buy them (now/future), not yesterday." }
      ]
    },
    {
      question: "Ես ուրախ կլինեի քեզ օգնել հենց հիմա:",
      options: [
        { text: "Me habría gustado ayudarte.", isCorrect: false, exp: "Սխալ է: «Me habría gustado» նշանակում է «դուր եկած կլիներ» (անցյալում)։" },
        { text: "Me gustaría ayudarte.", isCorrect: true, exp: "Ճիշտ է: «Me gustaría»-ն արտահայտում է հիմա կատարվող ցանկություն:" }
      ]
    }
  ];

  const [g3Index, setG3Index] = useState(0);
  const [g3SelectedOpt, setG3SelectedOpt] = useState<number | null>(null);
  const [g3ShowFeedback, setG3ShowFeedback] = useState(false);

  const initGame3 = () => {
    playSound('click');
    setG3Index(0);
    setG3SelectedOpt(null);
    setG3ShowFeedback(false);
  };

  const handleG3Answer = (optIdx: number) => {
    if (g3ShowFeedback) return;
    setG3SelectedOpt(optIdx);
    setG3ShowFeedback(true);

    const isCorrect = g3Scenarios[g3Index].options[optIdx].isCorrect;
    if (isCorrect) {
      playSound('success');
      onScoreGained(20);
    } else {
      playSound('error');
    }
  };

  const handleNextG3 = () => {
    playSound('click');
    if (g3Index < g3Scenarios.length - 1) {
      setG3Index(g3Index + 1);
      setG3SelectedOpt(null);
      setG3ShowFeedback(false);
    } else {
      onGameCompleted('g3');
      playSound('levelUp');
      alert("Շնորհավոր! Դու հաջողությամբ ավարտեցիր այս խաղը:");
      setActiveGame(null);
    }
  };

  // State for Game 4: Sentence Unscrambler
  const g4Sentences = [
    {
      armenian: "Եթե փող ունենայի, կճանապարհորդեի Իսպանիա։",
      words: ["Si", "tuviera", "dinero,", "viajaría", "a", "España."],
      correctOrder: ["Si", "tuviera", "dinero,", "viajaría", "a", "España."]
    },
    {
      armenian: "Եթե ժամանակ ունեցած լինեի, իսպաներեն սովորած կլինեի։",
      words: ["Si", "hubiera", "tenido", "tiempo,", "habría", "estudiado", "español."],
      correctOrder: ["Si", "hubiera", "tenido", "tiempo,", "habría", "estudiado", "español."]
    },
    {
      armenian: "Ես շուտ վեր կացած կլինեի, բայց շատ հոգնած էի։",
      words: ["Me", "habría", "levantado", "temprano,", "pero", "estaba", "muy", "cansada."],
      correctOrder: ["Me", "habría", "levantado", "temprano,", "pero", "estaba", "muy", "cansada."]
    }
  ];

  const [g4Index, setG4Index] = useState(0);
  const [g4Shuffled, setG4Shuffled] = useState<string[]>([]);
  const [g4CurrentSelection, setG4CurrentSelection] = useState<string[]>([]);
  const [g4Feedback, setG4Feedback] = useState<string | null>(null);

  const initGame4 = () => {
    playSound('click');
    setG4Index(0);
    resetG4Question(0);
  };

  const resetG4Question = (idx: number) => {
    const q = g4Sentences[idx];
    setG4Shuffled(shuffleArray(q.words));
    setG4CurrentSelection([]);
    setG4Feedback(null);
  };

  const handleG4WordClick = (word: string) => {
    playSound('click');
    if (g4Feedback) return;
    
    // Remove if already in selection
    if (g4CurrentSelection.includes(word)) {
      setG4CurrentSelection(g4CurrentSelection.filter(w => w !== word));
    } else {
      setG4CurrentSelection([...g4CurrentSelection, word]);
    }
  };

  const handleG4Check = () => {
    const q = g4Sentences[g4Index];
    const isCorrect = g4CurrentSelection.join(' ') === q.correctOrder.join(' ');
    
    if (isCorrect) {
      playSound('success');
      setG4Feedback('CORRECT');
      onScoreGained(30);
      speakWord(q.correctOrder.join(' '));
    } else {
      playSound('error');
      setG4Feedback('WRONG');
    }
  };

  const handleNextG4 = () => {
    playSound('click');
    if (g4Index < g4Sentences.length - 1) {
      const nextIdx = g4Index + 1;
      setG4Index(nextIdx);
      resetG4Question(nextIdx);
    } else {
      onGameCompleted('g4');
      playSound('levelUp');
      alert("Կեցցե՛ս։ Բոլոր նախադասությունները ճիշտ դասավորեցիր։");
      setActiveGame(null);
    }
  };


  // State for Game 5: Polite Request Assistant
  const g5Dialogues = [
    {
      situation: "Սրճարանում ուզում ես ջուր պատվիրել: Դուռդունց ասում ես՝ «Quiero agua» (Ջուր եմ ուզում): Օգնիր դարձնել այն քաղաքավարի:",
      direct: "Quiero agua.",
      options: [
        { text: "Querría agua, por favor.", isCorrect: true, tip: "Միանգամից ճիշտ է: «Querría»-ն (կցանկանայի) հնչում է չափազանց քաղաքավարի և հաճելի:" },
        { text: "Dame agua.", isCorrect: false, tip: "Սա հրամայական է՝ «Տուր ինձ ջուր»: Քաղաքավարի չէ:" }
      ]
    },
    {
      situation: "Հյուրանոցի ադմինիստրատորին ուզում ես խնդրել, որ օգնի քեզ (Ayúdame): Ինչպե՞ս կասես քաղաքավարի:",
      direct: "Ayúdame.",
      options: [
        { text: "¿Me habrías ayudado?", isCorrect: false, tip: "Սա նշանակում է՝ «Դու ինձ օգնած կլինեի՞ր (անցյալում)»: Չի համապատասխանում հենց հիմա օգնություն խնդրելուն:" },
        { text: "¿Podrías ayudarme?", isCorrect: true, tip: "Հիանալի՛ է: «¿Podrías ayudarme?» նշանակում է՝ «Կարո՞ղ էիր օգնել ինձ»:" }
      ]
    },
    {
      situation: "Ռեստորանում սեղան ամրագրելիս (Quiero reservar una mesa) ո՞ր ձևն է ավելի բարեկիրթ:",
      direct: "Quiero reservar una mesa.",
      options: [
        { text: "Querría reservar una mesa, por favor.", isCorrect: true, tip: "Ճիշտ է! Իսպանացի մատուցողը սիրով կսպասարկի Ձեզ:" },
        { text: "Reservaba una mesa.", isCorrect: false, tip: "Սա անկատար անցյալ է, որն այստեղ չի արտահայտում քաղաքավարի խնդրանք:" }
      ]
    }
  ];

  const [g5Index, setG5Index] = useState(0);
  const [g5Selected, setG5Selected] = useState<number | null>(null);
  const [g5Answered, setG5Answered] = useState(false);

  const initGame5 = () => {
    playSound('click');
    setG5Index(0);
    setG5Selected(null);
    setG5Answered(false);
  };

  const handleG5Option = (idx: number) => {
    if (g5Answered) return;
    setG5Selected(idx);
    setG5Answered(true);

    if (g5Dialogues[g5Index].options[idx].isCorrect) {
      playSound('success');
      onScoreGained(15);
    } else {
      playSound('error');
    }
  };

  const handleNextG5 = () => {
    playSound('click');
    if (g5Index < g5Dialogues.length - 1) {
      setG5Index(g5Index + 1);
      setG5Selected(null);
      setG5Answered(false);
    } else {
      onGameCompleted('g5');
      playSound('levelUp');
      alert("Շնորհավոր! Դու սովորեցիր հնչել իսկական իսպանացու պես:");
      setActiveGame(null);
    }
  };

  // State for Game 6: Translation Flashcards
  const g6Flashcards = [
    {
      armenian: "Մենք կգնայինք կինո, բայց ժամանակ չունեինք (անցյալում)։",
      clue: "ir (գնալ)",
      correct: "Habríamos ido al cine, pero no teníamos tiempo.",
      options: [
        "Habríamos ido al cine, pero no teníamos tiempo.",
        "Iríamos al cine, pero no teníamos tiempo."
      ],
      explanation: "Քանի որ գործողությունը վերաբերում է անցյալին (ժամանակ չունեինք), օգտագործվում է Condicional Perfecto (Habríamos ido):"
    },
    {
      armenian: "Ես սիրով կապրեի Մադրիդում (ներկա ցանկություն)։",
      clue: "vivir (ապրել)",
      correct: "Viviría en Madrid.",
      options: [
        "Viviría en Madrid.",
        "Habría vivido en Madrid."
      ],
      explanation: "Սա պարզ ցանկություն է ներկայում/ապագայում, ուստի օգտագործում ենք Condicional Simple:"
    },
    {
      armenian: "Նա կգներ այս զգեստը, եթե հնարավորություն ունենար:",
      clue: "comprar (գնել)",
      correct: "Ella compraría este vestido.",
      options: [
        "Ella habría comprado este vestido.",
        "Ella compraría este vestido."
      ],
      explanation: "Հաստատուն ձևն է 'comprar+ía' = compraría, քանի որ պարզ ներկա-ապառնի հնարավորություն է:"
    }
  ];

  const [g6Index, setG6Index] = useState(0);
  const [g6Selected, setG6Selected] = useState<string | null>(null);
  const [g6Complete, setG6Complete] = useState(false);

  const initGame6 = () => {
    playSound('click');
    setG6Index(0);
    setG6Selected(null);
    setG6Complete(false);
  };

  const handleG6Answer = (ans: string) => {
    if (g6Complete) return;
    setG6Selected(ans);
    setG6Complete(true);

    if (ans === g6Flashcards[g6Index].correct) {
      playSound('success');
      onScoreGained(25);
      speakWord(ans);
    } else {
      playSound('error');
    }
  };

  const handleNextG6 = () => {
    playSound('click');
    if (g6Index < g6Flashcards.length - 1) {
      setG6Index(g6Index + 1);
      setG6Selected(null);
      setG6Complete(false);
    } else {
      onGameCompleted('g6');
      playSound('levelUp');
      alert("Փայլո՛ւն է։ Դուք իսկական թարգմանիչ եք։");
      setActiveGame(null);
    }
  };


  // Start game selector router
  const launchGame = (id: number) => {
    setActiveGame(id);
    if (id === 1) initGame1();
    if (id === 2) initGame2();
    if (id === 3) initGame3();
    if (id === 4) initGame4();
    if (id === 5) initGame5();
    if (id === 6) initGame6();
  };

  return (
    <div id="games-suite-root" className="space-y-6">
      <AnimatePresence mode="wait">
        {activeGame === null ? (
          // Standard Games Selection Panel
          <motion.div
            key="games-list-view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            <div className="text-center max-w-xl mx-auto space-y-2 mb-8">
              <div className="inline-block p-1 bg-amber-50 rounded-full border border-amber-200">
                <span className="text-xs font-bold text-amber-800 px-3 py-1 bg-white shadow-xs rounded-full block">6 Ինտերակտիվ Խաղեր</span>
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Ստուգի՛ր գիտելիքներդ խաղալով</h2>
              <p className="text-slate-600 text-sm">
                Յուրաքանչյուր ճիշտ պատասխանի համար դու կստանաս միավորներ և կտարբերակես իսպաներենի պայմանական եղանակի նրբերանգները
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {gamesList.map((g) => (
                <div
                  key={g.id}
                  id={`game-selection-card-${g.id}`}
                  className="bg-white border border-slate-100 rounded-3xl p-6 flex flex-col justify-between hover:shadow-lg hover:border-amber-500/20 transition-all duration-350 relative overflow-hidden group shadow-xs"
                >
                  <div className="absolute top-0 right-0 p-3 bg-amber-50/10 rounded-bl-3xl font-mono text-xs font-semibold text-slate-400 group-hover:text-amber-500 transition-colors">
                    Game #0{g.id}
                  </div>
                  <div className="space-y-3">
                    <span className="text-3xl filter drop-shadow-xs inline-block transform group-hover:scale-125 transition-transform">{g.icon}</span>
                    <div>
                      <span className={`text-[10px] uppercase font-bold py-0.5 px-2 rounded font-mono ${
                        g.level === 'Հեշտ' ? 'bg-emerald-50 text-emerald-800 border border-emerald-100' :
                        g.level === 'Միջին' ? 'bg-amber-50 text-amber-800 border border-amber-100' :
                        'bg-rose-50 text-rose-800 border border-rose-100'
                      }`}>
                        {g.level}
                      </span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 leading-snug group-hover:text-amber-700 transition-colors">
                      {g.title}
                    </h3>
                    <p className="text-slate-500 text-xs leading-relaxed">
                      {g.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-mono text-slate-400">Կստանաս +15-30 միավոր</span>
                    <button
                      onClick={() => launchGame(g.id)}
                      className="cursor-pointer bg-slate-900 hover:bg-amber-600 text-white rounded-xl py-2 px-4 text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm"
                    >
                      Խաղալ <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          // Active Game Container
          <motion.div
            key="active-game-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-md"
          >
            {/* Game Card Header */}
            <div className="bg-slate-950 text-white p-5 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">{gamesList[activeGame - 1].icon}</span>
                <div>
                  <h3 className="font-bold text-sm lg:text-base">{gamesList[activeGame - 1].title}</h3>
                  <span className="text-[10px] text-slate-400 font-mono">Ինտերակտիվ խաղային հատված</span>
                </div>
              </div>
              <button
                onClick={() => { playSound('click'); setActiveGame(null); }}
                className="cursor-pointer text-xs font-bold font-mono px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                ← Ետ դեպի խաղեր
              </button>
            </div>

            {/* Game Screen Content */}
            <div className="p-6">
              {/* Game 1 Interface: Conjugation Builder */}
              {activeGame === 1 && (
                <div id="game1-screener" className="space-y-6">
                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-200/40 text-xs text-amber-950 leading-relaxed">
                    🎯 <strong>Ինչպես խաղալ.</strong> Ընտրի՛ր ստորև բերված տարբերակներից ճիշտ <strong>Հիմքը</strong> և 
                    ճիշտ <strong>Վերջավորությունը</strong>, որպեսզի ստանաս տրված բայի խոնարհված ձևը համապատասխան դերանվան համար։
                  </div>

                  <div className="text-center p-6 bg-slate-50 border border-slate-100 rounded-2xl max-w-md mx-auto space-y-3">
                    <span className="text-xs uppercase tracking-widest font-bold text-slate-400 font-mono">Պահանջվում է խոնարհել՝</span>
                    <h4 className="text-lg font-bold font-sans text-slate-800">
                      «{g1Verb.infinitive}» բայը <span className="text-amber-600">({g1Verb.meaning})</span>
                    </h4>
                    <p className="text-sm">
                      Դերանուն՝ <strong className="font-mono text-slate-900 bg-white border px-2.5 py-1 rounded-md">{g1Pronoun.pronoun}</strong> <span className="text-slate-500">({g1Pronoun.armenianSymbol})</span>
                    </p>

                    {/* Target Visual Slots */}
                    <div className="flex items-center justify-center gap-2 pt-4">
                      <div className={`w-32 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm border-2 border-dashed ${
                        g1SelectedStem ? 'bg-amber-50 border-amber-500 text-amber-900' : 'bg-slate-100 border-slate-300 text-slate-400'
                      }`}>
                        {g1SelectedStem || '[ Ընտրիր հիմքը ]'}
                      </div>
                      <span className="text-xl font-bold font-sans text-slate-400">+</span>
                      <div className={`w-32 h-12 rounded-xl flex items-center justify-center font-mono font-bold text-sm border-2 border-dashed ${
                        g1SelectedEnding ? 'bg-amber-50 border-amber-500 text-amber-900' : 'bg-slate-100 border-slate-300 text-slate-400'
                      }`}>
                        {g1SelectedEnding ? `-${g1SelectedEnding}` : '[ Ընտրիր վերջավոր. ]'}
                      </div>
                    </div>
                  </div>

                  {/* Buttons Selector */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 max-w-lg mx-auto">
                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-500 font-mono">1. Ընտրիր հիմքի տարբերակը:</span>
                      <div className="flex flex-wrap gap-2">
                        {g1Stems.map((stem) => (
                          <button
                            key={stem}
                            onClick={() => { playSound('click'); setG1SelectedStem(stem); }}
                            className={`p-2.5 rounded-xl text-xs font-mono font-semibold cursor-pointer ${
                              g1SelectedStem === stem 
                                ? 'bg-amber-600 text-white shadow-sm' 
                                : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            {stem}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs font-bold text-slate-500 font-mono">2. Ընտրիր վերջավորությունը:</span>
                      <div className="flex flex-wrap gap-2">
                        {g1Endings.map((ending) => (
                          <button
                            key={ending}
                            onClick={() => { playSound('click'); setG1SelectedEnding(ending); }}
                            className={`p-2.5 rounded-xl text-xs font-mono font-semibold cursor-pointer ${
                              g1SelectedEnding === ending 
                                ? 'bg-amber-600 text-white shadow-sm' 
                                : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                            }`}
                          >
                            -{ending}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Check action */}
                  <div className="flex flex-col items-center gap-4 pt-6 max-w-md mx-auto">
                    {!g1Feedback ? (
                      <button
                        onClick={handleCheckGame1}
                        className="cursor-pointer bg-slate-900 hover:bg-amber-600 text-white py-3 px-8 rounded-2xl font-bold flex items-center gap-2 text-sm transition-all"
                      >
                        Ստուգել պատասխանը
                      </button>
                    ) : (
                      <div className="space-y-4 w-full">
                        <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                          g1Feedback.isCorrect ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-red-50 border-red-300 text-red-900'
                        }`}>
                          {g1Feedback.message}
                        </div>
                        <button
                          onClick={initGame1}
                          className="w-full bg-slate-800 hover:bg-slate-900 text-white py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2"
                        >
                          Խաղալ հաջորդը <RefreshCw className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Game 2 Interface: Irregular Connector */}
              {activeGame === 2 && (
                <div id="game2-screener" className="space-y-6">
                  <div className="bg-indigo-50/50 p-4 rounded-xl border border-indigo-200/40 text-xs text-indigo-950 leading-relaxed">
                    🔗 <strong>Ինչպես խաղալ.</strong> Միացրո՛ւ անկանոն Infinitivo բայը իր համապատասխան <strong>Condicional հիմքի</strong> հետ:
                    Սեղմիր նախ բայի, ապա համապատասխան հիմքի վրա:
                  </div>

                  <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto pt-4 relative">
                    {/* Left Column: Infinitives */}
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-slate-500 font-mono uppercase block mb-2">Infinitivo</span>
                      {g2Infinitives.map((inf) => {
                        const solved = !!g2Matches[inf];
                        return (
                          <button
                            key={inf}
                            disabled={solved}
                            onClick={() => handleG2InfinitiveClick(inf)}
                            className={`w-full p-3.5 rounded-2xl text-xs font-bold transition-all text-left flex justify-between items-center ${
                              solved 
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 opacity-60' 
                                : g2SelectedInfinitive === inf
                                  ? 'bg-indigo-600 border border-indigo-700 text-white'
                                  : 'bg-white border border-slate-200 hover:border-slate-400 text-slate-800 cursor-pointer shadow-2xs'
                            }`}
                          >
                            <span>{inf}</span>
                            {solved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>

                    {/* Right Column: Irregular Stem */}
                    <div className="space-y-3">
                      <span className="text-xs font-bold text-slate-500 font-mono uppercase block mb-2">Stem (հիմք)</span>
                      {g2Stems.map((stem) => {
                        const isSolved = Object.values(g2Matches).includes(stem);
                        return (
                          <button
                            key={stem}
                            disabled={isSolved}
                            onClick={() => handleG2StemClick(stem)}
                            className={`w-full p-3.5 rounded-2xl text-xs font-bold font-mono transition-all text-left flex justify-between items-center ${
                              isSolved 
                                ? 'bg-emerald-50 border border-emerald-200 text-emerald-800 opacity-60' 
                                : g2SelectedStem === stem
                                  ? 'bg-indigo-600 border border-indigo-700 text-white'
                                  : 'bg-white border border-slate-200 hover:border-slate-400 text-slate-800 cursor-pointer shadow-2xs'
                            }`}
                          >
                            <span>{stem}</span>
                            {isSolved && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Summary Footer */}
                  {g2StepCompleted && (
                    <div className="p-4 bg-emerald-50 border border-emerald-300 rounded-2xl max-w-lg mx-auto text-center space-y-3">
                      <h4 className="font-bold text-emerald-900 text-sm">Փայլո՛ւն է։ Միացրեցիր բոլոր անկանոն բայերը:</h4>
                      <p className="text-xs text-slate-600">
                        Կեցցե՛ս. Tener → <strong>tendr-</strong>, Venir → <strong>vendr-</strong>, Hacer → <strong>har-</strong> և այլն:
                      </p>
                      <button
                        onClick={initGame2}
                        className="bg-slate-900 hover:bg-slate-950 text-white py-2 px-6 rounded-xl font-bold text-xs"
                      >
                        Նորից խաղալ
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* Game 3 Interface: Simple vs Perfecto quiz */}
              {activeGame === 3 && (
                <div id="game3-screener" className="space-y-6">
                  {/* Progress Indicator */}
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>Հարց {g3Index + 1} / {g3Scenarios.length}</span>
                    <span>Ճիշտ պատասխանը բերում է +20 միավոր</span>
                  </div>

                  {/* Question Box */}
                  <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl shadow-2xs text-center max-w-lg mx-auto space-y-3">
                    <span className="text-xs font-bold uppercase tracking-widest text-slate-400 font-mono">Հայերեն նախադասություն՝</span>
                    <h3 className="font-bold text-slate-900 leading-relaxed text-sm md:text-base">
                      «{g3Scenarios[g3Index].question}»
                    </h3>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto pt-4">
                    {g3Scenarios[g3Index].options.map((opt, oIdx) => {
                      const isSelected = g3SelectedOpt === oIdx;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleG3Answer(oIdx)}
                          className={`p-4 rounded-2xl text-xs font-bold font-mono transition-all text-left cursor-pointer border ${
                            g3ShowFeedback
                              ? opt.isCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : isSelected
                                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                                  : 'bg-white border-slate-200 text-slate-500 opacity-60'
                              : isSelected
                                ? 'bg-amber-600 border-amber-700 text-white'
                                : 'bg-white border-slate-200 hover:border-slate-300 text-slate-800 hover:bg-slate-50'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span>{opt.text}</span>
                            {g3ShowFeedback && opt.isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                            {g3ShowFeedback && isSelected && !opt.isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation feedback */}
                  {g3ShowFeedback && (
                    <div className="p-4 bg-slate-50 rounded-2xl max-w-lg mx-auto text-xs border border-slate-150 space-y-4">
                      <div>
                        <span className="font-bold text-slate-800 block mb-1">Բացատրություն՝</span>
                        <p className="text-slate-600 leading-relaxed">
                          {g3Scenarios[g3Index].options[g3SelectedOpt || 0].exp}
                        </p>
                      </div>
                      <button
                        onClick={handleNextG3}
                        className="bg-slate-900 hover:bg-slate-950 text-white font-bold py-2 px-6 rounded-xl text-xs float-right flex items-center gap-1.5 cursor-pointer"
                      >
                        {g3Index < g3Scenarios.length - 1 ? 'Հաջորդ հարցը' : 'Ավարտել խաղը'} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <div className="clear-both"></div>
                    </div>
                  )}
                </div>
              )}

              {/* Game 4 Interface: Sentence Unscrambler */}
              {activeGame === 4 && (
                <div id="game4-screener" className="space-y-6">
                  {/* Status Indicator */}
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Նախադասություն {g4Index + 1} / {g4Sentences.length}</span>
                    <span>Ճիշտ կառուցվածքը՝ +30 միավոր</span>
                  </div>

                  {/* Target Armenian meaning */}
                  <div className="p-6 bg-slate-50 border border-slate-100 rounded-2xl max-w-2xl mx-auto space-y-2 text-center shadow-2xs">
                    <span className="text-xs font-bold uppercase text-slate-400 block font-mono">Թարգմանե՛ք այս նախադասությունը՝</span>
                    <h3 className="font-bold text-slate-900 text-sm md:text-base leading-relaxed">
                      «{g4Sentences[g4Index].armenian}»
                    </h3>
                  </div>

                  {/* Chosen words slots console */}
                  <div className="p-4 min-h-[64px] border-2 border-dashed border-slate-200 bg-white rounded-2xl max-w-2xl mx-auto flex flex-wrap gap-2 items-center justify-center">
                    {g4CurrentSelection.length === 0 ? (
                      <span className="text-xs text-slate-400 font-mono">Կտտացրեք ստորև բերված բառերը հերթականությամբ...</span>
                    ) : (
                      g4CurrentSelection.map((w, index) => (
                        <button
                          key={index}
                          onClick={() => handleG4WordClick(w)}
                          className="bg-amber-100/80 hover:bg-amber-150 text-amber-950 font-mono font-bold text-xs py-2 px-3 rounded-xl border border-amber-200 transition-colors cursor-pointer"
                        >
                          {w}
                        </button>
                      ))
                    )}
                  </div>

                  {/* Scrambled words pool */}
                  <div className="flex flex-wrap gap-2.5 justify-center max-w-2xl mx-auto pt-3">
                    {g4Shuffled.map((w, idx) => {
                      const selected = g4CurrentSelection.includes(w);
                      return (
                        <button
                          key={idx}
                          disabled={selected}
                          onClick={() => handleG4WordClick(w)}
                          className={`p-3 rounded-xl font-mono text-xs font-bold cursor-pointer transition-all ${
                            selected 
                              ? 'bg-slate-100 text-slate-350 line-through scale-95 border border-dashed border-slate-200' 
                              : 'bg-white border border-slate-200 text-slate-800 hover:border-slate-400 shadow-2xs hover:-translate-y-0.5'
                          }`}
                        >
                          {w}
                        </button>
                      );
                    })}
                  </div>

                  {/* Verify Action buttons */}
                  <div className="flex flex-col items-center gap-4 pt-4 max-w-md mx-auto">
                    {!g4Feedback ? (
                      <div className="flex gap-2">
                        <button
                          onClick={() => setG4CurrentSelection([])}
                          className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold py-2.5 px-6 rounded-xl text-xs transition-colors cursor-pointer"
                        >
                          Մաքրել
                        </button>
                        <button
                          onClick={handleG4Check}
                          disabled={g4CurrentSelection.length === 0}
                          className="cursor-pointer bg-slate-900 hover:bg-amber-600 text-white py-2.5 px-8 rounded-xl font-bold text-xs transition-all"
                        >
                          Ստուգել
                        </button>
                      </div>
                    ) : (
                      <div className="w-full space-y-4">
                        <div className={`p-4 rounded-xl border font-sans text-xs flex items-start gap-2 ${
                          g4Feedback === 'CORRECT' ? 'bg-emerald-50 border-emerald-300 text-emerald-900' : 'bg-rose-50 border-rose-300 text-rose-900'
                        }`}>
                          {g4Feedback === 'CORRECT' ? (
                            <div>
                              <strong>Ճիշտ է։ Շնորհավորո՛ւմ ենք:</strong> <br />
                              Նախադասությունը կառուցված է իդեալական։ <br />
                              <span className="font-mono mt-1 inline-block bg-white p-1 px-2 rounded border">{g4Sentences[g4Index].words.join(' ')}</span>
                            </div>
                          ) : (
                            <div>
                              <strong>Սխալ դասավորություն:</strong> Փորձիր կապերն ավելի ուշադիր դասավորել: <br />
                              Ճիշտ ձևն էր՝ <br />
                              <span className="font-mono mt-1 inline-block bg-white p-1 px-2 rounded border border-orange-200 text-slate-800">{g4Sentences[g4Index].words.join(' ')}</span>
                            </div>
                          )}
                        </div>

                        <button
                          onClick={handleNextG4}
                          className="w-full bg-slate-800 hover:bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer"
                        >
                          {g4Index < g4Sentences.length - 1 ? 'Հաջորդ նախադասությունը' : 'Ավարտել խաղը'} <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Game 5 Interface: Polite Request Assistant */}
              {activeGame === 5 && (
                <div id="game5-screener" className="space-y-6">
                  {/* Info Indicator */}
                  <div className="flex justify-between text-xs text-slate-450 font-mono">
                    <span>Իրավիճակ {g5Index + 1} / {g5Dialogues.length}</span>
                    <span>Քաղաքավարի արձագանքը՝ +15 միավոր</span>
                  </div>

                  {/* Situation Card */}
                  <div className="p-5 bg-teal-50/50 border border-teal-100 rounded-2xl max-w-lg mx-auto space-y-3">
                    <span className="text-[10px] bg-teal-200 text-teal-900 py-0.5 px-2 rounded uppercase font-bold font-mono">Իրավիճակ իսպանիայում</span>
                    <p className="text-slate-800 text-xs md:text-sm leading-relaxed font-sans">
                      {g5Dialogues[g5Index].situation}
                    </p>
                    <div className="bg-white p-2.5 rounded-xl border border-teal-100 font-mono text-[11px] text-slate-500">
                      Direct phrase (կոպիտ): <strong className="text-rose-700">{g5Dialogues[g5Index].direct}</strong>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid grid-cols-1 gap-3 max-w-lg mx-auto pt-4">
                    {g5Dialogues[g5Index].options.map((opt, oIdx) => {
                      const isSelected = g5Selected === oIdx;
                      return (
                        <button
                          key={oIdx}
                          onClick={() => handleG5Option(oIdx)}
                          className={`p-4 rounded-xl text-xs font-bold font-mono transition-all text-left cursor-pointer border ${
                            g5Answered
                              ? opt.isCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : isSelected
                                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                                  : 'bg-white border-slate-100 text-slate-400 opacity-60'
                              : isSelected
                                ? 'bg-amber-600 border-amber-700 text-white'
                                : 'bg-white border-slate-200 hover:bg-slate-300 text-slate-800 hover:bg-slate-50 shadow-2xs'
                          }`}
                        >
                          <div className="flex justify-between items-center">
                            <span>{opt.text}</span>
                            {g5Answered && opt.isCorrect ? <CheckCircle2 className="w-4 h-4 text-emerald-600" /> : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Dialogue Feedback bottom section */}
                  {g5Answered && (
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-150 max-w-lg mx-auto space-y-4">
                      <p className="text-xs text-slate-600 leading-normal">
                        💡 <strong>Օգնություն՝</strong> {g5Dialogues[g5Index].options[g5Selected || 0].tip}
                      </p>
                      <button
                        onClick={handleNextG5}
                        className="bg-slate-900 hover:bg-slate-950 text-white py-2 px-6 rounded-xl font-bold text-xs float-right flex items-center gap-1 cursor-pointer"
                      >
                        {g5Index < g5Dialogues.length - 1 ? 'Հաջորդ հարցը' : 'Ավարտել խաղը'} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <div className="clear-both"></div>
                    </div>
                  )}
                </div>
              )}

              {/* Game 6 Interface: Translation Flashcards */}
              {activeGame === 6 && (
                <div id="game6-screener" className="space-y-6">
                  {/* Card Index progress */}
                  <div className="flex justify-between text-xs text-slate-400 font-mono">
                    <span>Քարտ {g6Index + 1} / {g6Flashcards.length}</span>
                    <span>Ճիշտ թարգմանությունը՝ +25 միավոր</span>
                  </div>

                  {/* Flashcard Frame */}
                  <div className="p-6 bg-slate-50 border border-slate-100 rounded-3xl max-w-lg mx-auto text-center space-y-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-500 font-mono">Հայերեն նախադասություն՝</span>
                    <h3 className="font-bold text-slate-900 text-base leading-relaxed">
                      {g6Flashcards[g6Index].armenian}
                    </h3>
                    <div className="inline-block bg-white border border-slate-200 rounded-lg py-1 px-3 text-[11px] font-mono font-medium text-slate-500">
                      Բայը՝ <strong className="text-amber-800">{g6Flashcards[g6Index].clue}</strong>
                    </div>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 gap-3.5 max-w-lg mx-auto pt-4">
                    {g6Flashcards[g6Index].options.map((option, idx) => {
                      const isCorrect = option === g6Flashcards[g6Index].correct;
                      const isSelected = g6Selected === option;
                      return (
                        <button
                          key={idx}
                          onClick={() => handleG6Answer(option)}
                          className={`p-4 rounded-2xl text-xs font-bold font-mono text-left cursor-pointer border transition-all ${
                            g6Complete
                              ? isCorrect
                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                : isSelected
                                  ? 'bg-rose-50 border-rose-300 text-rose-900'
                                  : 'bg-white text-slate-400 border-slate-100 opacity-60'
                              : isSelected
                                ? 'bg-amber-600 text-white'
                                : 'bg-white border-slate-200 hover:border-slate-350 hover:bg-slate-50 shadow-2xs'
                          }`}
                        >
                          <span>{option}</span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Result Panel explanation */}
                  {g6Complete && (
                    <div className="p-4 bg-indigo-50/50 border border-indigo-200/40 rounded-2xl max-w-lg mx-auto space-y-4 text-xs">
                      <div>
                        <strong className="text-indigo-950 block mb-1">Ի՞նչու է սա ճիշտ՝</strong>
                        <p className="text-indigo-900 leading-normal font-sans">
                          {g6Flashcards[g6Index].explanation}
                        </p>
                      </div>
                      <button
                        onClick={handleNextG6}
                        className="bg-slate-900 hover:bg-slate-950 text-white py-2 px-6 rounded-xl font-bold float-right flex items-center gap-1 text-[11px] cursor-pointer"
                      >
                        {g6Index < g6Flashcards.length - 1 ? 'Հաջորդ քարտը' : 'Ավարտել խաղը'} <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                      <div className="clear-both"></div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
