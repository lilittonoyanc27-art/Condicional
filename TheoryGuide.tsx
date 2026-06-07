import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Sparkles, RefreshCw, AlertCircle, CheckCircle2, 
  HelpCircle, Lightbulb, ArrowLeftRight, ArrowRight, ChevronRight, Check, Play 
} from 'lucide-react';
import { 
  CONJUGATION_ENDINGS, REGULAR_VERBS_DATA, IRREGULAR_VERBS, 
  CONDITIONAL_PERFECT_HABER, PARTICIPIO_RULES, PERFECT_EXAMPLES, 
  PERFECT_SENTENCES_EXAMPLES, USE_CASES, COMPARISONS, REFLEXIVE_VERBS, 
  EVERYDAY_EXAMPLES, EVERYDAY_PERFECT_EXAMPLES 
} from './data';
import { playSound } from './utils';

export default function TheoryGuide() {
  const [activeTab, setActiveTab ] = useState<'simple' | 'perfect' | 'comparison' | 'reflexive'>('simple');
  const [interactiveInfinitive, setInteractiveInfinitive] = useState<string>('hablar');
  const [customInteractiveVerb, setCustomInteractiveVerb] = useState<string>('');
  const [customVerbType, setCustomVerbType] = useState<'ar' | 'er' | 'ir'>('ar');
  
  // Custom interactive conjugator
  const getConjugationResult = (inf: string) => {
    const verbLower = inf.trim().toLowerCase();
    if (!verbLower) return null;

    // Check if it's irregular base
    const irrMatch = IRREGULAR_VERBS.find(v => v.infinitive === verbLower);
    const stem = irrMatch ? irrMatch.base : verbLower;
    const isIrregular = !!irrMatch;

    return CONJUGATION_ENDINGS.map(endingObj => {
      const fullSpanish = isIrregular 
        ? `${stem}${endingObj.ending}`
        : `${stem}${endingObj.ending}`;

      // Rough translation to Armenian for practice
      let translation = "";
      if (verbLower === "hablar") {
        translation = `ես կխոսեի / դու կխոսեիր...`; // handled statically below
      }
      return {
        pronoun: endingObj.pronoun,
        endText: endingObj.ending,
        stemText: stem,
        fullForm: fullSpanish,
        subjectLabel: endingObj.label
      };
    });
  };

  const handleSpeakerSimulator = (text: string) => {
    playSound('click');
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'es-ES';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="theory-guide-root" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Sidebar for Navigation inside Theory */}
      <div id="theory-sidebar" className="lg:col-span-3 flex flex-row lg:flex-col gap-2 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 border-b lg:border-b-0 lg:border-r border-slate-200 pr-0 lg:pr-4">
        {[
          { id: 'simple', label: '1. Condicional Simple', desc: 'Կազմությունը և Կանոնները' },
          { id: 'perfect', label: '2. Condicional Perfecto', desc: 'Անցյալի Չիրականացածը' },
          { id: 'comparison', label: '3. Simple vs Perfecto', desc: 'Համեմատություն և Si' },
          { id: 'reflexive', label: '4. Վերադարձական բայեր', desc: 'Reflexive և Օրինակներ' },
        ].map((tab) => (
          <button
            key={tab.id}
            id={`theory-tab-${tab.id}`}
            onClick={() => { playSound('click'); setActiveTab(tab.id as any); }}
            className={`w-full text-left p-3.5 rounded-xl transition-all duration-200 cursor-pointer flex flex-col gap-1 shrink-0 ${
              activeTab === tab.id
                ? 'bg-blue-50 border-l-4 border-blue-600 text-blue-800 shadow-2xs'
                : 'hover:bg-slate-50 text-slate-600 border-l-4 border-transparent'
            }`}
          >
            <span className="font-semibold text-sm lg:text-base">{tab.label}</span>
            <span className="text-xs opacity-85 font-mono hidden sm:inline">{tab.desc}</span>
          </button>
        ))}

        {/* Custom live interactive widget in sidebar (desktop only) */}
        <div id="sidebar-conjugator-widget" className="mt-8 hidden lg:block p-4 rounded-2xl bg-slate-50 border border-slate-200">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-blue-600" />
            <h4 id="sidebar-widget-title" className="text-xs font-semibold uppercase tracking-wider text-slate-500">Արագ Խոնարհիչ</h4>
          </div>
          <p className="text-xs text-slate-500 mb-3 leading-relaxed">
            Ընտրիր կամ գրիր ցանկացած բայ՝ տեսնելու համար նրա պայմանական ձևը
          </p>
          <div className="flex flex-col gap-2">
            <select
              value={interactiveInfinitive}
              onChange={(e) => setInteractiveInfinitive(e.target.value)}
              className="w-full text-xs p-2.5 rounded-lg border border-slate-200 bg-white outline-none focus:border-blue-600 font-medium"
            >
              <option value="hablar">hablar (խոսել)</option>
              <option value="comer">comer (ուտել)</option>
              <option value="vivir">vivir (ապրել)</option>
              <option value="tener">tener (ունենալ - անկանոն)</option>
              <option value="querer">querer (ուզել - անկանոն)</option>
              <option value="hacer">hacer (անել - անկանոն)</option>
              <option value="decir">decir (ասել - անկանոն)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div id="theory-main-content" className="lg:col-span-9 space-y-6">
        <AnimatePresence mode="wait">
          {activeTab === 'simple' && (
            <motion.div
              key="simple-tab-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Introduction Card */}
              <div id="theory-intro-card" className="p-6 rounded-xl bg-blue-50/40 border border-blue-105 shadow-3xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600 text-white rounded-xl">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 id="theory-main-title" className="text-xl lg:text-2xl font-bold text-slate-900 tracking-tight mb-2">
                      Condicional Simple (Պարզ պայմանական)
                    </h2>
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      Իսպաներենում <strong>Condicional</strong> նշանակում է պայմանական եղանակ։
                      Հայերենում այն հաճախ թարգմանվում է՝ <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200">կանեի</code>, <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200">կգնայի</code>, <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200">կգնեի</code>, <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200">կսովորեի</code>, <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200">կասեի</code>:
                    </p>
                    <div className="mt-4 p-3 bg-white rounded-lg text-xs sm:text-sm border border-slate-150 text-slate-650 font-medium flex items-center gap-2">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                      Condicional Simple նշանակում է, որ գործողությունը հնարավոր կլիներ, բայց կախված է ինչ-որ պայմանից։
                    </div>
                  </div>
                </div>
              </div>

              {/* Model examples directly from Armenia source text */}
              <div id="simple-basic-examples-grid" className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 1</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-base text-slate-900">Yo viajaría a España.</h4>
                    <button onClick={() => handleSpeakerSimulator("Yo viajaría a España.")} className="p-1 px-2 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 text-xs flex items-center gap-1 cursor-pointer transition-colors border border-slate-200/55">
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 font-medium">Ես կճանապարհորդեի Իսպանիա։</p>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 2</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-base text-slate-900">Ella compraría este vestido.</h4>
                    <button onClick={() => handleSpeakerSimulator("Ella compraría este vestido.")} className="p-1 px-2 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 text-xs flex items-center gap-1 cursor-pointer transition-colors border border-slate-200/55">
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 font-medium">Նա կգներ այս զգեստը։</p>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 3</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-base text-slate-900">Nosotros estudiaríamos más.</h4>
                    <button onClick={() => handleSpeakerSimulator("Nosotros estudiaríamos más.")} className="p-1 px-2 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 hover:text-slate-800 text-xs flex items-center gap-1 cursor-pointer transition-colors border border-slate-200/55">
                      <Play className="w-3 h-3 fill-current" />
                    </button>
                  </div>
                  <p className="text-sm text-slate-600 font-medium">Մենք ավելի շատ կսովորեինք։</p>
                </div>
              </div>

              {/* Formation of Condicional Simple */}
              <div id="formation-card-simple" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900">2. Condicional Simple-ի կազմությունը</h3>
                </div>
                <p className="text-slate-605 text-sm mb-4 leading-relaxed">
                  Կազմությունը շատ հեշտ է։ Վերցնում ենք բայի ամբողջ <strong>infinitivo-ն</strong> (բուն անորոշ դերբայը՝ ավարտվող -ar, -er, -ir-ով) և ավելացնում պայմանականի վերջավորությունները։
                </p>

                {/* Grid of endings */}
                <div id="endings-grid-simple" className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-6">
                  {CONJUGATION_ENDINGS.map((item, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 hover:bg-blue-50/30 rounded-lg border border-slate-200 text-center transition-all">
                      <span className="block text-xs font-mono text-slate-400 uppercase">{item.pronoun}</span>
                      <span className="block text-lg font-bold text-blue-600 font-mono">-{item.ending}</span>
                      <span className="block text-xs text-slate-500 mt-1">{item.label}</span>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-lg bg-blue-50/40 border border-blue-150/40 text-slate-700 text-xs leading-relaxed flex items-center gap-2">
                  <span className="text-base">💡</span>
                  <span><strong>Ուշադրություն.</strong> Բոլոր վերջավորությունները ունեն հենման շեշտ <strong>(tilde)</strong> <strong>i</strong> տառի վրա՝ <strong>-ía, -ías, -ía, -íamos, -íais, -ían</strong>: Սա պարտադիր է գրավոր խոսքում։</span>
                </div>
              </div>

              {/* Classic Verb Trifolds: Hablar, Comer, Vivir */}
              <div id="regular-verbs-showcase" className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-800">3, 4, 5. Կանոնավոր բայերի խոնարհումը (hablar, comer, vivir)</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {Object.values(REGULAR_VERBS_DATA).map((verb) => (
                    <div key={verb.infinitive} id={`verb-card-${verb.infinitive}`} className="bg-white border border-slate-100 rounded-2xl shadow-xs overflow-hidden">
                      <div className="bg-slate-900 text-white p-4 flex justify-between items-center">
                        <div>
                          <h4 className="font-bold text-lg font-mono capitalize">{verb.infinitive}</h4>
                          <span className="text-xs text-slate-300 font-mono">{verb.meaning}</span>
                        </div>
                        <button 
                          onClick={() => handleSpeakerSimulator(verb.infinitive)}
                          className="p-1 px-2 text-xs bg-white/15 hover:bg-white/20 rounded-md text-white font-mono flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 text-amber-400 fill-current" /> Լսել
                        </button>
                      </div>

                      <div className="divide-y divide-slate-100 px-4 py-2">
                        {verb.conjugations.map((conj, cIdx) => (
                          <div key={cIdx} className="py-2.5 flex items-center justify-between text-xs font-mono">
                            <span className="text-slate-400 w-1/3">{conj.pronoun}</span>
                            <span 
                              onClick={() => handleSpeakerSimulator(conj.spanish)}
                              className="text-amber-700 font-bold w-1/3 tracking-wide cursor-pointer hover:underline text-left"
                            >
                              {conj.spanish}
                            </span>
                            <span className="text-slate-600 text-right w-1/3 text-[11px]">{conj.armenian}</span>
                          </div>
                        ))}
                      </div>

                      <div className="p-3 bg-slate-50 border-t border-slate-150 text-xs">
                        <span className="font-semibold text-slate-500 block mb-1">Օրինակ՝</span>
                        <p className="font-bold text-slate-800 font-mono text-[13px]">{verb.example.spanish}</p>
                        <p className="text-slate-600 mt-0.5">{verb.example.armenian}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Usage cases of Condicional Simple */}
              <div id="usage-cases-simple" className="bg-white border border-slate-100 rounded-3xl p-6">
                <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-amber-500" />
                  6. Ե՞րբ ենք օգտագործում Condicional Simple-ը
                </h3>

                <div className="space-y-6">
                  {/* Aspect 1 */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-150">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 mb-2 inline-block">Օգտագործում 1</span>
                    <h4 className="font-bold text-slate-900 mb-2">Երբ ասում ենք՝ «ես կանեի, եթե…» (Si-ով պայմաններ)</h4>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      Շատ հաճախ օգտագործվում է <strong>si (եթե)</strong> բառի հետ։
                    </p>
                    <div className="space-y-2.5">
                      {USE_CASES.siClauses.map((item, idx) => (
                        <div key={idx} className="bg-white p-3.5 rounded-xl border border-slate-200">
                          <div className="flex justify-between items-center">
                            <span className="font-mono font-bold text-slate-900">{item.spanish}</span>
                            <button onClick={() => handleSpeakerSimulator(item.spanish)} className="p-1 rounded bg-slate-50 hover:bg-slate-100 text-slate-500 cursor-pointer">
                              <Play className="w-3 h-3 fill-current" />
                            </button>
                          </div>
                          <p className="text-xs text-slate-600 mt-1">{item.armenian}</p>
                          <div className="flex gap-2 mt-2">
                            {item.words.map((w, wIdx) => (
                              <span key={wIdx} className="text-[10px] font-mono bg-amber-50 text-amber-800 px-2 py-0.5 rounded border border-amber-100/50">{w}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aspect 2 */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-150">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-900 mb-2 inline-block">Օգտագործում 2</span>
                    <h4 className="font-bold text-slate-900 mb-2">Քաղաքավարի խնդրանքի համար (Cortesía)</h4>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      Condicional Simple-ը շատ հաճախ օգտագործվում է քաղաքավարի կամ մեղմացված խոսքում։
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-red-50/50 p-3.5 rounded-xl border border-red-100 text-xs">
                        <span className="font-bold text-red-900 block mb-1">Ուղղակի (Քիչ կոպիտ)</span>
                        <p className="font-mono font-bold text-slate-800">Quiero agua.</p>
                        <p className="text-slate-600 mt-0.5">Ես ջուր եմ ուզում։ (Սա նորմալ է, բայց շատ ուղղակի է)</p>
                      </div>
                      <div className="bg-emerald-50/50 p-3.5 rounded-xl border border-emerald-100 text-xs">
                        <span className="font-bold text-emerald-900 block mb-1">Քաղաքավարի</span>
                        <p className="font-mono font-bold text-slate-800">Querría agua, por favor.</p>
                        <p className="text-slate-600 mt-0.5">Ես ջուր կցանկանայի, խնդրում եմ։ (Սա ավելի քաղաքավարի է)</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-200">
                      <span className="font-bold text-xs text-slate-500 block">Այլ քաղաքավարի օրինակներ՝</span>
                      {USE_CASES.politeRequests.filter(item => 'other' in item).map((item: any, idx) => (
                        <div key={idx} className="flex justify-between items-center py-1.5 border-b border-slate-100 last:border-b-0 text-xs">
                          <span className="font-mono font-bold text-amber-700 cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator(item.other)}>{item.other}</span>
                          <span className="text-slate-600 text-right">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aspect 3 */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-150">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-violet-100 text-violet-900 mb-2 inline-block">Օգտագործում 3</span>
                    <h4 className="font-bold text-slate-900 mb-2">Ցանկություն արտահայտելու համար (Deseos)</h4>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      Օգտագործում ենք, երբ երազում կամ խոսում ենք մեր ցանկությունների մասին։
                    </p>
                    <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-200">
                      {USE_CASES.desires.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-b-0 text-xs">
                          <span className="font-mono font-bold text-violet-700 cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator(item.spanish)}>{item.spanish}</span>
                          <span className="text-slate-600">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Aspect 4 */}
                  <div className="p-5 rounded-2xl bg-slate-50 border border-slate-150">
                    <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-900 mb-2 inline-block">Օգտագործում 4</span>
                    <h4 className="font-bold text-slate-900 mb-2">Խորհուրդ տալու համար (Consejos)</h4>
                    <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                      «Ես քո տեղը կանեի...»: Նախադասությունը թարգմանվում է նաև «Ես կանեի դա»։
                    </p>
                    <div className="space-y-2 bg-white p-4 rounded-xl border border-slate-200">
                      {USE_CASES.advice.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center py-2 border-b border-slate-100 last:border-b-0 text-xs">
                          <span className="font-mono font-bold text-orange-700 cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator(item.spanish)}>{item.spanish}</span>
                          <span className="text-slate-600">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Irregular Verbs Table */}
              <div id="irregular-verbs-simple-panel" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-slate-900">7. Condicional Simple-ի ամենակարևոր անկանոն բայերը</h3>
                  </div>
                </div>
                <p className="text-slate-600 text-sm mb-4 leading-relaxed">
                  Condicional Simple-ում որոշ բայեր ունեն նույն անկանոն հիմքը, ինչ <strong>Futuro Simple-ում (ապառնիում)</strong>: 
                  Վերջավորությունները նույնն են՝ <strong>-ía, -ías, -ía, -íamos, -íais, -ían</strong>: Բայց հիմքը փոխվում է։
                </p>

                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs font-mono border-collapse bg-white">
                    <thead>
                      <tr className="bg-slate-800 text-white select-none">
                        <th className="p-3 font-semibold text-xs tracking-wider">Infinitivo</th>
                        <th className="p-3 font-semibold text-xs tracking-wider">Condicional հիմք</th>
                        <th className="p-3 font-semibold text-xs tracking-wider">yo ձևը</th>
                        <th className="p-3 font-semibold text-xs tracking-wider">Օրինակներ և թարգմանություն</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-150">
                      {IRREGULAR_VERBS.map((verb, idx) => (
                        <tr key={idx} className="hover:bg-blue-50/20 transition-all">
                          <td className="p-3 font-bold text-slate-800">{verb.infinitive} <span className="font-normal text-[10px] text-slate-400 font-sans">({verb.translation})</span></td>
                          <td className="p-3 text-rose-600 font-bold">{verb.base}</td>
                          <td className="p-3 text-blue-600 font-bold">{verb.base}ía</td>
                          <td className="p-3 font-sans text-slate-600 text-[11px] leading-relaxed">
                            <span 
                              className="font-bold text-blue-600 font-mono text-xs block cursor-pointer hover:underline"
                              onClick={() => handleSpeakerSimulator(verb.example)}
                            >
                              {verb.example}
                            </span>
                            <span className="text-slate-500 block font-sans">{verb.exampleArmenian}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'perfect' && (
            <motion.div
              key="perfect-tab-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Introduction to Perfecto */}
              <div id="theory-intro-perfect-card" className="p-6 rounded-xl bg-blue-50/40 border border-blue-105 shadow-3xs">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-600 text-white rounded-xl">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h2 id="theory-main-title-perf" className="text-xl lg:text-2xl font-bold text-slate-900 tracking-tight mb-2">
                      8. Condicional Perfecto (Բաղադրյալ պայմանական)
                    </h2>
                    <p className="text-slate-655 leading-relaxed text-sm sm:text-base">
                      Իսպաներենում <strong>Condicional Perfecto</strong> (կամ <em>Condicional Compuesto</em>) նշանակում է՝
                      <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200 ml-1">արած կլինեի</code>, 
                      <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200 ml-1">գնացած կլինեի</code>, 
                      <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200 ml-1">գնած կլինեի</code>, 
                      <code className="bg-white px-1.5 py-0.5 rounded text-blue-600 font-mono text-sm border border-slate-200 ml-1">ասած կլինեի</code>։
                    </p>
                    <div className="mt-4 p-3 bg-white rounded-lg text-xs sm:text-sm border border-red-150 text-slate-700 font-medium">
                      ⚠️ Այն հաճախ օգտագործվում է, երբ խոսում ենք անցյալի մասին՝ <strong>մի բան կարվեի, բայց չարվեց</strong> (կորսված կամ անհնար հնարավորություն անցյալում)։
                    </div>
                  </div>
                </div>
              </div>

              {/* Essential source text examples for Perfecto */}
              <div id="perfect-basic-examples-grid" className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 1</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-sm block cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator("Habría viajado a España.")}>Habría viajado a España.</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Ես Իսպանիա գնացած կլինեի / կճանապարհորդեի, բայց չճանապարհորդեցի։</p>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 2</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-sm block cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator("Ella habría comprado el vestido.")}>Ella habría comprado el vestido.</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Նա զգեստը գնած կլիներ / կգներ, բայց չգնեց։</p>
                </div>

                <div className="p-5 bg-white border border-slate-200 rounded-xl shadow-2xs hover:shadow-xs transition-all">
                  <span className="text-xs font-mono text-slate-400 block mb-1">Օրինակ 3</span>
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="font-bold text-blue-600 font-mono text-sm block cursor-pointer hover:underline" onClick={() => handleSpeakerSimulator("Nosotros habríamos estudiado más.")}>Nosotros habríamos estudiado más.</h4>
                  </div>
                  <p className="text-xs text-slate-600 font-medium">Մենք ավելի շատ սովորած կլինեինք / կսովորեինք, բայց չսովորեցինք։</p>
                </div>
              </div>

              {/* Formation of Condicional Perfecto */}
              <div id="formation-perfect-card" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-5 h-5 text-violet-500" />
                  <h3 className="text-lg font-bold text-slate-900">9. Condicional Perfecto-ի կազմությունը</h3>
                </div>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  Կազմությունը հետևյալն է՝ <strong className="text-violet-700">haber</strong> օժանդակ բայը խոնարհում ենք <strong>Condicional Simple</strong>-ով և գումարում ենք բայի <strong>Participio (դերբայ)</strong> ձևը։
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left: Haber in Condicional Simple */}
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150">
                    <h4 className="font-bold text-slate-800 text-sm mb-3">Haber բայը Condicional Simple-ում</h4>
                    <div className="divide-y divide-slate-150 text-xs font-mono">
                      {CONDITIONAL_PERFECT_HABER.map((item, idx) => (
                        <div key={idx} className="py-2 flex justify-between items-center">
                          <span className="text-slate-400">{item.pronoun}</span>
                          <span className="text-violet-700 font-bold">{item.spanish}</span>
                          <span className="text-slate-500 text-[11px] font-sans">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: How to compose Participio */}
                  <div className="space-y-4">
                    <div className="bg-violet-50/50 p-4 rounded-2xl border border-violet-100">
                      <h4 className="font-bold text-violet-900 text-sm mb-2">10. Participio-ն ինչպես կազմել</h4>
                      <p className="text-xs text-slate-600 mb-3 leading-relaxed">
                        Բայերը բաժանվում են 2 հիմնական դասի՝ դերբայ կազմելիս.
                      </p>

                      <div className="space-y-3">
                        {PARTICIPIO_RULES.map((rule, idx) => (
                          <div key={idx} className="bg-white p-3 rounded-xl border border-violet-100 text-xs shadow-2xs">
                            <span className="font-bold text-violet-900 font-mono block mb-1">{rule.group}</span>
                            <div className="space-y-1 pl-2 border-l-2 border-violet-200">
                              {rule.examples.map((ex, eIdx) => (
                                <div key={eIdx} className="font-mono text-[11px] grid grid-cols-2">
                                  <span className="text-slate-700">{ex.infinitive} → <b className="text-amber-700">{ex.participio}</b></span>
                                  <span className="text-slate-500 font-sans text-right">{ex.meaning}</span>
                                </div>
                              ))}
                            </div>
                            <p className="text-[10px] text-slate-500 mt-2 italic font-sans">
                              Օրինակ՝ {rule.exampleSentence}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Practical illustrations and table matching exact words */}
              <div id="perfecto-grid-table" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <h3 className="text-lg font-bold text-slate-900 mb-4">11. Condicional Perfecto օրինակներով</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Perfect Examples list */}
                  <div className="divide-y divide-slate-100 font-mono text-xs border border-slate-100 rounded-2xl p-4">
                    <span className="text-xs font-sans text-slate-500 block mb-3 font-semibold">Բայի Խոնարհում (Haber + Participio)՝</span>
                    {PERFECT_EXAMPLES.map((item, idx) => (
                      <div key={idx} className="py-2.5 flex justify-between items-center">
                        <span className="text-violet-700 font-bold">{item.spanish}</span>
                        <span className="text-slate-600 font-sans text-[11px]">{item.armenian}</span>
                      </div>
                    ))}
                  </div>

                  {/* Complete Sentences list */}
                  <div className="bg-slate-50 rounded-2xl p-4 font-mono text-xs space-y-2.5">
                    <span className="text-xs font-sans text-slate-500 block mb-3 font-semibold text-slate-700">Ամբողջական նախադասություններ՝</span>
                    {PERFECT_SENTENCES_EXAMPLES.map((item, idx) => (
                      <div key={idx} className="bg-white p-3 rounded-xl border border-slate-150">
                        <div className="flex justify-between items-center">
                          <span className="font-bold text-violet-700">{item.spanish}</span>
                          <button onClick={() => handleSpeakerSimulator(item.spanish)} className="p-1 rounded bg-slate-50 hover:bg-slate-100 text-slate-400 cursor-pointer">
                            <Play className="w-3 h-3 fill-current" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-600 font-sans mt-1">{item.armenian}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'comparison' && (
            <motion.div
              key="comparison-tab-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Difference and Comparison card */}
              <div id="theory-comparison-summary-card" className="p-6 bg-white border border-slate-200 rounded-xl space-y-4 shadow-2xs">
                <div>
                  <h2 id="comparison-hdr" className="text-xl lg:text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
                    <ArrowLeftRight className="w-6 h-6 text-amber-500 animate-pulse" />
                    12, 13. Condicional Simple և Condicional Perfecto տարբերությունը
                  </h2>
                  <p className="text-slate-600 text-sm mt-2 leading-relaxed">
                    Հեշտությամբ տարբերակելու համար հիշե՛ք ժամանակային հեռանկարը.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 bg-amber-50/50 rounded-2xl border border-amber-200/40">
                    <h4 className="font-bold text-amber-900 text-sm mb-2">Condicional Simple</h4>
                    <p className="text-xs text-amber-900/80 mb-3 leading-relaxed">
                      Գործողությունը վերաբերում է <strong>ներկային կամ ապագային</strong> որպես հնարավոր բան (ցանկություն, հիպոթեթիկ հնարավորություն)։
                    </p>
                    <div className="bg-white p-3.5 rounded-xl border border-amber-200/30 font-mono text-xs">
                      <p className="font-bold text-slate-900">Compraría una casa.</p>
                      <p className="text-slate-600 mt-1 font-sans">Ես տուն կգնեի: (Այսինքն՝ եթե հիմա հնարավորություն լիներ, կգնեի)</p>
                    </div>
                  </div>

                  <div className="p-5 bg-violet-50/50 rounded-2xl border border-violet-200/40">
                    <h4 className="font-bold text-violet-900 text-sm mb-2">Condicional Perfecto</h4>
                    <p className="text-xs text-violet-900/80 mb-3 leading-relaxed">
                      Գործողությունը վերաբերում է <strong>անցյալին</strong>։ Այսինքն՝ մի բան, որ կարվեր, բայց անցյալում այդպես էլ չի արվել (չիրականացած անցյալ):
                    </p>
                    <div className="bg-white p-3.5 rounded-xl border border-violet-200/30 font-mono text-xs">
                      <p className="font-bold text-slate-900">Habría comprado una casa.</p>
                      <p className="text-slate-600 mt-1 font-sans">Ես տուն գնած կլինեի: (Այսինքն՝ անցյալում հնարավորություն կար, բայց չգնեցի)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Side by side comparison lists */}
              <div id="side-by-side-source-elements" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <h3 className="text-lg font-bold text-slate-900 mb-4">13. Շատ պարզ համեմատություն (Side-by-side)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-mono border-collapse divide-y divide-slate-100 text-left">
                    <thead>
                      <tr className="bg-slate-50 text-slate-600">
                        <th className="p-3 font-semibold">Condicional Simple</th>
                        <th className="p-3 font-semibold">Condicional Perfecto</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {COMPARISONS.map((comp, idx) => (
                        <tr key={idx} className="hover:bg-slate-50/50">
                          <td className="p-3">
                            <span className="font-bold text-amber-700 block text-sm">{comp.simple}</span>
                            <span className="text-[11px] text-slate-500 font-sans">{comp.translatedSimple}</span>
                          </td>
                          <td className="p-3">
                            <span className="font-bold text-violet-700 block text-sm">{comp.perfecto}</span>
                            <span className="text-[11px] text-slate-500 font-sans">{comp.translatedPerfecto}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Real comparisons with IF (Si) clauses */}
              <div id="si-clauses-deep-study" className="bg-white border border-slate-200 rounded-xl p-6 space-y-4 shadow-2xs">
                <h3 className="text-lg font-bold text-slate-900">14, 15. Օրինակներ si-ով (Եթե)</h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  <strong>Si (եթե)</strong> գաղափարով պայմանական նախադասությունները հեշտությամբ ցույց են տալիս ժամանակի տարբերությունը.
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Simple Condicional Case */}
                  <div className="p-5 bg-white border border-slate-200 rounded-2xl relative overflow-hidden">
                    <span className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] uppercase font-bold py-1 px-3.5 rounded-bl-xl font-mono">Present / Future</span>
                    <h4 className="font-bold text-slate-800 text-xs mb-1 uppercase font-mono tracking-wider">Condicional Simple</h4>
                    <p className="font-mono text-[13px] font-bold text-slate-950 mt-3">Si tuviera dinero, compraría un coche.</p>
                    <p className="text-slate-600 text-xs font-sans mt-1">Եթե փող ունենայի, մեքենա կգնեի։</p>
                    <p className="text-[11px] text-amber-800 italic mt-3 bg-amber-50 p-2 rounded leading-relaxed">
                      💡 <strong>Ակնարկ՝</strong> Սա հիմա կամ ապագայում հնարավոր ցանկություն է (եթե փող ունենամ, կգնեմ):
                    </p>
                  </div>

                  {/* Perfect Condicional Case */}
                  <div className="p-5 bg-white border border-slate-200 rounded-2xl relative overflow-hidden">
                    <span className="absolute top-0 right-0 bg-violet-600 text-white text-[10px] uppercase font-bold py-1 px-3.5 rounded-bl-xl font-mono">Past Unfulfilled</span>
                    <h4 className="font-bold text-slate-800 text-xs mb-1 uppercase font-mono tracking-wider">Condicional Perfecto</h4>
                    <p className="font-mono text-[13px] font-bold text-slate-950 mt-3">Si hubiera tenido dinero, habría comprado un coche.</p>
                    <p className="text-slate-600 text-xs font-sans mt-1">Եթե փող ունեցած լինեի, մեքենա գնած կլինեի / կգնեի։</p>
                    <p className="text-[11px] text-violet-800 italic mt-3 bg-violet-50 p-2 rounded leading-relaxed">
                      💡 <strong>Ակնարկ՝</strong> Սա վերաբերում է անցյալին. անցյալում փող չունեի, դրա համար մեքենա չգնեցի:
                    </p>
                  </div>
                </div>

                {/* Additional detailed example from Armenia text */}
                <div id="extra-armenian-detailed-comparison" className="p-4 bg-slate-50 rounded-2xl border border-slate-150">
                  <h4 className="font-bold text-slate-800 text-xs mb-2">Ավելի պարզ համեմատություն (Si-ով)՝</h4>
                  <div className="space-y-2.5 font-sans text-xs">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-slate-200">
                      <div>
                        <span className="font-bold text-amber-700 font-mono">Si tuviera tiempo, estudiaría español.</span>
                        <p className="text-slate-500 text-[11px]">Եթե ժամանակ ունենայի, իսպաներեն կսովորեի։</p>
                      </div>
                      <p className="text-slate-600 italic border-l-2 border-amber-300 pl-3 self-center">Սա վերաբերում է հիմա կամ ապագային։</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 bg-white p-3 rounded-xl border border-slate-200">
                      <div>
                        <span className="font-bold text-violet-700 font-mono">Si hubiera tenido tiempo, habría estudiado español.</span>
                        <p className="text-slate-500 text-[11px]">Եթե ժամանակ ունեցած լինեի, իսպաներեն սովորած կլինեի։</p>
                      </div>
                      <p className="text-slate-600 italic border-l-2 border-violet-300 pl-3 self-center">Սա վերաբերում է անցյալին. ժամանակ չունեի, դրա համար չսովորեցի։</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'reflexive' && (
            <motion.div
              key="reflexive-tab-content"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="space-y-6"
            >
              {/* Reflexive Verbs Rules with levantarse */}
              <div id="reflexive-verbs-explanation" className="bg-white border border-slate-200 rounded-xl p-6 shadow-2xs">
                <h3 className="text-lg font-bold text-slate-900 mb-2 flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-indigo-500" />
                  16. Վերադարձական բայերով Condicional-ի կիրառությունը
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  Վերադարձական բայերի հետ <strong>(pronombres reflexivos՝ me, te, se, nos, os, se)</strong> նույնպես օգտագործվում է նույն կանոնը։ Դերանունը դրվում է կապակցության դիմաց։
                </p>

                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-150 mb-4">
                  <span className="font-mono font-bold text-amber-700">{REFLEXIVE_VERBS.infinitive}</span> ({REFLEXIVE_VERBS.meaning}) բայի օրինակով.
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Simple reflexive */}
                  <div className="bg-white p-4 rounded-xl border border-slate-150">
                    <h4 className="font-bold text-amber-800 text-xs mb-3 uppercase tracking-wider font-mono">Condicional Simple</h4>
                    <div className="space-y-2 font-mono text-xs">
                      {REFLEXIVE_VERBS.simple.map((item, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-orange-50/30 border border-orange-100">
                          <span className="font-bold text-orange-950 block">{item.spanish}</span>
                          <span className="text-slate-600 font-sans text-[11px] mt-0.5 block">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Perfect reflexive */}
                  <div className="bg-white p-4 rounded-xl border border-slate-150">
                    <h4 className="font-bold text-violet-800 text-xs mb-3 uppercase tracking-wider font-mono">Condicional Perfecto</h4>
                    <div className="space-y-2 font-mono text-xs">
                      {REFLEXIVE_VERBS.perfecto.map((item, idx) => (
                        <div key={idx} className="p-2.5 rounded-lg bg-violet-50/30 border border-violet-100">
                          <span className="font-bold text-violet-950 block">{item.spanish}</span>
                          <span className="text-slate-600 font-sans text-[11px] mt-0.5 block">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Complete everyday list & summary reminder cards (17, 18, 19, 20) */}
              <div id="everyday-practical-showcase" className="bg-white border border-slate-200 rounded-xl p-6 space-y-6 shadow-2xs">
                <div>
                  <h3 id="everyday-phrases-title" className="text-lg font-bold text-slate-900 mb-1">17, 18. Ամենօրյա գործնական օրինակներ</h3>
                  <p className="text-slate-500 text-xs font-medium">Կիրառական իսպաներենի կենդանի նախադասությունների հավաքածու</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Everyday Simple */}
                  <div className="space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-amber-600 font-mono">Condicional Simple (կանեի, կգնայի...)</span>
                    <div className="divide-y divide-slate-100 bg-slate-50 p-3 rounded-2xl border border-slate-150">
                      {EVERYDAY_EXAMPLES.map((item, idx) => (
                        <div key={idx} className="py-2.5 font-mono text-xs flex justify-between items-start gap-4">
                          <span className="font-bold text-slate-900 hover:underline cursor-pointer" onClick={() => handleSpeakerSimulator(item.spanish)}>{item.spanish}</span>
                          <span className="text-slate-500 font-sans text-right text-[11px]">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Everyday Perfect */}
                  <div className="space-y-2">
                    <span className="font-bold text-xs uppercase tracking-wider text-violet-600 font-mono">Condicional Perfecto (արած կլինեի...)</span>
                    <div className="divide-y divide-slate-100 bg-slate-50 p-3 rounded-2xl border border-slate-150">
                      {EVERYDAY_PERFECT_EXAMPLES.map((item, idx) => (
                        <div key={idx} className="py-2.5 font-mono text-xs flex flex-col gap-1">
                          <div className="flex justify-between items-center">
                            <span className="font-bold text-violet-950 hover:underline cursor-pointer" onClick={() => handleSpeakerSimulator(item.spanish)}>{item.spanish}</span>
                            <button onClick={() => handleSpeakerSimulator(item.spanish)} className="p-1 rounded bg-white hover:bg-slate-200">
                              <Play className="w-2.5 h-2.5" />
                            </button>
                          </div>
                          <span className="text-slate-500 font-sans text-[11px] leading-snug">{item.armenian}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Important Memory helper Cards (19, 20) */}
                <div id="memory-flash-summaries" className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl">
                    <span className="font-bold text-xs text-orange-950 uppercase tracking-widest font-mono block mb-1">19. Կարճ հիշելու ձև</span>
                    <div className="space-y-1.5 text-xs text-orange-900 leading-relaxed font-sans">
                      <p>🔹 <strong>Condicional Simple</strong> = կանեի, կգնայի, կասեի, կուտեի</p>
                      <blockquote className="pl-3.5 border-l border-orange-400 font-mono text-[11px] text-slate-800">
                        Viajaría. (Ես կճանապարհորդեի։)
                      </blockquote>
                      <p>🔹 <strong>Condicional Perfecto</strong> = արած կլինեի / կգնայի, բայց չգնացի</p>
                      <blockquote className="pl-3.5 border-l border-orange-400 font-mono text-[11px] text-slate-800">
                        Habría viajado. (Ես ճանապարհորդած կլինեի / կճանապարհորդեի, բայց չճանապարհորդեցի։)
                      </blockquote>
                    </div>
                  </div>

                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                    <span className="font-bold text-xs text-indigo-950 uppercase tracking-widest font-mono block mb-1">20. Ամենակարևոր տարբերությունը</span>
                    <div className="space-y-2 text-xs text-indigo-900 leading-relaxed font-sans">
                      <p>
                        🟢 <strong>Compraría una casa.</strong> — Ես տուն կգնեի։ <br />
                        <span className="text-slate-500 text-[11px] italic pl-4 block">Սա ցանկություն կամ հնարավոր գործողություն է ապագայում։</span>
                      </p>
                      <p>
                        🔵 <strong>Habría comprado una casa.</strong> — Ես տուն գնած կլինեի։ <br />
                        <span className="text-slate-500 text-[11px] italic pl-4 block">Սա անցյալի չիրականացված գործողություն է (արդեն չի կարող կատարվել)։</span>
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
