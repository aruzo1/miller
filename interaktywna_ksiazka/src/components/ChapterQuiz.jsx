import { useState, useCallback } from 'react';
import { Dices, CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const PAIR_QUESTIONS = [
  {
    prompt: 'Zawias drzwiowy lub zwykłe łożysko obrotowe wału (dozwolony wyłącznie obrót wokół jednej osi).',
    ask: 'Ile stopni swobody ma ta para i jakiej jest klasy (w konwencji Millera)?',
    options: [
      '1 stopień swobody — klasa I wg Millera (5 więzów / kl. V wg Artobolewskiego)',
      '2 stopnie swobody — klasa II wg Millera (4 więzy / kl. IV wg Artobolewskiego)',
      '3 stopnie swobody — klasa III wg Millera (3 więzy / kl. III wg Artobolewskiego)',
      '5 stopni swobody — klasa V wg Millera (1 więz / kl. I wg Artobolewskiego)',
    ],
    correctIndex: 0,
    explanation:
      'Para obrotowa pozwala wyłącznie na jeden obrót wokół osi i odbiera 5 stopni swobody. Według konwencji Millera (klasa = liczba posiadanych stopni swobody) jest to klasa I (a według Artobolewskiego: klasa V).',
    explanationMath: 'R_z \\implies \\text{DOF} = 1,\\quad \\text{więzy} = 6 - 1 = 5',
  },
  {
    prompt: 'Śruba pociągowa tokarki współpracująca z nakrętką (obrót wymusza ściśle określony przesuw osiowy).',
    ask: 'Ile stopni swobody ma para śrubowa i do jakiej klasy należy (wg Millera)?',
    options: [
      '2 stopnie swobody — klasa II (bo jednocześnie się obraca i przesuwa)',
      '1 stopień swobody — klasa I, zapis (TxRx), bo ruchy są sprzężone funkcyjnie',
      '3 stopnie swobody — klasa III',
      '0 stopni swobody — układ sztywny',
    ],
    correctIndex: 1,
    explanation:
      'Choć śruba wykonuje jednocześnie obrót i przesuw, oba ruchy są jednoznacznie powiązane skokiem gwintu. Cały ruch opisuje jedna zmienna niezależna, więc para ma 1 stopień swobody (klasa I wg Millera).',
    explanationMath: 'T_x = f(R_x) \\implies (T_x R_x),\\quad \\text{DOF} = 1',
  },
  {
    prompt: 'Okrągły wałek umieszczony w gładkiej tulei (bez pierścieni osadczych ani wpustu) — może się obracać i przesuwać wzdłuż osi.',
    ask: 'Wskaż liczbę stopni swobody i klasę tej pary walcowej:',
    options: [
      '1 stopień swobody — klasa I wg Millera',
      '2 stopnie swobody — klasa II wg Millera (4 więzy / kl. IV wg Artobolewskiego)',
      '3 stopnie swobody — klasa III wg Millera',
      '4 stopnie swobody — klasa IV wg Millera',
    ],
    correctIndex: 1,
    explanation:
      'Para walcowa dopuszcza 2 niezależne ruchy (przesuw i obrót wzdłuż tej samej osi), czyli odbiera 4 więzy. W konwencji Millera to klasa II (w konwencji Artobolewskiego: klasa IV).',
    explanationMath: 'T_x,\\, R_x \\implies \\text{DOF} = 2,\\quad \\text{więzy} = 6 - 2 = 4',
  },
  {
    prompt: 'Sworzeń kulowy wahacza samochodowego (kula osadzona w czaszy kulistej, jak na Rys. 7a).',
    ask: 'Jakiej klasy jest przegub kulisty i czy jest to para niższa czy wyższa?',
    options: [
      'Klasa III (3 stopnie swobody: Rx, Ry, Rz), para niższa (styk powierzchniowy)',
      'Klasa III (3 stopnie swobody), para wyższa (styk punktowy)',
      'Klasa II (2 stopnie swobody), para niższa',
      'Klasa V (5 stopni swobody), para wyższa',
    ],
    correctIndex: 0,
    explanation:
      'Przegub kulisty blokuje wszystkie 3 przesuwy i pozwala na 3 obroty — ma więc 3 stopnie swobody (klasa III w obu konwencjach!). Ponieważ kula styka się z czaszą całą powierzchnią sferyczną, jest to para niższa.',
    explanationMath: 'R_x,\\, R_y,\\, R_z \\implies \\text{DOF} = 3,\\quad \\text{więzy} = 6 - 3 = 3',
  },
  {
    prompt: 'Przegub kulisty z palcem (kołkiem) prowadzonym w rowku czaszy, blokującym obrót wokół osi trzonu.',
    ask: 'Ile stopni swobody pozostawia para kulista z palcem?',
    options: [
      '1 stopień swobody (klasa I wg Millera / kl. V wg Artobolewskiego)',
      '2 stopnie swobody (klasa II wg Millera / kl. IV wg Artobolewskiego)',
      '3 stopnie swobody (klasa III)',
      '4 stopnie swobody (klasa IV wg Millera / kl. II wg Artobolewskiego)',
    ],
    correctIndex: 1,
    explanation:
      'Zwykły przegub kulisty ma 3 stopnie swobody. Dodanie palca odbiera 1 obrót, pozostawiając 2 stopnie swobody (4 odebrane więzy).',
    explanationMath: 'R_x,\\, R_y \\implies \\text{DOF} = 2,\\quad \\text{więzy} = 6 - 2 = 4',
  },
  {
    prompt: 'Kulista końcówka popychacza stykająca się w jednym punkcie z płaską tarczą (jak na Rys. 7c).',
    ask: 'Ile stopni swobody ma ta para wyższa?',
    options: [
      '1 stopień swobody (odebrane 5 więzów)',
      '3 stopnie swobody (odebrane 3 więzy)',
      '4 stopnie swobody (odebrane 2 więzy)',
      '5 stopni swobody (odebrany tylko 1 więz — klasa V wg Millera / kl. I wg Artobolewskiego)',
    ],
    correctIndex: 3,
    explanation:
      'Styk punktowy kuli z płaszczyzną blokuje tylko przesuw w głąb płaszczyzny. Pozostaje 5 stopni swobody i tylko 1 odebrany więz.',
    explanationMath: 'T_x,\\, T_y,\\, R_x,\\, R_y,\\, R_z \\implies \\text{DOF} = 5,\\quad \\text{więzy} = 1',
  },
];

const NAMED_MECHANISMS = [
  {
    prompt: 'Płaski czworobok przegubowy (3 człony ruchome + podstawa, 4 przeguby obrotowe).',
    answer: 1,
    mathSteps: 'W = 3 \\cdot 3 - 2 \\cdot 4 - 0 = 9 - 8 = 1',
    note: 'Klasyczny mechanizm o 1 stopniu swobody (jednobieżny przy 1 napędzie).',
  },
  {
    prompt: 'Płaski pięciobok przegubowy (4 człony ruchome + podstawa, 5 przegubów obrotowych).',
    answer: 2,
    mathSteps: 'W = 3 \\cdot 4 - 2 \\cdot 5 - 0 = 12 - 10 = 2',
    note: 'Wymaga 2 niezależnych napędów, aby stać się układem jednobieżnym.',
  },
  {
    prompt: 'Płaski mechanizm jarzmowo-krzywkowy z Rys. 20 (4 człony ruchome + podstawa, 5 par o 1 DOF oraz 1 para wyższa krzywkowa o 2 DOF).',
    answer: 1,
    mathSteps: 'W = 3 \\cdot 4 - 2 \\cdot 5 - 1 \\cdot 1 = 12 - 10 - 1 = 1',
    note: 'Jednobieżny mechanizm krzywkowy napędzany krzywką (2).',
  },
  {
    prompt: 'Płaski mechanizm krzywkowy z rolką z Rys. 22a (3 człony ruchome + podstawa, 3 pary obrotowe i 1 para wyższa krzywkowa). Oblicz formalną ruchliwość W ze wzoru.',
    answer: 2,
    mathSteps: 'W = 3 \\cdot 3 - 2 \\cdot 3 - 1 \\cdot 1 = 9 - 6 - 1 = 2',
    note: 'Wzór daje W = 2, ponieważ wykrywa 1 stopień ruchliwości lokalnej krążka (W_L = 1) oprócz ruchliwości użytecznej W_w = 1.',
  },
  {
    prompt: 'Przestrzenny układ klinowy z Rys. 29a (2 kliny ruchome + korpus, 2 prowadnice pryzmatyczne po 5 więzów oraz 1 styk płaski po 3 więzy).',
    answer: -1,
    mathSteps: 'W = 6 \\cdot 2 - 5 \\cdot 2 - 3 \\cdot 1 = 12 - 10 - 3 = -1',
    note: 'Układ przesztywniony z więzami biernymi (R_b = 2 przy W_rz = 1).',
  },
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion(filter) {
  let category = filter;
  if (filter === 'all') {
    const roll = Math.random();
    category = roll < 0.45 ? 'mobility-random' : roll < 0.65 ? 'mobility-named' : 'pair';
  } else if (filter === 'mobility') {
    category = Math.random() < 0.7 ? 'mobility-random' : 'mobility-named';
  }

  if (category === 'pair') {
    const q = PAIR_QUESTIONS[randInt(0, PAIR_QUESTIONS.length - 1)];
    return {
      kind: 'choice',
      badge: 'Klasy par kinematycznych',
      prompt: q.prompt,
      ask: q.ask,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationText: q.explanation,
      explanationMath: q.explanationMath || null,
    };
  }

  if (category === 'mobility-named') {
    const m = NAMED_MECHANISMS[randInt(0, NAMED_MECHANISMS.length - 1)];
    return {
      kind: 'numeric',
      badge: 'Ruchliwość W — przykład z książki',
      prompt: m.prompt,
      ask: 'Oblicz ruchliwość W tego układu (wpisz liczbę całkowitą):',
      correctAnswer: m.answer,
      explanationText: m.note,
      explanationMath: m.mathSteps,
    };
  }

  // Losowy generator 2D lub 3D
  const is3D = Math.random() < 0.35;
  if (!is3D) {
    const nMov = randInt(2, 6);
    const pHigher = randInt(0, 2);
    // Dobierz pLower tak, zeby W bylo sensowne (-1..3)
    const targetW = randInt(-1, 3);
    const rawLower = Math.round((3 * nMov - pHigher - targetW) / 2);
    const pLower = Math.max(1, rawLower);
    const W = 3 * nMov - 2 * pLower - pHigher;

    return {
      kind: 'numeric',
      badge: 'Ruchliwość W — mechanizm płaski (2D)',
      prompt: `Dany jest płaski układ kinematyczny złożony z ${nMov} członów ruchomych (czyli ${nMov + 1} łącznie z podstawą), ${pLower} par klasy I wg Millera (5 więzów / p₅) oraz ${pHigher} par klasy II wg Millera (4 więzy / p₄).`,
      ask: 'Oblicz ruchliwość W (wpisz liczbę całkowitą):',
      correctAnswer: W,
      explanationText:
        W === 1
          ? 'Podstawiamy do wzoru płaskiego: układ ma 1 stopień swobody (jednobieżny przy 1 napędzie).'
          : W > 1
            ? `Układ ma ${W} stopni swobody (wymaga ${W} napędów do jednobieżności).`
            : W === 0
              ? 'Wynik W = 0 oznacza kratownicę / układ sztywny (bez więzów biernych).'
              : 'Wynik ujemny oznacza układ przesztywniony (statycznie niewyznaczalny).',
      explanationMath: `W = 3 \\cdot ${nMov} - 2 \\cdot ${pLower} - 1 \\cdot ${pHigher} = ${3 * nMov} - ${2 * pLower} - ${pHigher} = ${W}`,
    };
  } else {
    const nMov = randInt(3, 5);
    const p5 = randInt(1, 3); // 5 więzów
    const p4 = randInt(0, 2); // 4 więzy
    const p3 = randInt(0, 2); // 3 więzy
    const p1 = randInt(0, 1); // 1 więz
    const W = 6 * nMov - 5 * p5 - 4 * p4 - 3 * p3 - 1 * p1;

    return {
      kind: 'numeric',
      badge: 'Ruchliwość W — mechanizm przestrzenny (3D)',
      prompt: `Dany jest przestrzenny układ kinematyczny: ${nMov} człony ruchome (${nMov + 1} z podstawą), pary o 5 więzach (kl. I Millera): ${p5}, pary o 4 więzach (kl. II): ${p4}, pary o 3 więzach (kl. III): ${p3}, pary o 1 więzie (kl. V): ${p1}.`,
      ask: 'Oblicz ruchliwość W ze wzoru przestrzennego:',
      correctAnswer: W,
      explanationText:
        'Każdy człon ruchomy w 3D wnosi 6 stopni swobody, a od tego odejmujemy sumę więzów wszystkich par:',
      explanationMath: `W = 6 \\cdot ${nMov} - 5 \\cdot ${p5} - 4 \\cdot ${p4} - 3 \\cdot ${p3} - 1 \\cdot ${p1} = ${6 * nMov} - ${5 * p5 + 4 * p4 + 3 * p3 + p1} = ${W}`,
    };
  }
}

export default function ChapterQuiz() {
  const [filter, setFilter] = useState('all'); // 'all' | 'mobility' | 'pair'
  const [question, setQuestion] = useState(() => generateQuestion('all'));
  const [numericInput, setNumericInput] = useState('');
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [status, setStatus] = useState(null); // null | 'correct' | 'wrong'
  const [score, setScore] = useState({ correct: 0, total: 0, streak: 0 });

  const nextQuestion = useCallback(
    (nextFilter = filter) => {
      setQuestion(generateQuestion(nextFilter));
      setNumericInput('');
      setSelectedChoice(null);
      setStatus(null);
    },
    [filter]
  );

  const handleFilterChange = (newFilter) => {
    setFilter(newFilter);
    nextQuestion(newFilter);
  };

  const checkNumeric = (e) => {
    e.preventDefault();
    if (status !== null || numericInput.trim() === '') return;
    const parsed = Number(numericInput.trim());
    if (Number.isNaN(parsed)) return;
    const ok = parsed === question.correctAnswer;
    setStatus(ok ? 'correct' : 'wrong');
    setScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
      streak: ok ? s.streak + 1 : 0,
    }));
  };

  const checkChoice = (idx) => {
    if (status !== null) return;
    setSelectedChoice(idx);
    const ok = idx === question.correctIndex;
    setStatus(ok ? 'correct' : 'wrong');
    setScore((s) => ({
      correct: s.correct + (ok ? 1 : 0),
      total: s.total + 1,
      streak: ok ? s.streak + 1 : 0,
    }));
  };

  const accuracy = score.total > 0 ? Math.round((score.correct / score.total) * 100) : 0;

  return (
    <section
      id="widget-quiz"
      className="my-10 scroll-mt-20 rounded-2xl border border-emerald-500/30 bg-slate-900/85 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <Dices className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Generator zadań i Quiz — Rozdział 1
            </h4>
            <p className="text-xs text-slate-400">
              Losuj parametry układów lub klasy par i sprawdź się przed kolokwium
            </p>
          </div>
        </div>

        {/* Score counter */}
        <div className="flex items-center gap-2 text-xs">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            <span className="text-slate-400">Wynik:</span>
            <span className="font-mono font-bold text-white">
              {score.correct}/{score.total}
            </span>
            {score.total > 0 && (
              <span className="text-emerald-400 font-mono">({accuracy}%)</span>
            )}
          </div>
          {score.streak >= 2 && (
            <span className="px-2 py-1 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 font-mono font-semibold">
              Seria: {score.streak}
            </span>
          )}
          <button
            type="button"
            onClick={() => setScore({ correct: 0, total: 0, streak: 0 })}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
            title="Wyzeruj wynik"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-5 space-y-4">
        {/* Category Filter */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            {[
              { id: 'all', label: 'Wszystkie' },
              { id: 'mobility', label: 'Oblicz ruchliwość W' },
              { id: 'pair', label: 'Wskaż klasę pary' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleFilterChange(tab.id)}
                className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                  filter === tab.id
                    ? 'bg-emerald-500/20 text-emerald-300 font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-slate-800 text-sky-300 border border-slate-700">
            {question.badge}
          </span>
        </div>

        {/* Question Card */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-5 space-y-4">
          <div className="space-y-2">
            <p className="text-sm sm:text-[15px] text-slate-100 leading-relaxed font-medium">
              {question.prompt}
            </p>
            <p className="text-xs text-sky-300 font-semibold">{question.ask}</p>
          </div>

          {/* Numeric Input Mode */}
          {question.kind === 'numeric' ? (
            <form onSubmit={checkNumeric} className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-slate-300">W =</span>
                <input
                  type="number"
                  value={numericInput}
                  onChange={(e) => setNumericInput(e.target.value)}
                  disabled={status !== null}
                  placeholder="np. 1"
                  className="w-28 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-sky-500 focus:outline-none text-white font-mono text-sm disabled:opacity-60"
                />
              </div>
              <button
                type="submit"
                disabled={status !== null || numericInput.trim() === ''}
                className="px-4 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-xs transition-colors cursor-pointer"
              >
                Sprawdź odpowiedź
              </button>
            </form>
          ) : (
            /* Multiple Choice Mode */
            <div className="grid grid-cols-1 gap-2">
              {question.options.map((opt, idx) => {
                let btnStyle =
                  'bg-slate-900/90 border-slate-800 hover:border-sky-500/60 hover:bg-slate-900 text-slate-200';
                if (status !== null) {
                  if (idx === question.correctIndex) {
                    btnStyle = 'bg-emerald-500/15 border-emerald-500/60 text-emerald-200 font-medium';
                  } else if (idx === selectedChoice) {
                    btnStyle = 'bg-rose-500/15 border-rose-500/60 text-rose-200';
                  } else {
                    btnStyle = 'bg-slate-950 border-slate-800/60 text-slate-500';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={status !== null}
                    onClick={() => checkChoice(idx)}
                    className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default ${btnStyle}`}
                  >
                    <span className="font-mono text-xs opacity-60 mr-2">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* Feedback & Step-by-step explanation */}
          {status !== null && (
            <div
              className={`rounded-xl border p-4 space-y-2.5 ${
                status === 'correct'
                  ? 'bg-emerald-950/35 border-emerald-500/40'
                  : 'bg-rose-950/35 border-rose-500/40'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold">
                  {status === 'correct' ? (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      <span className="text-emerald-300">Dobrze! Poprawna odpowiedź.</span>
                    </>
                  ) : (
                    <>
                      <XCircle className="w-5 h-5 text-rose-400" />
                      <span className="text-rose-300">
                        Błąd.{' '}
                        {question.kind === 'numeric'
                          ? `Poprawny wynik to W = ${question.correctAnswer}.`
                          : 'Sprawdź poprawne wyjaśnienie poniżej:'}
                      </span>
                    </>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => nextQuestion()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer shrink-0"
                >
                  <span>Następne zadanie</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                {question.explanationText}
              </p>

              {question.explanationMath && (
                <div className="rounded-lg bg-slate-950/80 border border-slate-800 px-3 py-2 text-center text-sm">
                  <KatexMath math={question.explanationMath} />
                </div>
              )}
            </div>
          )}

          {status === null && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => nextQuestion()}
                className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-sky-300 transition-colors cursor-pointer"
              >
                <Dices className="w-3.5 h-3.5" />
                <span>Wylosuj inne zadanie</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
