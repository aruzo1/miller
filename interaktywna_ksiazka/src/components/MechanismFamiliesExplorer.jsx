import { useState, useMemo } from 'react';
import { GitBranch, Lock, Unlock, Info, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const ALL_AXES = [
  { id: 'Tx', label: 'T_x', name: 'Przesuw X', type: 'T' },
  { id: 'Ty', label: 'T_y', name: 'Przesuw Y', type: 'T' },
  { id: 'Tz', label: 'T_z', name: 'Przesuw Z', type: 'T' },
  { id: 'Rx', label: 'R_x', name: 'Obrót X', type: 'R' },
  { id: 'Ry', label: 'R_y', name: 'Obrót Y', type: 'R' },
  { id: 'Rz', label: 'R_z', name: 'Obrót Z', type: 'R' },
];

const FAMILIES = [
  {
    num: 0,
    ref: 'Rys. 32a',
    title: 'Rodzina 0 — pełna przestrzeń 3D',
    defaultAxes: ['Tx', 'Ty', 'Tz', 'Rx', 'Ry', 'Rz'],
    formulaLatex: 'W = 6(n - 1) - 5p_1 - 4p_2 - 3p_3 - 2p_4 - p_5',
    shortDesc: 'Brak ogólnych ograniczeń ruchu. Człony mogą korzystać ze wszystkich 6 stopni swobody w przestrzeni 3D.',
    examples: 'Przestrzenny czworobok z przegubem kulistym (Rys. 32a), manipulatory przemysłowe 6-DOF.',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Podstawa */}
        <line x1="28" y1="22" x2="28" y2="96" stroke="#64748b" strokeWidth="3" />
        <path d="M 28 28 L 19 35 M 28 42 L 19 49 M 28 56 L 19 63 M 28 70 L 19 77 M 28 84 L 19 91" stroke="#64748b" strokeWidth="1.6" />
        {/* Łożysko górne + korba przestrzenna */}
        <rect x="28" y="30" width="18" height="10" rx="2" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
        <path d="M 46 35 L 92 24 L 128 32" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        {/* Para walcowa pionowa */}
        <rect x="122" y="24" width="12" height="24" rx="2" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
        {/* Łącznik + przegub kulisty */}
        <line x1="128" y1="48" x2="96" y2="70" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="92" cy="73" r="9" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.6" />
        <circle cx="92" cy="73" r="4" fill="#f59e0b" />
        {/* Dolne ramię z parą skośną */}
        <line x1="85" y1="79" x2="54" y2="92" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" />
        <line x1="28" y1="88" x2="54" y2="92" stroke="#94a3b8" strokeWidth="3" strokeLinecap="round" />
        <text x="108" y="88" fill="#fbbf24" fontSize="9.5" fontFamily="JetBrains Mono">kulista (III)</text>
      </svg>
    ),
  },
  {
    num: 1,
    ref: 'Rys. 32b',
    title: 'Rodzina 1 — 1 ogólny więz',
    defaultAxes: ['Tx', 'Ty', 'Tz', 'Rx', 'Ry'],
    formulaLatex: 'W = 5(n - 1) - 4p_1 - 3p_2 - 2p_3 - p_4',
    shortDesc: 'Wszystkie człony pozbawione są jednego, tego samego stopnia swobody (na Rys. 32b żaden człon nie obraca się wokół osi prostopadłej do rysunku).',
    examples: 'Mechanizm z osiami obrotów leżącymi wyłącznie w płaszczyźnie rysunku (Rys. 32b).',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Lewa podstawa pionowa */}
        <rect x="26" y="72" width="18" height="24" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="35" y1="62" x2="35" y2="104" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M 35 62 L 64 62 L 64 38" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        {/* Środkowa para */}
        <rect x="59" y="46" width="10" height="22" rx="2" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
        {/* Górny człon */}
        <path d="M 64 38 L 116 38 L 116 66 L 148 66" stroke="#e2e8f0" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="104" y="33" width="22" height="10" rx="2" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
        {/* Prawa podstawa pozioma */}
        <rect x="132" y="57" width="24" height="18" rx="2" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        <line x1="124" y1="66" x2="164" y2="66" stroke="#94a3b8" strokeWidth="3.2" strokeLinecap="round" />
        <text x="64" y="106" fill="#fb7185" fontSize="9.5" fontFamily="JetBrains Mono">brak obrotu Rz</text>
      </svg>
    ),
  },
  {
    num: 2,
    ref: 'Rys. 32c',
    title: 'Rodzina 2 — 2 ogólne więzy',
    defaultAxes: ['Tx', 'Ty', 'Rx', 'Rz'],
    formulaLatex: 'W = 4(n - 1) - 3p_1 - 2p_2 - p_3',
    shortDesc: 'Wszystkim członom odebrano generalnie 2 wspólne stopnie swobody (pozostają 4 niezależne kierunki ruchu w przestrzeni układu).',
    examples: 'Mechanizm śrubowo-dźwigniowy z parą śrubową i wahaczami (Rys. 32c).',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Podstawa dolna */}
        <line x1="26" y1="98" x2="154" y2="98" stroke="#64748b" strokeWidth="2.5" />
        <path d="M 34 98 L 28 106 M 54 98 L 48 106 M 74 98 L 68 106 M 94 98 L 88 106 M 114 98 L 108 106 M 134 98 L 128 106" stroke="#64748b" strokeWidth="1.6" />
        {/* Korba / śruba górna */}
        <path d="M 22 50 L 34 50 L 34 36 L 146 36" stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
        {/* Tuleja lewa + ramię */}
        <rect x="46" y="30" width="22" height="12" rx="2" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.2" />
        <line x1="57" y1="42" x2="57" y2="92" stroke="#e2e8f0" strokeWidth="3.2" />
        <circle cx="57" cy="92" r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
        {/* Nakrętka śrubowa + ramię prawe */}
        <rect x="108" y="29" width="26" height="14" rx="3" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
        <path d="M 114 31 L 118 41 M 122 31 L 126 41" stroke="#34d399" strokeWidth="1.6" />
        <line x1="121" y1="43" x2="106" y2="92" stroke="#e2e8f0" strokeWidth="3.2" />
        <circle cx="121" cy="52" r="4.5" fill="#0f172a" stroke="#34d399" strokeWidth="2" />
        <circle cx="106" cy="92" r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
      </svg>
    ),
  },
  {
    num: 3,
    ref: 'Rys. 32d',
    title: 'Rodzina 3 — 3 ogólne więzy (m.in. mechanizmy płaskie)',
    defaultAxes: ['Tx', 'Ty', 'Rz'],
    formulaLatex: 'W = 3(n - 1) - 2p_1 - p_2',
    shortDesc: 'Najważniejsza rodzina w praktyce! Należą tu wszystkie mechanizmy płaskie (wszystkie człony poruszają się w płaszczyznach równoległych).',
    examples: 'Płaski czworobok przegubowy (Rys. 32d), mechanizm korbowo-wodzikowy, kruszarka (Rys. 36), nożyce (Rys. 37).',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Podpory */}
        <path d="M 32 96 L 62 96 M 36 96 L 31 104 M 45 96 L 40 104 M 54 96 L 49 104" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 118 96 L 148 96 M 122 96 L 117 104 M 131 96 L 126 104 M 140 96 L 135 104" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 47 86 L 38 96 L 56 96 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 133 86 L 124 96 L 142 96 Z" fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
        {/* Człony czworoboku */}
        <line x1="47" y1="86" x2="36" y2="38" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="36" y1="38" x2="144" y2="24" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        <line x1="144" y1="24" x2="133" y2="86" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
        {/* Przeguby */}
        <circle cx="47" cy="86" r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="36" cy="38" r="5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="144" cy="24" r="5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="133" cy="86" r="5" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
        <text x="64" y="108" fill="#38bdf8" fontSize="9.5" fontFamily="JetBrains Mono">ruch płaski (Tx, Ty, Rz)</text>
      </svg>
    ),
  },
  {
    num: 4,
    ref: 'Rys. 32e',
    title: 'Rodzina 4 — 4 ogólne więzy',
    defaultAxes: ['Tx', 'Ty'],
    formulaLatex: 'W = 2(n - 1) - p_1',
    shortDesc: 'Członom odebrano aż 4 stopnie swobody (np. wszystkie 3 obroty oraz przesuw prostopadły do rysunku). Pozostają tylko 2 niezależne ruchy.',
    examples: 'Płaski mechanizm klinowy z dwiema prostopadłymi prowadnicami (Rys. 32e).',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Korpus z prowadnicami */}
        <rect x="44" y="20" width="12" height="34" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
        <rect x="74" y="20" width="12" height="34" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
        <rect x="114" y="64" width="36" height="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
        <rect x="114" y="92" width="36" height="10" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
        {/* Klin pionowy */}
        <path d="M 65 14 L 65 78 L 52 92" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Klin poziomy */}
        <path d="M 158 83 L 78 83 L 62 98" stroke="#34d399" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        {/* Strzałki przesuwów */}
        <text x="20" y="42" fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono">Ty</text>
        <text x="128" y="54" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono">Tx</text>
      </svg>
    ),
  },
  {
    num: 5,
    ref: 'Rys. 32f',
    title: 'Rodzina 5 — 5 ogólnych więzów',
    defaultAxes: ['Rz'],
    formulaLatex: 'W = 1 \\cdot (n - 1)',
    shortDesc: 'Maksymalne ograniczenie dla mechanizmu ruchomego: odebrano 5 wspólnych stopni swobody, pozostawiając tylko 1 kierunek ruchu.',
    examples: 'Pojedyncza korba lub wahacz na podstawie (Rys. 32f), mechanizm o jednej osi obrotu/przesuwu.',
    svg: (
      <svg viewBox="0 0 180 120" className="w-full h-28" fill="none">
        {/* Podstawa */}
        <path d="M 62 92 L 118 92 M 66 92 L 60 102 M 78 92 L 72 102 M 90 92 L 84 102 M 102 92 L 96 102 M 114 92 L 108 102" stroke="#64748b" strokeWidth="1.8" />
        <path d="M 90 78 L 78 92 L 102 92 Z" fill="#0f172a" stroke="#64748b" strokeWidth="2" />
        {/* Jeden człon obrotowy */}
        <line x1="90" y1="78" x2="54" y2="28" stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
        <circle cx="90" cy="78" r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        {/* Łuk obrotu */}
        <path d="M 52 54 A 42 42 0 0 1 88 34" stroke="#34d399" strokeWidth="2.2" strokeDasharray="4 3" />
        <text x="98" y="42" fill="#34d399" fontSize="10" fontFamily="JetBrains Mono">tylko Rz</text>
      </svg>
    ),
  },
];

function IsometricDofDiagram({ activeAxes }) {
  const has = (id) => activeAxes.includes(id);

  return (
    <svg viewBox="0 0 220 180" className="w-full h-44" fill="none">
      {/* Środek układu (110, 96) */}
      {/* Oś Z (pionowa) */}
      <line
        x1="110"
        y1="96"
        x2="110"
        y2="22"
        stroke={has('Tz') ? '#34d399' : '#475569'}
        strokeWidth={has('Tz') ? 2.8 : 1.6}
        strokeDasharray={has('Tz') ? undefined : '4 4'}
      />
      <polygon
        points="110,16 105,26 115,26"
        fill={has('Tz') ? '#34d399' : '#475569'}
      />
      <text x="118" y="24" fill={has('Tz') ? '#34d399' : '#64748b'} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
        Tz
      </text>

      {/* Obrót Rz wokół osi Z */}
      <path
        d="M 94 42 C 94 34, 126 34, 126 42 C 126 48, 102 49, 98 46"
        stroke={has('Rz') ? '#38bdf8' : '#475569'}
        strokeWidth={has('Rz') ? 2.5 : 1.5}
        strokeDasharray={has('Rz') ? undefined : '3 3'}
        strokeLinecap="round"
      />
      <text x="131" y="47" fill={has('Rz') ? '#38bdf8' : '#64748b'} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
        Rz
      </text>

      {/* Oś X (w lewo w dół) */}
      <line
        x1="110"
        y1="96"
        x2="38"
        y2="138"
        stroke={has('Tx') ? '#34d399' : '#475569'}
        strokeWidth={has('Tx') ? 2.8 : 1.6}
        strokeDasharray={has('Tx') ? undefined : '4 4'}
      />
      <polygon
        points="32,141 43,141 38,132"
        fill={has('Tx') ? '#34d399' : '#475569'}
      />
      <text x="16" y="154" fill={has('Tx') ? '#34d399' : '#64748b'} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
        Tx
      </text>

      {/* Obrót Rx wokół osi X */}
      <path
        d="M 55 110 C 46 118, 60 144, 70 135 C 76 129, 68 115, 62 111"
        stroke={has('Rx') ? '#38bdf8' : '#475569'}
        strokeWidth={has('Rx') ? 2.5 : 1.5}
        strokeDasharray={has('Rx') ? undefined : '3 3'}
        strokeLinecap="round"
      />
      <text x="64" y="154" fill={has('Rx') ? '#38bdf8' : '#64748b'} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
        Rx
      </text>

      {/* Oś Y (w prawo w dół) */}
      <line
        x1="110"
        y1="96"
        x2="182"
        y2="138"
        stroke={has('Ty') ? '#34d399' : '#475569'}
        strokeWidth={has('Ty') ? 2.8 : 1.6}
        strokeDasharray={has('Ty') ? undefined : '4 4'}
      />
      <polygon
        points="188,141 177,141 182,132"
        fill={has('Ty') ? '#34d399' : '#475569'}
      />
      <text x="190" y="154" fill={has('Ty') ? '#34d399' : '#64748b'} fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
        Ty
      </text>

      {/* Obrót Ry wokół osi Y */}
      <path
        d="M 165 110 C 174 118, 160 144, 150 135 C 144 129, 152 115, 158 111"
        stroke={has('Ry') ? '#38bdf8' : '#475569'}
        strokeWidth={has('Ry') ? 2.5 : 1.5}
        strokeDasharray={has('Ry') ? undefined : '3 3'}
        strokeLinecap="round"
      />
      <text x="136" y="154" fill={has('Ry') ? '#38bdf8' : '#64748b'} fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
        Ry
      </text>

      {/* Centralny węzeł */}
      <circle cx="110" cy="96" r="6" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
    </svg>
  );
}

export default function MechanismFamiliesExplorer() {
  const [activeAxes, setActiveAxes] = useState(['Tx', 'Ty', 'Rz']); // domyślnie Rodzina 3 (mechanizmy płaskie)

  const toggleAxis = (axisId) => {
    setActiveAxes((prev) => {
      if (prev.includes(axisId)) {
        // Zostaw przynajmniej 1 stopień swobody (6 więzów = brak mechanizmu)
        if (prev.length <= 1) return prev;
        return prev.filter((a) => a !== axisId);
      }
      return [...prev, axisId];
    });
  };

  const selectFamily = (familyNum) => {
    const fam = FAMILIES.find((f) => f.num === familyNum);
    if (fam) setActiveAxes([...fam.defaultAxes]);
  };

  const constraintsCount = 6 - activeAxes.length; // numer rodziny (0..5)
  const currentFamily = FAMILIES[constraintsCount] || FAMILIES[3];

  const customCombinationNote = useMemo(() => {
    const hasT = activeAxes.filter((a) => a.startsWith('T')).length;
    const hasR = activeAxes.filter((a) => a.startsWith('R')).length;
    if (constraintsCount === 3 && hasT === 0 && hasR === 3) {
      return 'Wybrałeś 3 obroty (Rx, Ry, Rz) bez przesuwów — to mechanizm sferyczny (np. sprzęgło Cardana)! Nadal należy do Rodziny 3 (3 ogólne więzy), co wyjaśnia, dlaczego Miller pisze, że do rodziny 3 należą „między innymi” mechanizmy płaskie.';
    }
    if (
      constraintsCount === 3 &&
      ((activeAxes.includes('Tx') && activeAxes.includes('Ty') && activeAxes.includes('Rz')) ||
        (activeAxes.includes('Tx') && activeAxes.includes('Tz') && activeAxes.includes('Ry')) ||
        (activeAxes.includes('Ty') && activeAxes.includes('Tz') && activeAxes.includes('Rx')))
    ) {
      return 'To klasyczny ruch płaski (2 przesuwy w płaszczyźnie + 1 obrót wokół osi prostopadłej do niej) — podstawa wzoru strukturalnego W = 3(n − 1) − 2p₁ − p₂.';
    }
    return null;
  }, [activeAxes, constraintsCount]);

  return (
    <section
      id="widget-rodziny-mechanizmow"
      className="my-8 scroll-mt-20 rounded-2xl border border-sky-500/30 bg-slate-900/85 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
            <GitBranch className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Interaktywny eksplorator rodzin mechanizmów (0–5)
            </h4>
            <p className="text-xs text-slate-400">
              Wybierz gotową rodzinę z Rys. 32 albo samodzielnie blokuj stopnie swobody 3D
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => selectFamily(3)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-300 transition-colors cursor-pointer"
          title="Wróć do Rodziny 3 (mechanizmy płaskie)"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset (Rodz. 3)</span>
        </button>
      </div>

      <div className="p-5 space-y-5">
        {/* Family selector pills */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {FAMILIES.map((fam) => {
            const isSelected = fam.num === constraintsCount;
            return (
              <button
                key={fam.num}
                type="button"
                onClick={() => selectFamily(fam.num)}
                className={`px-3 py-2 rounded-xl border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-sky-500/20 border-sky-400/70 text-white shadow-sm shadow-sky-500/20'
                    : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="text-xs font-bold">Rodzina {fam.num}</div>
                <div className="text-[10px] font-mono opacity-80 mt-0.5">{fam.ref}</div>
              </button>
            );
          })}
        </div>

        {/* Main grid: Left 3D DOF switches + diagram | Right Family card & formula */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Left: Interactive 6-DOF toggles + 3D SVG */}
          <div className="md:col-span-5 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-200">Wspólne stopnie swobody (3D)</span>
              <span className="font-mono text-[11px] text-emerald-400">
                {activeAxes.length}/6 wolne
              </span>
            </div>

            <IsometricDofDiagram activeAxes={activeAxes} />

            <div className="grid grid-cols-3 gap-1.5">
              {ALL_AXES.map((axis) => {
                const active = activeAxes.includes(axis.id);
                const lockedLast = active && activeAxes.length === 1;
                return (
                  <button
                    key={axis.id}
                    type="button"
                    disabled={lockedLast}
                    onClick={() => toggleAxis(axis.id)}
                    className={`px-2 py-1.5 rounded-lg border text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:cursor-not-allowed ${
                      active
                        ? axis.type === 'T'
                          ? 'bg-emerald-500/15 border-emerald-500/50 text-emerald-200'
                          : 'bg-sky-500/15 border-sky-500/50 text-sky-200'
                        : 'bg-rose-950/25 border-rose-500/30 text-rose-300/75 line-through'
                    }`}
                    title={
                      lockedLast
                        ? 'Mechanizm musi zachować co najmniej 1 stopień swobody'
                        : `${axis.name} — kliknij, aby ${active ? 'nałożyć więz' : 'odblokować'}`
                    }
                  >
                    {active ? (
                      <Unlock className="w-3 h-3 shrink-0" />
                    ) : (
                      <Lock className="w-3 h-3 shrink-0" />
                    )}
                    <KatexMath math={axis.label} />
                  </button>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500 text-center">
              Klikaj kafelki powyżej, aby nakładać lub zdejmować ogólne więzy
            </p>
          </div>

          {/* Right: Resulting family details, SVG from Rys. 32, and mobility equation */}
          <div className="md:col-span-7 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <div className="inline-flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-500/40 text-sky-300 font-mono text-xs font-bold">
                    RODZINA {currentFamily.num}
                  </span>
                  <span className="text-xs font-mono text-rose-300">
                    {constraintsCount} {constraintsCount === 1 ? 'więz ogólny' : constraintsCount >= 2 && constraintsCount <= 4 ? 'więzy ogólne' : 'więzów ogólnych'}
                  </span>
                </div>
                <h5 className="text-sm font-bold text-white mt-2">{currentFamily.title}</h5>
              </div>
              <span className="text-[11px] font-mono px-2 py-1 rounded bg-slate-900 border border-slate-800 text-slate-400">
                Wzór z {currentFamily.ref}
              </span>
            </div>

            {/* Representative SVG schematic */}
            <div className="rounded-lg border border-slate-800/90 bg-slate-900/70 p-2 flex items-center justify-center">
              {currentFamily.svg}
            </div>

            <div className="space-y-2 text-xs text-slate-300 leading-relaxed">
              <p>{currentFamily.shortDesc}</p>
              <p className="text-slate-400">
                <strong className="text-slate-200">Przykłady:</strong> {currentFamily.examples}
              </p>
            </div>

            {/* Mobility formula for this family */}
            <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3.5 py-2.5">
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
                Wzór strukturalny ruchliwości dla tej rodziny:
              </div>
              <div className="text-center text-sm text-sky-200 py-0.5">
                <KatexMath math={currentFamily.formulaLatex} />
              </div>
            </div>

            {customCombinationNote && (
              <div className="rounded-lg border border-amber-500/35 bg-amber-950/25 px-3 py-2 text-xs text-amber-200 flex items-start gap-2">
                <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{customCombinationNote}</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
