import { useState, useCallback } from 'react';
import { Dices, CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const CLASSIFICATION_QUESTIONS = [
  {
    prompt: 'Klasyfikacja funkcjonalna mechanizmów (zapoczątkowana przez Reuleaux w 1875 r., np. Rys. 30: cierne, zębate, cięgnowe, krzywkowe, dźwigniowe, śrubowe, klinowe) nie jest w pełni zadowalająca naukowo.',
    ask: 'Który zestaw wymienia wszystkie trzy kryteria klasyfikacji naukowej, których ona NIE spełnia?',
    options: [
      'Podział według jednej zasady, kryterium wyłączności, kryterium zupełności',
      'Kryterium jednobieżności, kryterium sztywności, kryterium równowagi',
      'Kryterium płaskości, kryterium liczby członów, kryterium braku tarcia',
      'Kryterium ruchliwości zupełnej, jednorodności i braku więzów biernych',
    ],
    correctIndex: 0,
    explanation:
      'Zgodnie z podręcznikiem (str. 29) klasyfikacja funkcjonalna nie spełnia kryterium podziału według jednej zasady, kryterium wyłączności oraz kryterium zupełności — przez co zawodzi dla układów złożonych i nie porządkuje metod analizy.',
    explanationMath: null,
  },
  {
    prompt: 'W klasyfikacji strukturalnej Assura–Artobolewskiego wszystkie mechanizmy dzieli się w pierwszej kolejności na 6 rodzin (od 0 do 5, Rys. 31–32).',
    ask: 'Do której rodziny należą płaskie mechanizmy dźwigniowe (np. płaski czworobok przegubowy z Rys. 32d) i dlaczego?',
    options: [
      'Do rodziny 0 — bo wszystkie człony leżą w jednej płaszczyźnie bez ograniczeń',
      'Do rodziny 1 — bo odebrano jeden ruch prostopadły do płaszczyzny',
      'Do rodziny 3 — bo wszystkim członom odebrano generalnie 3 wspólne stopnie swobody',
      'Do rodziny 5 — bo pojedynczy napęd ma tylko 1 stopień swobody',
    ],
    correctIndex: 2,
    explanation:
      'Numer rodziny w klasyfikacji Artobolewskiego oznacza liczbę ogólnych więzów (odebranych wspólnych stopni swobody). Swobodny człon w 3D ma 6 DOF, a w ruchu płaskim tylko 3 DOF, więc odebrano generalnie 3 stopnie swobody → rodzina 3.',
    explanationMath: '6 - 3 = 3\\; \\text{więzy ogólne} \\implies \\text{Rodzina } 3',
  },
  {
    prompt: 'Spójrz na mechanizm reprezentujący rodzinę 1 (Rys. 32b na str. 31).',
    ask: 'Co fizycznie wyróżnia mechanizmy należące do rodziny 1?',
    options: [
      'Mają dokładnie 1 człon czynny (W = 1)',
      'Wszystkie ich człony nie mogą korzystać z jednego (tego samego) stopnia swobody',
      'Zawierają wyłącznie pary kinematyczne I klasy',
      'Mogą wykonywać wyłącznie jeden wspólny obrót wokół osi stałej',
    ],
    correctIndex: 1,
    explanation:
      'Rodzina 1 oznacza 1 ogólny więz wspólny dla wszystkich członów (pozostaje 5 stopni swobody). Na Rys. 32b żaden człon nie może wykonywać obrotu wokół osi prostopadłej do płaszczyzny rysunku.',
    explanationMath: '\\text{Rodzina } 1 \\iff 1\\; \\text{ogólny więz}\\; (6 - 1 = 5\\; \\text{dostępnych DOF})',
  },
  {
    prompt: 'W praktyce analizy kinematycznej podręcznik odwołuje się do prostego podziału mechanizmów na dwie grupy: (a) z parami niższymi oraz (b) z parami wyższymi.',
    ask: 'Które z poniższych par przykładów są przyporządkowane poprawnie?',
    options: [
      '(a) krzywkowe i zębate; (b) dźwigniowe',
      '(a) dźwigniowe; (b) krzywkowe i zębate',
      '(a) zębate i śrubowe; (b) wyłącznie cierne',
      '(a) tylko przestrzenne (rodzina 0); (b) tylko płaskie (rodzina 3)',
    ],
    correctIndex: 1,
    explanation:
      'Do grupy z parami niższymi należą popularne mechanizmy dźwigniowe (styk powierzchniowy w przegubach i prowadnicach), a typowymi przedstawicielami grupy z parami wyższymi są mechanizmy krzywkowe i zębate.',
    explanationMath: null,
  },
  {
    prompt: 'Autor na końcu opisu klasyfikacji strukturalnej (str. 34) zwraca uwagę na jej istotne ograniczenie merytoryczne.',
    ask: 'Jakiej grupy mechanizmów dotyczy przedstawiona klasyfikacja strukturalna Assura–Artobolewskiego?',
    options: [
      'Wyłącznie mechanizmów dźwigniowych',
      'Wyłącznie mechanizmów zębatych i krzywkowych',
      'Wszystkich maszyn energetycznych i układów hydraulicznych bez wyjątku',
      'Wyłącznie mechanizmów przestrzennych z rodziny 0',
    ],
    correctIndex: 0,
    explanation:
      'Mimo dużego znaczenia metodologicznego (uogólnienie analizy i syntezy), autor wyraźnie uprzedza, że klasyfikacja strukturalna dotyczy wyłącznie mechanizmów dźwigniowych, a jej zasady wciąż budzą wiele wątpliwości merytorycznych.',
    explanationMath: null,
  },
];

const CLASS_QUESTIONS = [
  {
    prompt: 'Płaski mechanizm kruszarki do skał z Rys. 36a (4-członowy czworobok przegubowy): po odłączeniu korby czynnej (2) z podstawą (1) pozostaje dwuczłon (3–4) z trzema parami obrotowymi.',
    ask: 'Do której klasy należy mechanizm kruszarki i jak nazywa się wydzielony człon czynny (2) na podstawie (1)?',
    options: [
      'Mechanizm I klasy; korba czynna to grupa 0 klasy',
      'Mechanizm II klasy; człon czynny z podstawą stanowi tzw. mechanizm I klasy',
      'Mechanizm III klasy; człon czynny to grupa II klasy',
      'Mechanizm IV klasy, bo ma łącznie 4 człony',
    ],
    correctIndex: 1,
    explanation:
      'Człon czynny (2) z podstawą (1) stanowi mechanizm I klasy, a pozostały dwuczłon (3–4) to grupa Assura II klasy pierwszej postaci (k = 2, p₁ = 3). O klasie całego mechanizmu decyduje najwyższa klasa grupy → II klasa.',
    explanationMath: 'k = 2,\\; p_1 = 3 \\implies 3k = 2p_1 = 6 \\implies \\text{Mechanizm II klasy}',
  },
  {
    prompt: 'Płaski mechanizm nożyc do cięcia blachy z Rys. 37a (6 członów): po odłączeniu korby czynnej (2) pozostają cztery człony (3, 4, 5, 6) z centralnym członem trójwęzłowym (4), których nie da się rozbić na dwuczłony.',
    ask: 'Do której klasy należy ten mechanizm nożyc?',
    options: [
      'Do II klasy — bo ma tylko jeden napęd',
      'Do III klasy — decyduje nierozkładalna czteroczłonowa grupa Assura (k = 4, p₁ = 6)',
      'Do IV klasy — bo po odłączeniu korby zostają 4 człony',
      'Do VI klasy — bo cały mechanizm ma 6 członów',
    ],
    correctIndex: 1,
    explanation:
      'Pozostałe 4 człony (3, 4, 5, 6) z 6 parami I klasy tworzą nierozkładalną grupę Assura III klasy (Rys. 37c). Ponieważ najwyższa klasa grupy to III, cały mechanizm nożyc należy do III klasy.',
    explanationMath: 'k = 4,\\; p_1 = 6 \\implies 3 \\cdot 4 = 2 \\cdot 6 = 12 \\implies \\text{Mechanizm III klasy}',
  },
  {
    prompt: 'Płaski mechanizm 6-członowy składa się z podstawy (1), korby czynnej (2) oraz dwóch szeregowo dołączonych dwuczłonów: (3–4) i (5–6), z których każdy spełnia k = 2, p₁ = 3.',
    ask: 'Do jakiej klasy należy ten 6-członowy mechanizm?',
    options: [
      'Do II klasy — bo najwyższa klasa pojedynczej wydzielonej grupy wynosi II',
      'Do III klasy — bo łącznie poza korbą są 4 człony',
      'Do IV klasy — bo sumujemy klasy dwóch grup (II + II = IV)',
      'Do I klasy — bo ma 1 stopień swobody',
    ],
    correctIndex: 0,
    explanation:
      'Klasy grup Assura NIE sumują się! O klasie mechanizmu decyduje najwyższa klasa pojedynczej nierozkładalnej grupy. Skoro mechanizm rozpada się na dwie grupy II klasy, należy do II klasy.',
    explanationMath: '\\max(\\text{II},\\; \\text{II}) = \\text{II} \\implies \\text{Mechanizm II klasy}',
  },
  {
    prompt: 'Złożony mechanizm dźwigniowy po odłączeniu dwóch członów czynnych rozłożył się na: dwie grupy II klasy oraz jedną nierozkładalną grupę III klasy.',
    ask: 'Jaka jest klasa całego tego mechanizmu?',
    options: [
      'Klasa II (bo grup II klasy jest najwięcej)',
      'Klasa III (decyduje najwyższa klasa występującej grupy Assura)',
      'Klasa VII (suma klas: 2 + 2 + 3)',
      'Nie da się określić, bo są dwa człony czynne',
    ],
    correctIndex: 1,
    explanation:
      'Z definicji (str. 30): w ramach rodziny o klasie mechanizmu decyduje zawsze najwyższa klasa grupy Assura występującej w mechanizmie — tutaj max(II, II, III) = III.',
    explanationMath: '\\max(\\text{II},\\; \\text{II},\\; \\text{III}) = \\text{III}',
  },
  {
    prompt: 'Spójrz na sześć postaci kinematycznych dwuczłonowej grupy II klasy na Rys. 34b (str. 32). Wariant 6 (trzy pary postępowe P–P–P) został narysowany linią przerywaną.',
    ask: 'Dlaczego wariant z trzema parami postępowymi (P–P–P) nie tworzy poprawnej płaskiej grupy Assura?',
    options: [
      'Bo nie spełnia równania 3k = 2p₁',
      'Bo ma za mało członów (k = 1)',
      'Bo w płaszczyźnie 3 pary postępowe dublują blokadę obrotu (więz bierny), więc po podłączeniu do podstawy układ nie jest sztywny',
      'Bo pary postępowe należą do II klasy par kinematycznych',
    ],
    correctIndex: 2,
    explanation:
      'Formalnie 3·2 − 2·3 = 0, lecz trzy pary postępowe w płaszczyźnie nie odbierają niezależnie trzech stopni swobody (żadna nie dopuszcza obrotu, co daje 1 więz bierny Rb = 1 i ruchliwość rzeczywistą Wrz = 1).',
    explanationMath: 'W = 3 \\cdot 2 - 2 \\cdot 3 = 0,\\quad R_b = 1 \\implies W_{\\text{rz}} = 1 \\neq 0',
  },
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion(filter) {
  let category = filter;
  if (filter === 'all') {
    const roll = Math.random();
    category = roll < 0.34 ? 'families' : roll < 0.68 ? 'assur-math' : 'class';
  }

  if (category === 'families') {
    const q = CLASSIFICATION_QUESTIONS[randInt(0, CLASSIFICATION_QUESTIONS.length - 1)];
    return {
      kind: 'choice',
      badge: 'Rodziny i klasyfikacje',
      prompt: q.prompt,
      ask: q.ask,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationText: q.explanation,
      explanationMath: q.explanationMath,
    };
  }

  if (category === 'class') {
    const q = CLASS_QUESTIONS[randInt(0, CLASS_QUESTIONS.length - 1)];
    return {
      kind: 'choice',
      badge: 'Klasa mechanizmu i grupy Assura',
      prompt: q.prompt,
      ask: q.ask,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationText: q.explanation,
      explanationMath: q.explanationMath,
    };
  }

  // Dynamiczny generator zadań z równania strukturalnego grup Assura (12) i (13)
  const subtype = randInt(0, 2);

  if (subtype === 0) {
    // Dane k (parzyste), p2 = 0 -> wyznacz p1 z 3k = 2p1
    const mult = randInt(1, 4); // k = 2, 4, 6, 8
    const k = 2 * mult;
    const p1 = 3 * mult;
    return {
      kind: 'numeric',
      inputLabel: 'p₁ =',
      badge: 'Równanie Assura · 3k = 2p₁',
      prompt: `Rozpatrujemy płaską grupę Assura złożoną z k = ${k} członów połączonych wyłącznie parami kinematycznymi I klasy (p₂ = 0).`,
      ask: 'Ile łącznie par kinematycznych I klasy (p₁ — wewnętrznych i zewnętrznych) musi mieć ta grupa, aby po podłączeniu do podstawy była sztywna?',
      correctAnswer: p1,
      explanationText: `Z równania (13) dla płaskiej grupy Assura z parami I klasy mamy 3k = 2p₁, skąd p₁ = 3k / 2. Dla k = ${k} daje to p₁ = ${p1}.`,
      explanationMath: `3 \\cdot ${k} = 2 p_1 \\implies p_1 = \\frac{${3 * k}}{2} = ${p1}`,
    };
  }

  if (subtype === 1) {
    // Dane p1 (wielokrotność 3), p2 = 0 -> wyznacz k z 3k = 2p1
    const mult = randInt(1, 4); // p1 = 3, 6, 9, 12
    const k = 2 * mult;
    const p1 = 3 * mult;
    return {
      kind: 'numeric',
      inputLabel: 'k =',
      badge: 'Równanie Assura · 3k = 2p₁',
      prompt: `Płaska grupa Assura zawiera wyłącznie pary kinematyczne I klasy w łącznej liczbie p₁ = ${p1} (uwzględniając pary wewnętrzne i zewnętrzne).`,
      ask: 'Ile członów (k — bez podstawy) wchodzi w skład tej grupy Assura?',
      correctAnswer: k,
      explanationText: `Przekształcamy warunek (13): 3k = 2p₁ ⇒ k = 2p₁ / 3. Po podstawieniu p₁ = ${p1} otrzymujemy k = ${k} członów.`,
      explanationMath: `3k = 2 \\cdot ${p1} \\implies k = \\frac{${2 * p1}}{3} = ${k}`,
    };
  }

  // subtype === 2: Pełne równanie (12): 3k - 2p1 - p2 = 0 (z parą wyższą p2)
  const k = [1, 3, 5][randInt(0, 2)]; // nieparzyste k + p2=1 (lub p2=3) daje całkowite p1!
  const p2 = 1;
  const p1 = (3 * k - p2) / 2;
  return {
    kind: 'numeric',
    inputLabel: 'p₁ =',
    badge: 'Równanie Assura · 3k − 2p₁ − p₂ = 0',
    prompt: `Płaska grupa Assura (wzór 12) składa się z k = ${k} ${k === 1 ? 'członu' : 'członów'} i zawiera dokładnie p₂ = ${p2} parę wyższą (II klasy).`,
    ask: 'Ile par niższych I klasy (p₁) musi posiadać ta grupa, aby spełnić warunek sztywności 3k − 2p₁ − p₂ = 0?',
    correctAnswer: p1,
    explanationText: `Z pełnego równania (12): 3k − 2p₁ − p₂ = 0 wyznaczamy p₁ = (3k − p₂) / 2. Zauważ, że obecność nieparzystej liczby par II klasy pozwala na nieparzystą liczbę członów k = ${k}!`,
    explanationMath: `3 \\cdot ${k} - 2p_1 - ${p2} = 0 \\implies 2p_1 = ${3 * k - p2} \\implies p_1 = ${p1}`,
  };
}

export default function Chapter2Quiz() {
  const [filter, setFilter] = useState('all'); // 'all' | 'families' | 'assur-math' | 'class'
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
      id="widget-quiz-ch2"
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
              Generator zadań i Quiz — Rozdział 2
            </h4>
            <p className="text-xs text-slate-400">
              Trenuj podział na rodziny (0–5), równania grup Assura (12)–(13) oraz klasy mechanizmów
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
          <div className="inline-flex flex-wrap rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs gap-0.5">
            {[
              { id: 'all', label: 'Wszystkie' },
              { id: 'families', label: 'Rodziny i klasyfikacje' },
              { id: 'assur-math', label: 'Równanie Assura' },
              { id: 'class', label: 'Klasa mechanizmu' },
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

          {question.kind === 'numeric' ? (
            <form onSubmit={checkNumeric} className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold text-slate-300">
                  {question.inputLabel}
                </span>
                <input
                  type="number"
                  value={numericInput}
                  onChange={(e) => setNumericInput(e.target.value)}
                  disabled={status !== null}
                  placeholder="np. 3"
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

          {/* Feedback */}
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
                          ? `Poprawny wynik to ${question.inputLabel} ${question.correctAnswer}.`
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
