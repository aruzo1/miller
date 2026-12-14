import { useState, useCallback } from 'react';
import { Dices, CheckCircle2, XCircle, Trophy, ArrowRight, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const THEORY_QUESTIONS = [
  {
    category: 'plans',
    badge: 'Przyspieszenie Coriolisa (3.3.2)',
    prompt: 'Suwak (2) przesuwa się z prędkością względną v_CB po prostoliniowej prowadnicy (1), która jednocześnie obraca się z prędkością kątową ω ≠ 0.',
    ask: 'Jak wyznaczyć graficznie kierunek i zwrot przyspieszenia Coriolisa a_CB^c oraz ile wynosi składowa normalna a_CB^n?',
    options: [
      'a_CB^c: obróć wektor v_CB o 90° zgodnie ze zwrotem ω; a_CB^n = 0 (bo prowadnica prostoliniowa ma ρ = ∞)',
      'a_CB^c = 0 (bo prowadnica jest prostoliniowa); a_CB^n = v_CB² / l',
      'a_CB^c: obróć wektor v_CB o 180° przeciwnie do ω; a_CB^n = ω² · l',
      'a_CB^c jest równoległe do prowadnicy; a_CB^n jest prostopadłe do prowadnicy',
    ],
    correctIndex: 0,
    explanation:
      'Dla prowadnicy prostoliniowej promień krzywizny ρ = ∞, więc a_CB^n = v_CB² / ∞ = 0. Przyspieszenie Coriolisa a_CB^c = 2ω × v_CB NIE znika (bo ω ≠ 0 i v_CB ≠ 0) — jego zwrot znajdujemy, obracając v_CB o 90° zgodnie ze zwrotem ω.',
    explanationMath: '\\vec{a}_{CB}^c = 2\\vec{\\omega} \\times \\vec{v}_{CB},\\qquad a_{CB}^n = \\frac{v_{CB}^2}{\\infty} = 0',
  },
  {
    category: 'plans',
    badge: 'Zasada podobieństwa planów (3.3.4)',
    prompt: 'Dla trójkątnego członu BCM w ruchu złożonym płaskim wykreślono plan prędkości bcm (z bieguna π_v) oraz plan przyspieszeń bcm (z bieguna π_a).',
    ask: 'O jakie kąty są obrócone figury bcm względem członu BCM?',
    options: [
      'Plan prędkości o 90° zgodnie z ω; plan przyspieszeń o (180° − φ) zgodnie z ε, gdzie φ = arctg(ε/ω²)',
      'Oba plany są obrócone dokładnie o 90° zgodnie z ω',
      'Plan prędkości jest równoległy (0°); plan przyspieszeń jest obrócony o 90° zgodnie z ε',
      'Plan prędkości o 180° przeciwnie do ω; plan przyspieszeń o 90° zgodnie z ε',
    ],
    correctIndex: 0,
    explanation:
      'Figura bcm na planie prędkości jest podobna do członu BCM i obrócona o 90° zgodnie z ω (str. 54). Na planie przyspieszeń jest podobna do BCM i obrócona o (180° − φ) zgodnie z ε, gdzie tg φ = ε / ω² (str. 55).',
    explanationMath: '\\angle(bcm_v, BCM) = 90^\\circ\\; (\\text{zgodnie z } \\omega), \\qquad \\varphi = \\operatorname{arctg}\\frac{\\varepsilon}{\\omega^2}',
  },
  {
    category: 'plans',
    badge: 'Punkty Assura w grupie III klasy (3.3.4)',
    prompt: 'Rozwiązujemy metodą planów czteroczłonową grupę III klasy (Rys. 66–67) z centralnym członem trójwęzłowym ABC i ramionami AD, BE, CF.',
    ask: 'Jak wyznacza się pomocniczy punkt Assura R i dlaczego pozwala on wyznaczyć prędkość v_R?',
    options: [
      'R to środek ciężkości trójkąta ABC, w którym prędkość wynosi zero',
      'R leży na przecięciu przedłużeń dwóch ramion (np. AD i BE), dzięki czemu wektory v_AD i v_RA mają ten sam kierunek (⊥ RD) i składają się w jeden wektor v_RD',
      'R to punkt przyłożenia napędu na podstawie mechanizmu',
      'R to chwilowy środek przyspieszeń członu trójwęzłowego ABC',
    ],
    correctIndex: 1,
    explanation:
      'Ponieważ punkty D, A, R leżą na jednej prostej, prostopadłe do niej wektory v_AD i v_RA mają identyczny kierunek (⊥ RD). Ich sumę zastępujemy jednym wektorem v_RD o znanym kierunku, co redukuje równanie do prostego przecięcia dwóch prostych.',
    explanationMath: '\\vec{v}_R = \\underset{\\equiv}{\\vec{v}_D} + \\underset{-}{\\vec{v}_{RD}} = \\underset{\\equiv}{\\vec{v}_E} + \\underset{-}{\\vec{v}_{RE}}',
  },
  {
    category: 'plans',
    badge: 'Hodograf prędkości (3.3.5)',
    prompt: 'Dla punktu M wykreślono ze wspólnego bieguna π_v hodograf prędkości k_v (Rys. 73).',
    ask: 'Jaką ważną własność geometryczną ma wektor przyspieszenia a_i względem krzywej hodografu prędkości k_v w punkcie i?',
    options: [
      'Wektor przyspieszenia a_i jest prostopadły do krzywej k_v w punkcie i',
      'Wektor przyspieszenia a_i jest zawsze styczny do hodografu prędkości k_v w punkcie i',
      'Wektor przyspieszenia a_i zawsze przechodzi przez biegun π_v',
      'Hodograf k_v służy wyłącznie do wyznaczania położeń, nie ma związku z przyspieszeniem',
    ],
    correctIndex: 1,
    explanation:
      'Ponieważ a = dv/dt, wektor przyspieszenia a_i jest zawsze styczny do hodografu prędkości k_v w punkcie i, a jego moduł równa się chwilowej prędkości ruchu końca wektora v_i wzdłuż krzywej k_v (str. 67).',
    explanationMath: '\\vec{a}_i = \\frac{\\mathrm{d}\\vec{v}_i}{\\mathrm{d}t} \\implies \\vec{a}_i \\parallel \\text{styczna do } k_v\\text{ w punkcie } i',
  },
  {
    category: 'centers',
    badge: 'Środek obrotu pary postępowej (3.3.1)',
    prompt: 'W mechanizmie płaskim (jak siłownik 2–3 na Rys. 51a) dwa człony połączone są prostoliniową parą postępową (suwakiem).',
    ask: 'Gdzie leży środek obrotu S₂₃ tych dwóch członów?',
    options: [
      'W geometrycznym środku suwaka',
      'W nieskończoności (∞) w kierunku równoległym do osi przesuwu',
      'W nieskończoności (∞) w kierunku prostopadłym do osi przesuwu',
      'Para postępowa nie ma środka obrotu i pomija się ją we wzorze (15)',
    ],
    correctIndex: 2,
    explanation:
      'Ruch prostoliniowy wzdłuż prowadnicy to obrót po okręgu o promieniu R → ∞, więc środek obrotu S₂₃ leży w nieskończoności na kierunku prostopadłym do osi przesuwu (co wyraźnie pokazuje strzałka S₂₃ na Rys. 51a).',
    explanationMath: 'S_{23} \\to \\infty \\quad \\perp \\text{ osi prowadnicy}',
  },
  {
    category: 'centers',
    badge: 'Twierdzenie o trzech środkach (3.3.1)',
    prompt: 'W 6-członowym mechanizmie (Rys. 51b) znamy krawędzie czworoboku 1–4–5–6–1 w grafie struktury, czyli środki S₁₄, S₄₅, S₅₆ oraz S₁₆.',
    ask: 'Przecięcie których dwóch prostych wyznacza chwilowy środek obrotu S₄₆ (przekątna 4–6)?',
    options: [
      'Prostej (S₁₄—S₁₆) z prostą (S₄₅—S₅₆)',
      'Prostej (S₁₄—S₄₅) z prostą (S₁₆—S₅₆)',
      'Prostej (S₁₂—S₂₃) z prostą (S₄₅—S₅₆)',
      'Prostej (S₁₄—S₅₆) z prostą (S₁₆—S₄₅)',
    ],
    correctIndex: 0,
    explanation:
      'Przekątna 4–6 dzieli czworobok 1–4–5–6–1 na dwa trójkąty: (1, 4, 6) i (4, 5, 6). Z reguły indeksów odrzucamy powtarzającą się cyfrę (1 w pierwszym, 5 w drugim): (S₁₄—S₁₆) ∩ (S₄₅—S₅₆) = S₄₆.',
    explanationMath: 'S_{46} = (S_{14}\\text{—}S_{16}) \\cap (S_{45}\\text{—}S_{56})',
  },
  {
    category: 'scales',
    badge: 'Metoda toru ocechowanego (3.3.3)',
    prompt: 'Wyznaczamy prędkość i przyspieszenie punktu z toru ocechowanego (Rys. 62) za pomocą cięciw a (przed punktem K) oraz b (po punkcie K).',
    ask: 'Które wyrażenia na wektor prędkości i przyspieszenia w położeniu K są poprawne?',
    options: [
      'v_K ≅ (a + b) / (2Δt) oraz a_K ≅ (b − a) / Δt²',
      'v_K ≅ (b − a) / (2Δt) oraz a_K ≅ (a + b) / Δt²',
      'v_K ≅ (a + b) / Δt oraz a_K ≅ (a − b) / (2Δt²)',
      'v_K ≅ (a · b) / Δt oraz a_K ≅ (b − a) / Δt',
    ],
    correctIndex: 0,
    explanation:
      'Średnia prędkość w K to połowa sumy sąsiednich prędkości: v_K ≅ (a + b)/(2Δt) = c/(2Δt) (wzór 27). Przyspieszenie to przyrost prędkości na krok Δt: a_K ≅ (v_b − v_a)/Δt = (b − a)/Δt² = d/Δt² (wzór 29).',
    explanationMath: '\\vec{v}_K \\cong \\frac{\\vec{a} + \\vec{b}}{2\\Delta t}, \\qquad \\vec{a}_K \\cong \\frac{\\vec{b} - \\vec{a}}{\\Delta t^2}',
  },
];

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function generateQuestion(filter) {
  let cat = filter;
  if (filter === 'all') {
    const r = Math.random();
    cat = r < 0.36 ? 'scales' : r < 0.68 ? 'centers' : 'plans';
  }

  if (cat === 'scales') {
    const roll = Math.random();
    if (roll < 0.25) {
      const q = THEORY_QUESTIONS.find((x) => x.category === 'scales');
      return {
        kind: 'choice',
        badge: q.badge,
        prompt: q.prompt,
        ask: q.ask,
        options: q.options,
        correctIndex: q.correctIndex,
        explanationText: q.explanation,
        explanationMath: q.explanationMath,
      };
    }
    if (roll < 0.62) {
      // Wzór (14): v = (v) * kappa_v
      const lenMm = [20, 25, 30, 40, 45, 50, 60, 80][randInt(0, 7)];
      const kv = [0.02, 0.04, 0.05, 0.1, 0.2][randInt(0, 4)];
      const v = Number((lenMm * kv).toFixed(3));
      return {
        kind: 'numeric',
        inputLabel: 'v =',
        unit: 'm/s',
        badge: 'Podziałki · wzór (14)',
        prompt: `Na planie prędkości odcinek odpowiadający prędkości punktu B ma długość (v_B) = ${lenMm} mm. Przyjęta podziałka prędkości wynosi κ_v = ${String(kv).replace('.', ',')} m/(s·mm).`,
        ask: 'Oblicz rzeczywistą wartość prędkości v_B [m/s] (możesz użyć kropki lub przecinka):',
        correctAnswer: v,
        explanationText: `Ze wzoru (14): κ_v = v / (v), czyli v = (v) · κ_v. Mnożymy długość odcinka w mm przez podziałkę.`,
        explanationMath: `v_B = (v_B) \\cdot \\kappa_v = ${lenMm} \\cdot ${kv} = ${v}\\;\\text{m/s}`,
      };
    }
    // Wzór (42): różniczkowanie graficzne κ_v = κ_s / (κ_t · e_v)
    const ks = [0.01, 0.02, 0.04, 0.05][randInt(0, 3)];
    const kt = [0.01, 0.02, 0.05][randInt(0, 2)];
    const ev = [20, 25, 40, 50][randInt(0, 3)];
    const kv = Number((ks / (kt * ev)).toFixed(4));
    return {
      kind: 'numeric',
      inputLabel: 'κ_v =',
      unit: 'm/(s·mm)',
      badge: 'Różniczkowanie graficzne · wzór (42)',
      prompt: `Różniczkujemy graficznie wykres drogi s(t) o podziałkach κ_s = ${String(ks).replace('.', ',')} m/mm i κ_t = ${String(kt).replace('.', ',')} s/mm. Odległość biegunowa wynosi e_v = ${ev} mm.`,
      ask: 'Oblicz podziałkę otrzymanego wykresu prędkości κ_v [m/(s·mm)]:',
      correctAnswer: kv,
      explanationText: `Korzystamy ze wzoru (42): κ_v = κ_s / (κ_t · e_v). Zauważ zgodność jednostek: [m/mm] / ([s/mm] · [mm]) = [m/(s·mm)].`,
      explanationMath: `\\kappa_v = \\frac{\\kappa_s}{\\kappa_t \\cdot e_v} = \\frac{${ks}}{${kt} \\cdot ${ev}} = ${kv}\\;\\frac{\\text{m}}{\\text{s}\\cdot\\text{mm}}`,
    };
  }

  if (cat === 'centers') {
    if (Math.random() < 0.55) {
      // Dynamiczne zadanie z wzoru (15): i = n(n-1)/2
      const n = randInt(4, 10);
      const iVal = (n * (n - 1)) / 2;
      return {
        kind: 'numeric',
        inputLabel: 'i =',
        unit: 'środków',
        badge: 'Liczba środków obrotu · wzór (15)',
        prompt: `Dany jest płaski mechanizm złożony łącznie z n = ${n} członów (wliczając podstawę).`,
        ask: 'Ile łącznie środków obrotu (stałych, trwałych i chwilowych) występuje w tym mechanizmie?',
        correctAnswer: iVal,
        explanationText: `Ze wzoru (15): i = C(n, 2) = n(n − 1) / 2. Dla n = ${n} członów dostajemy dokładnie ${iVal} środków obrotu.`,
        explanationMath: `i = \\binom{${n}}{2} = \\frac{${n} \\cdot ${n - 1}}{2} = ${iVal}`,
      };
    }
    const pool = THEORY_QUESTIONS.filter((x) => x.category === 'centers');
    const q = pool[randInt(0, pool.length - 1)];
    return {
      kind: 'choice',
      badge: q.badge,
      prompt: q.prompt,
      ask: q.ask,
      options: q.options,
      correctIndex: q.correctIndex,
      explanationText: q.explanation,
      explanationMath: q.explanationMath,
    };
  }

  // cat === 'plans'
  if (Math.random() < 0.45) {
    // Dynamiczne zadanie na przyspieszenie Coriolisa a_c = 2 * omega * v_CB lub a_n = v^2 / l
    if (Math.random() < 0.5) {
      const omega = [4, 5, 6, 8, 10][randInt(0, 4)];
      const vcb = [0.5, 1, 1.5, 2, 2.5][randInt(0, 4)];
      const ac = Number((2 * omega * vcb).toFixed(2));
      return {
        kind: 'numeric',
        inputLabel: 'a^c =',
        unit: 'm/s²',
        badge: 'Przyspieszenie Coriolisa · wzór (26)',
        prompt: `Suwak (2) ślizga się po prostoliniowej prowadnicy (1) z prędkością względną v_CB = ${String(vcb).replace('.', ',')} m/s. Prowadnica obraca się z prędkością kątową ω = ${omega} rad/s.`,
        ask: 'Oblicz wartość (moduł) przyspieszenia Coriolisa a_CB^c [m/s²]:',
        correctAnswer: ac,
        explanationText: `W ruchu płaskim wektory ω i v_CB są do siebie prostopadłe, więc moduł przyspieszenia Coriolisa wynosi a_CB^c = 2 · ω · v_CB.`,
        explanationMath: `a_{CB}^c = 2\\omega v_{CB} = 2 \\cdot ${omega} \\cdot ${vcb} = ${ac}\\;\\text{m/s}^2`,
      };
    }
    const vRel = [1, 2, 3, 4][randInt(0, 3)];
    const lRod = [0.2, 0.25, 0.4, 0.5][randInt(0, 3)];
    const an = Number(((vRel * vRel) / lRod).toFixed(2));
    return {
      kind: 'numeric',
      inputLabel: 'a_n =',
      unit: 'm/s²',
      badge: 'Plan przyspieszeń · wzór (35)',
      prompt: `Z planu prędkości grupy II klasy odczytano prędkość względną v_BA = ${vRel} m/s dla członu AB o długości rzeczywistej l_BA = ${String(lRod).replace('.', ',')} m.`,
      ask: 'Oblicz moduł składowej normalnej przyspieszenia względnego a_BA^n [m/s²] potrzebny do planu przyspieszeń:',
      correctAnswer: an,
      explanationText: `Ze wzoru (35): składowa normalna przyspieszenia względnego ma moduł a_BA^n = v_BA² / l_BA (i zwrot wzdłuż członu od B do A).`,
      explanationMath: `a_{BA}^n = \\frac{v_{BA}^2}{l_{BA}} = \\frac{${vRel}^2}{${lRod}} = ${an}\\;\\text{m/s}^2`,
    };
  }

  const pool = THEORY_QUESTIONS.filter((x) => x.category === 'plans');
  const q = pool[randInt(0, pool.length - 1)];
  return {
    kind: 'choice',
    badge: q.badge,
    prompt: q.prompt,
    ask: q.ask,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationText: q.explanation,
    explanationMath: q.explanationMath,
  };
}

export default function Chapter3Quiz() {
  const [filter, setFilter] = useState('all'); // 'all' | 'scales' | 'centers' | 'plans'
  const [question, setQuestion] = useState(() => generateQuestion('all'));
  const [numericInput, setNumericInput] = useState('');
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [status, setStatus] = useState(null);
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
    const normalized = numericInput.trim().replace(',', '.');
    const parsed = Number(normalized);
    if (Number.isNaN(parsed)) return;
    const ok = Math.abs(parsed - question.correctAnswer) <= 1e-3;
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
      id="widget-quiz-ch3"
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
              Generator zadań i Quiz — Rozdział 3
            </h4>
            <p className="text-xs text-slate-400">
              Trenuj podziałki, środki obrotu, przyspieszenie Coriolisa, plany wektorów i różniczkowanie graficzne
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
              { id: 'scales', label: 'Podziałki i wykresy' },
              { id: 'centers', label: 'Środki obrotu' },
              { id: 'plans', label: 'Plany i Coriolis' },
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
                  type="text"
                  inputMode="decimal"
                  value={numericInput}
                  onChange={(e) => setNumericInput(e.target.value)}
                  disabled={status !== null}
                  placeholder="np. 1,5"
                  className="w-28 px-3 py-2 rounded-lg bg-slate-900 border border-slate-700 focus:border-sky-500 focus:outline-none text-white font-mono text-sm disabled:opacity-60"
                />
                {question.unit && (
                  <span className="font-mono text-xs text-slate-400">{question.unit}</span>
                )}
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
                          ? `Poprawny wynik to ${question.inputLabel} ${question.correctAnswer} ${question.unit || ''}.`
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
