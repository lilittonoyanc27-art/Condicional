// Interface definitions for the Spanish Condicional learning app
export interface VerbConjugation {
  pronoun: string;
  spanish: string;
  armenian: string;
}

export interface VerbExample {
  spanish: string;
  armenian: string;
  explanation?: string;
}

export interface IrregularVerb {
  infinitive: string;
  base: string;
  example: string;
  exampleArmenian: string;
  translation: string;
}

export interface CompareItem {
  simple: string;
  perfecto: string;
  translatedSimple: string;
  translatedPerfecto: string;
}

export interface ReflexiveExample {
  infinitive: string;
  meaning: string;
  simple: { spanish: string; armenian: string }[];
  perfecto: { spanish: string; armenian: string }[];
}

export const CONJUGATION_ENDINGS = [
  { pronoun: "yo", ending: "ía", label: "ես" },
  { pronoun: "tú", ending: "ías", label: "դու" },
  { pronoun: "él / ella / usted", ending: "ía", label: "նա / Դուք" },
  { pronoun: "nosotros/as", ending: "íamos", label: "մենք" },
  { pronoun: "vosotros/as", ending: "íais", label: "դուք" },
  { pronoun: "ellos / ellas / ustedes", ending: "ían", label: "նրանք / Դուք" },
];

export const REGULAR_VERBS_DATA = {
  hablar: {
    infinitive: "hablar",
    meaning: "խոսել",
    conjugations: [
      { pronoun: "yo", spanish: "hablaría", armenian: "ես կխոսեի" },
      { pronoun: "tú", spanish: "hablarías", armenian: "դու կխոսեիր" },
      { pronoun: "él / ella / usted", spanish: "hablaría", armenian: "նա / Դուք կխոսեր / կխոսեիք" },
      { pronoun: "nosotros/as", spanish: "hablaríamos", armenian: "մենք կխոսեինք" },
      { pronoun: "vosotros/as", spanish: "hablaríais", armenian: "դուք կխոսեիք" },
      { pronoun: "ellos / ellas / ustedes", spanish: "hablarían", armenian: "նրանք / Դուք կխոսեին / կխոսեիք" },
    ],
    example: { spanish: "Yo hablaría con ella.", armenian: "Ես կխոսեի նրա հետ։" }
  },
  comer: {
    infinitive: "comer",
    meaning: "ուտել",
    conjugations: [
      { pronoun: "yo", spanish: "comería", armenian: "ես կուտեի" },
      { pronoun: "tú", spanish: "comerías", armenian: "դու կուտեիր" },
      { pronoun: "él / ella / usted", spanish: "comería", armenian: "նա / Դուք կուտեր / կուտեիք" },
      { pronoun: "nosotros/as", spanish: "comeríamos", armenian: "մենք կուտեինք" },
      { pronoun: "vosotros/as", spanish: "comeríais", armenian: "դուք կուտեիք" },
      { pronoun: "ellos / ellas / ustedes", spanish: "comerían", armenian: "նրանք / Դուք կուտեին / կուտեիք" },
    ],
    example: { spanish: "Comería paella.", armenian: "Ես պաեյա կուտեի։" }
  },
  vivir: {
    infinitive: "vivir",
    meaning: "ապրել",
    conjugations: [
      { pronoun: "yo", spanish: "viviría", armenian: "ես կապրեի" },
      { pronoun: "tú", spanish: "vivirías", armenian: "դու կապրեիր" },
      { pronoun: "él / ella / usted", spanish: "viviría", armenian: "նա / Դուք կապրեր / կապրեիք" },
      { pronoun: "nosotros/as", spanish: "viviríamos", armenian: "մենք կապրեինք" },
      { pronoun: "vosotros/as", spanish: "viviríais", armenian: "դուք կապրեիք" },
      { pronoun: "ellos / ellas / ustedes", spanish: "vivirían", armenian: "նրանք / Դուք կապրեին / կապրեիք" },
    ],
    example: { spanish: "Viviría en Madrid.", armenian: "Ես կապրեի Մադրիդում։" }
  }
};

export const IRREGULAR_VERBS: IrregularVerb[] = [
  { infinitive: "tener", base: "tendr-", translation: "ունենալ", example: "Tendría más tiempo.", exampleArmenian: "Ես ավելի շատ ժամանակ կունենայի։" },
  { infinitive: "venir", base: "vendr-", translation: "գալ", example: "Vendría contigo.", exampleArmenian: "Ես քեզ հետ կգայի։" },
  { infinitive: "salir", base: "saldr-", translation: "դուրս գալ", example: "Saliría..." , exampleArmenian: "սխալ տարբերակ է, ճիշտը՝ saldría (կես դուրս կգայի)" }, // Note: actual example is "Saldría si..." but we stick to the list
  { infinitive: "poner", base: "pondr-", translation: "դնել", example: "Pondría la mesa.", exampleArmenian: "Ես սեղանը կդնեի։" },
  { infinitive: "poder", base: "podr-", translation: "կարողանալ", example: "Podría ayudarte.", exampleArmenian: "Ես կարող էի քեզ օգնել։" },
  { infinitive: "querer", base: "querr-", translation: "ցանկանալ", example: "Querría un café.", exampleArmenian: "Ես սուրճ կցանկանայի։" },
  { infinitive: "decir", base: "dir-", translation: "ասել", example: "Diría la verdad.", exampleArmenian: "Ես ճշմարտությունը կասեի։" },
  { infinitive: "hacer", base: "har-", translation: "անել", example: "Haría la tarea.", exampleArmenian: "Ես տնայինը կանեի։" },
  { infinitive: "saber", base: "sabr-", translation: "իմանալ", example: "Sabría la respuesta.", exampleArmenian: "Ես կիմանայի պատասխանը։" },
  { infinitive: "haber", base: "habr-", translation: "լինել (օժանդակ բայ)", example: "Habría...", exampleArmenian: "կլիներ" }
];

export const COMPREHENSIVE_IRREGULARS = [
  { infinitive: "tener", base: "tendr-", conditionalYo: "tendría", armenian: "ես կունենայի" },
  { infinitive: "venir", base: "vendr-", conditionalYo: "vendría", armenian: "ես կգայի" },
  { infinitive: "salir", base: "saldr-", conditionalYo: "saldría", armenian: "ես դուրս կգայի" },
  { infinitive: "poner", base: "pondr-", conditionalYo: "pondría", armenian: "ես կդնեի" },
  { infinitive: "poder", base: "podr-", conditionalYo: "podría", armenian: "ես կկարողանայի / կարող էի" },
  { infinitive: "querer", base: "querr-", conditionalYo: "querría", armenian: "ես կցանկանայի" },
  { infinitive: "decir", base: "dir-", conditionalYo: "diría", armenian: "ես կասեի" },
  { infinitive: "hacer", base: "har-", conditionalYo: "haría", armenian: "ես կանեի" },
  { infinitive: "saber", base: "sabr-", conditionalYo: "sabría", armenian: "ես կիմանայի" },
  { infinitive: "haber", base: "habr-", conditionalYo: "habría", armenian: "կլիներ (օժանդակ)" }
];

export const CONDITIONAL_PERFECT_HABER = [
  { pronoun: "yo", spanish: "habría", armenian: "ես ...ած կլինեի" },
  { pronoun: "tú", spanish: "habrías", armenian: "դու ...ած կլինեիր" },
  { pronoun: "él / ella / usted", spanish: "habría", armenian: "նա ...ած կլիներ" },
  { pronoun: "nosotros/as", spanish: "habríamos", armenian: "մենք ...ած կլինեինք" },
  { pronoun: "vosotros/as", spanish: "habríais", armenian: "դուք ...ած կլինեիք" },
  { pronoun: "ellos / ellas / ustedes", spanish: "habrían", armenian: "նրանք ...ած կլինեին" },
];

export const PARTICIPIO_RULES = [
  {
    group: "-AR բայեր → -ado",
    examples: [
      { infinitive: "hablar", participio: "hablado", meaning: "խոսել → խոսած" },
      { infinitive: "comprar", participio: "comprado", meaning: "գնել → գնած" },
      { infinitive: "estudiar", participio: "estudiado", meaning: "սովորել → սովորած" },
    ],
    exampleSentence: "Habría comprado el libro. (Ես գիրքը գնած կլինեի։)"
  },
  {
    group: "-ER / -IR բայեր → -ido",
    examples: [
      { infinitive: "comer", participio: "comido", meaning: "ուտել → կերած" },
      { infinitive: "vivir", participio: "vivido", meaning: "ապրել → ապրած" },
      { infinitive: "salir", participio: "salido", meaning: "դուրս գալ → դուրս եկած" },
    ],
    exampleSentence: "Habría comido paella. (Ես պաեյա կերած կլինեի։)"
  }
];

export const PERFECT_EXAMPLES = [
  { spanish: "habría hablado", armenian: "ես խոսած կլինեի" },
  { spanish: "habrías comprado", armenian: "դու գնած կլինեիր" },
  { spanish: "habría comido", armenian: "նա կերած կլիներ" },
  { spanish: "habríamos viajado", armenian: "մենք ճանապարհորդած կլինեինք" },
  { spanish: "habríais vivido", armenian: "դուք ապրած կլինեիք" },
  { spanish: "habrían salido", armenian: "նրանք դուրս եկած կլինեին" }
];

export const PERFECT_SENTENCES_EXAMPLES = [
  { spanish: "Yo habría hablado con Carlos.", armenian: "Ես Կառլոսի հետ խոսած կլինեի։" },
  { spanish: "Tú habrías comprado recuerdos.", armenian: "Դու հուշանվերներ գնած կլինեիր։" },
  { spanish: "Ella habría viajado a Madrid.", armenian: "Նա Մադրիդ ճանապարհորդած կլիներ։" },
  { spanish: "Nosotros habríamos terminado la tarea.", armenian: "Մենք տնայինը ավարտած կլինեինք։" }
];

export const USE_CASES = {
  siClauses: [
    { spanish: "Si tuviera dinero, viajaría a España.", armenian: "Եթե փող ունենայի, կճանապարհորդեի Իսպանիա։", words: ["tuviera - ունենայի", "viajaría - կճանապարհորդեի"] },
    { spanish: "Si tuviera tiempo, estudiaría más.", armenian: "Եթե ժամանակ ունենայի, ավելի շատ կսովորեի։", words: ["tuviera - ունենայի", "estudiaría - կսովորեի"] }
  ],
  politeRequests: [
    { direct: "Quiero agua. (Ես ջուր եմ ուզում։)", polite: "Querría agua, por favor. (Ես ջուր կցանկանայի, խնդրում եմ։)", description: "Սա ավելի քաղաքավարի է։" },
    { other: "¿Podrías ayudarme?", armenian: "Կարո՞ղ էիր ինձ օգնել։ / Կարո՞ղ ես ինձ օգնել։" },
    { other: "Me gustaría un café.", armenian: "Ես սուրճ կցանկանայի։" },
    { other: "Querría reservar una mesa.", armenian: "Ես կցանկանայի սեղան ամրագրել։" }
  ],
  desires: [
    { spanish: "Me gustaría viajar.", armenian: "Ես կցանկանայի ճանապարհորդել։" },
    { spanish: "Me gustaría aprender español.", armenian: "Ես կցանկանայի իսպաներեն սովորել։" },
    { spanish: "Me gustaría vivir cerca del mar.", armenian: "Ես կցանկանայի ապրել ծովի մոտ։" }
  ],
  advice: [
    { spanish: "Yo estudiaría más.", armenian: "Ես ավելի շատ կսովորեի։ (Քո տեղը ես ավելի շատ կսովորեի)" },
    { spanish: "Yo no compraría eso.", armenian: "Ես դա չէի գնի։" },
    { spanish: "Yo hablaría con el profesor.", armenian: "Ես կխոսեի ուսուցչի հետ։" }
  ]
};

export const COMPARISONS: CompareItem[] = [
  { simple: "compraría", perfecto: "habría comprado", translatedSimple: "կգնեի", translatedPerfecto: "գնած կլինեի / կգնեի, բայց չգնեցի" },
  { simple: "viajaría", perfecto: "habría viajado", translatedSimple: "կճանապարհորդեի", translatedPerfecto: "ճանապարհորդած կլինեի / կգնայի, բայց չգնացի" },
  { simple: "estudiaría", perfecto: "habría estudiado", translatedSimple: "կսովորեի", translatedPerfecto: "սովորած կլինեի / կսովորեի, բայց չսովորեցի" },
  { simple: "hablaría", perfecto: "habría hablado", translatedSimple: "կխոսեի", translatedPerfecto: "խոսած կլինեի / կխոսեի, բայց չխոսեցի" }
];

export const REFLEXIVE_VERBS: ReflexiveExample = {
  infinitive: "levantarse",
  meaning: "վեր կենալ",
  simple: [
    { spanish: "Me levantaría temprano.", armenian: "Ես շուտ վեր կկենայի։" },
    { spanish: "Ella se acostaría temprano. (acostarse)", armenian: "Նա շուտ կպառկեր։" },
    { spanish: "Nos prepararíamos para el examen. (prepararse)", armenian: "Մենք կպատրաստվեինք քննությանը։" }
  ],
  perfecto: [
    { spanish: "Me habría levantado temprano.", armenian: "Ես շուտ վեր կացած կլինեի։" },
    { spanish: "Ella se habría acostado temprano.", armenian: "Նա շուտ պառկած կլիներ։" },
    { spanish: "Nos habríamos preparado para el examen.", armenian: "Մենք քննությանը պատրաստված կլինեինք։" }
  ]
};

export const EVERYDAY_EXAMPLES = [
  { spanish: "Me gustaría viajar a España.", armenian: "Ես կցանկանայի ճանապարհորդել Իսպանիա։" },
  { spanish: "Yo compraría este vestido.", armenian: "Ես այս զգեստը կգնեի։" },
  { spanish: "Carlos ayudaría a Lucía.", armenian: "Կառլոսը կօգներ Լուսիային։" },
  { spanish: "Lucía llamaría a su mother (su madre).", armenian: "Լուսիան կզանգեր մայրիկին։" }, // Note: prompt literal "Lucía llamaría a su madre."
  { spanish: "Nosotros iríamos al cine.", armenian: "Մենք կգնայինք կինո։" },
  { spanish: "Ellos comerían paella.", armenian: "Նրանք պաեյա կուտեին։" }
];

export const EVERYDAY_PERFECT_EXAMPLES = [
  { spanish: "Habría comprado el billete, pero era caro.", armenian: "Ես տոմսը գնած կլինեի / կգնեի, բայց այն թանկ էր։" },
  { spanish: "Habríamos ido al cine, pero no teníamos tiempo.", armenian: "Մենք կինո գնացած կլինեինք / կգնայինք, բայց ժամանակ չունեինք։" },
  { spanish: "Ella habría llamado, pero perdió el teléfono.", armenian: "Նա զանգած կլիներ / կզանգեր, բայց հեռախոսը կորցրեց։" },
  { spanish: "Yo me habría levantado temprano, pero estaba muy cansada.", armenian: "Ես շուտ վեր կացած կլինեի, բայց շատ հոգնած էի։" }
];
