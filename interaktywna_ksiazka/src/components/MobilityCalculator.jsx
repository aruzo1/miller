import { useState } from 'react';
import { Calculator, Minus, Plus, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const PRESETS = [
  {
    id: 'czworobok',
    label: 'Czworobok przegubowy',
    desc: 'Klasyczny płaski mechanizm 4-członowy (3 człony ruchome + podstawa, 4 pary obrotowe).',
    mode: '2d',
    nMoving: 3,
    p5: 4,
    p4: 0,
    extraNote: null,
    svg: (
      <svg viewBox="0 0 220 130" className="w-full h-32" fill="none">
        {/* Podstawa */}
        <line x1="34" y1="102" x2="186" y2="102" stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 4" />
        <path d="M 38 108 L 58 108 M 40 108 L 36 115 M 47 108 L 43 115 M 54 108 L 50 115" stroke="#64748b" strokeWidth="2" />
        <path d="M 156 108 L 176 108 M 158 108 L 154 115 M 165 108 L 161 115 M 172 108 L 168 115" stroke="#64748b" strokeWidth="2" />
        {/* Człony */}
        <line x1="48" y1="102" x2="64" y2="42" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="64" y1="42" x2="152" y2="30" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        <line x1="152" y1="30" x2="166" y2="102" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        {/* Przeguby */}
        <circle cx="48" cy="102" r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="64" cy="42" r="5.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="152" cy="30" r="5.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="166" cy="102" r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="36" y="74" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono">2</text>
        <text x="104" y="25" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono">3</text>
        <text x="167" y="66" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">4</text>
        <text x="105" y="118" fill="#64748b" fontSize="11" fontFamily="JetBrains Mono">1 (podst.)</text>
      </svg>
    ),
  },
  {
    id: 'korbowo-wodzikowy',
    label: 'Korbowo-wodzikowy',
    desc: 'Układ silnika tłokowego: korba, korbowód i suwak (3 pary obrotowe + 1 para postępowa = 4 pary o 5 więzach).',
    mode: '2d',
    nMoving: 3,
    p5: 4,
    p4: 0,
    extraNote: null,
    svg: (
      <svg viewBox="0 0 220 130" className="w-full h-32" fill="none">
        {/* Prowadnica */}
        <line x1="120" y1="86" x2="205" y2="86" stroke="#64748b" strokeWidth="2.5" />
        <path d="M 126 86 L 122 93 M 142 86 L 138 93 M 158 86 L 154 93 M 174 86 L 170 93 M 190 86 L 186 93" stroke="#64748b" strokeWidth="1.8" />
        {/* Podstawa korby */}
        <path d="M 38 92 L 58 92 M 40 92 L 36 99 M 47 92 L 43 99 M 54 92 L 50 99" stroke="#64748b" strokeWidth="2" />
        {/* Korba i korbowód */}
        <line x1="48" y1="86" x2="72" y2="42" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="72" y1="42" x2="164" y2="72" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        {/* Suwak */}
        <rect x="148" y="60" width="32" height="24" rx="3" fill="#0f172a" stroke="#34d399" strokeWidth="3" />
        <circle cx="48" cy="86" r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <circle cx="72" cy="42" r="5.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />
        <circle cx="164" cy="72" r="5" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
        <text x="42" y="60" fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono">2</text>
        <text x="115" y="49" fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono">3</text>
        <text x="160" y="52" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">4</text>
      </svg>
    ),
  },
  {
    id: 'trojkat',
    label: 'Trójkąt kratownicowy',
    desc: 'Podstawowa sztywna kratownica statycznie wyznaczalna (2 pręty ruchome + podstawa, 3 przeguby).',
    mode: '2d',
    nMoving: 2,
    p5: 3,
    p4: 0,
    extraNote: null,
    svg: (
      <svg viewBox="0 0 220 130" className="w-full h-32" fill="none">
        <line x1="48" y1="98" x2="172" y2="98" stroke="#64748b" strokeWidth="3.5" />
        <path d="M 54 98 L 48 108 M 74 98 L 68 108 M 94 98 L 88 108 M 114 98 L 108 108 M 134 98 L 128 108 M 154 98 L 148 108 M 168 98 L 162 108" stroke="#64748b" strokeWidth="1.8" />
        <polygon points="52,98 110,28 168,98" fill="#f59e0b" fillOpacity="0.1" />
        <line x1="52" y1="98" x2="110" y2="28" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <line x1="110" y1="28" x2="168" y2="98" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
        <circle cx="52" cy="98" r="5.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="110" cy="28" r="5.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
        <circle cx="168" cy="98" r="5.5" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="66" y="60" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono">2</text>
        <text x="144" y="60" fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono">3</text>
        <text x="92" y="122" fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">W = 0</text>
      </svg>
    ),
  },
  {
    id: 'wiez-bierny',
    label: 'Czworobok z więzem biernym',
    desc: 'Podwójny równoległobok (jak na Rys. 27a): dodatkowy łącznik CD daje teoretycznie W = 0, lecz przy równych długościach układ rusza się z W_rz = 1 (R_b = 1).',
    mode: '2d',
    nMoving: 4,
    p5: 6,
    p4: 0,
    extraNote: 'Uwaga: wzór daje W = 0 (sztywność), ale przy idealnych długościach AB = CD = EF pojawia się 1 więz bierny (R_b = 1) i fizyczna ruchliwość W_rz = 1!',
    svg: (
      <svg viewBox="0 0 220 130" className="w-full h-32" fill="none">
        {/* Podstawa ACE */}
        <line x1="34" y1="98" x2="178" y2="98" stroke="#64748b" strokeWidth="3" />
        <path d="M 40 98 L 35 107 M 60 98 L 55 107 M 80 98 L 75 107 M 100 98 L 95 107 M 120 98 L 115 107 M 140 98 L 135 107 M 160 98 L 155 107" stroke="#64748b" strokeWidth="1.8" />
        {/* Trzy równoległe korby */}
        <line x1="42" y1="98" x2="62" y2="38" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="102" y1="98" x2="122" y2="38" stroke="#fb7185" strokeWidth="4" strokeDasharray="6 4" strokeLinecap="round" />
        <line x1="162" y1="98" x2="182" y2="38" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {/* Górny łącznik BDF */}
        <line x1="62" y1="38" x2="182" y2="38" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        {/* Przeguby */}
        {[
          [42, 98], [62, 38], [102, 98], [122, 38], [162, 98], [182, 38],
        ].map(([cx, cy], i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r="5"
            fill="#0f172a"
            stroke={i === 2 || i === 3 ? '#fb7185' : '#e2e8f0'}
            strokeWidth="2.5"
          />
        ))}
        <text x="114" y="25" fill="#fb7185" fontSize="10" fontFamily="JetBrains Mono">CD (Rb=1)</text>
      </svg>
    ),
  },
];

function ParamControl({ label, sublabel, value, min = 0, max = 15, onChange }) {
  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3">
      <div className="flex items-center justify-between gap-2 mb-2">
        <div>
          <div className="text-xs font-semibold text-slate-200">{label}</div>
          {sublabel && <div className="text-[11px] text-slate-500">{sublabel}</div>}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onChange(Math.max(min, value - 1))}
            className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            aria-label={`Zmniejsz ${label}`}
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center font-mono text-sm font-bold text-white">{value}</span>
          <button
            type="button"
            onClick={() => onChange(Math.min(max, value + 1))}
            className="w-7 h-7 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            aria-label={`Zwiększ ${label}`}
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-sky-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
      />
    </div>
  );
}

export default function MobilityCalculator() {
  const [mode, setMode] = useState('2d'); // '2d' | '3d'
  const [notation, setNotation] = useState('classic'); // 'classic' (Artobolewski/prompt) | 'miller'
  const [activePresetId, setActivePresetId] = useState('czworobok');

  // Stan w konwencji bazowej: nMoving = liczba członów ruchomych, p5..p1 = liczba par wg odebranych więzów
  const [nMoving, setNMoving] = useState(3);
  const [p5, setP5] = useState(4); // 5 więzów (1 DOF = kl. I Millera)
  const [p4, setP4] = useState(0); // 4 więzy (2 DOF = kl. II Millera)
  const [p3, setP3] = useState(0); // 3 więzy (3 DOF = kl. III Millera)
  const [p2, setP2] = useState(0); // 2 więzy (4 DOF = kl. IV Millera)
  const [p1, setP1] = useState(0); // 1 więz  (5 DOF = kl. V Millera)

  const applyPreset = (preset) => {
    setMode(preset.mode);
    setNMoving(preset.nMoving);
    setP5(preset.p5);
    setP4(preset.p4);
    setP3(0);
    setP2(0);
    setP1(0);
    setActivePresetId(preset.id);
  };

  const handleManualChange = (setter) => (val) => {
    setActivePresetId(null);
    setter(val);
  };

  const resetDefaults = () => applyPreset(PRESETS[0]);

  const nTotal = nMoving + 1;
  const W =
    mode === '2d'
      ? 3 * nMoving - 2 * p5 - p4
      : 6 * nMoving - (5 * p5 + 4 * p4 + 3 * p3 + 2 * p2 + 1 * p1);

  // Budowanie wzoru i podstawienia w LaTeX
  const generalFormula =
    mode === '2d'
      ? notation === 'classic'
        ? 'W = 3n - 2p_5 - p_4'
        : 'W = 3(n - 1) - 2p_1 - 1p_2'
      : notation === 'classic'
        ? 'W = 6n - \\sum_{i=1}^{5} i \\cdot p_i = 6n - 5p_5 - 4p_4 - 3p_3 - 2p_2 - 1p_1'
        : 'W = 6(n - 1) - \\sum_{i=1}^{5} (6 - i) p_i = 6(n - 1) - 5p_1 - 4p_2 - 3p_3 - 2p_4 - 1p_5';

  const substitutionFormula =
    mode === '2d'
      ? notation === 'classic'
        ? `W = 3 \\cdot ${nMoving} - 2 \\cdot ${p5} - 1 \\cdot ${p4} = ${3 * nMoving} - ${2 * p5} - ${p4} = ${W}`
        : `W = 3(${nTotal} - 1) - 2 \\cdot ${p5} - 1 \\cdot ${p4} = ${3 * nMoving} - ${2 * p5} - ${p4} = ${W}`
      : notation === 'classic'
        ? `W = 6 \\cdot ${nMoving} - 5\\cdot${p5} - 4\\cdot${p4} - 3\\cdot${p3} - 2\\cdot${p2} - 1\\cdot${p1} = ${W}`
        : `W = 6(${nTotal} - 1) - 5\\cdot${p5} - 4\\cdot${p4} - 3\\cdot${p3} - 2\\cdot${p2} - 1\\cdot${p1} = ${W}`;

  // Diagnoza inżynierska
  let diagnosis = {
    title: '',
    detail: '',
    badgeClass: '',
    valueClass: '',
  };

  if (W === 1) {
    diagnosis = {
      title: 'Mechanizm o 1 stopniu swobody (jednobieżny)',
      detail: 'Wystarczy 1 napęd (człon czynny), aby jednoznacznie wymusić ruch całego mechanizmu.',
      badgeClass: 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300',
      valueClass: 'text-emerald-400',
    };
  } else if (W > 1) {
    diagnosis = {
      title: `Układ o ${W} stopniach swobody`,
      detail: `Do jednoznacznego sterowania potrzeba ${W} niezależnych napędów (chyba że część z nich to ruchliwość lokalna W_L).`,
      badgeClass: 'bg-sky-500/15 border-sky-500/40 text-sky-300',
      valueClass: 'text-sky-400',
    };
  } else if (W === 0) {
    diagnosis = {
      title: 'Kratownica / układ sztywny statycznie wyznaczalny (W = 0)',
      detail: 'Brak ruchu względnego w przypadku ogólnym. Ruch możliwy wyłącznie przy spełnieniu specjalnych warunków geometrycznych (więzy bierne).',
      badgeClass: 'bg-amber-500/15 border-amber-500/40 text-amber-300',
      valueClass: 'text-amber-400',
    };
  } else {
    diagnosis = {
      title: `Układ przesztywniony / statycznie niewyznaczalny (W = ${W} < 0)`,
      detail: `Układ ma ${Math.abs(W)} nadliczbowych ograniczeń względem układu sztywnego — w praktyce wymaga bardzo wysokich tolerancji lub posiada więzy bierne.`,
      badgeClass: 'bg-rose-500/15 border-rose-500/40 text-rose-300',
      valueClass: 'text-rose-400',
    };
  }

  const activePreset = PRESETS.find((p) => p.id === activePresetId);

  return (
    <section
      id="widget-kalkulator-w"
      className="my-8 scroll-mt-20 rounded-2xl border border-sky-500/30 bg-slate-900/80 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Kalkulator i tester ruchliwości mechanizmów (2D i 3D)
            </h4>
            <p className="text-xs text-slate-400">
              Zmieniaj liczbę członów i par lub wybierz gotowy mechanizm, aby zobaczyć wynik i diagnozę na żywo
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* 2D / 3D Switch */}
          <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setMode('2d')}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                mode === '2d'
                  ? 'bg-sky-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Płaski (2D)
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('3d');
                setActivePresetId(null);
              }}
              className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
                mode === '3d'
                  ? 'bg-sky-500 text-slate-950 font-bold'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Przestrzenny (3D)
            </button>
          </div>

          {/* Notation Switch */}
          <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
            <button
              type="button"
              onClick={() => setNotation('classic')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                notation === 'classic'
                  ? 'bg-slate-800 text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Wzór z więzami (p₅, p₄)
            </button>
            <button
              type="button"
              onClick={() => setNotation('miller')}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                notation === 'miller'
                  ? 'bg-slate-800 text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Zapis Millera (p₁, p₂)
            </button>
          </div>

          <button
            type="button"
            onClick={resetDefaults}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            title="Resetuj do czworoboku przegubowego"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* 4 Presets */}
        <div>
          <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-2">
            Gotowe presety (z podglądem schematu SVG)
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
            {PRESETS.map((preset) => {
              const selected = activePresetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => applyPreset(preset)}
                  className={`px-3 py-2 rounded-xl border text-left text-xs font-medium transition-all cursor-pointer ${
                    selected
                      ? 'bg-sky-500/15 border-sky-400/70 text-sky-200'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-900'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Workspace: Sliders + Live Output */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Controls */}
          <div className="lg:col-span-6 space-y-2.5">
            <ParamControl
              label={
                notation === 'classic'
                  ? 'Liczba członów ruchomych (n)'
                  : 'Łączna liczba członów z podstawą (n)'
              }
              sublabel={
                notation === 'classic'
                  ? `Łącznie z podstawą: ${nTotal} członów`
                  : `Członów ruchomych (n - 1): ${nMoving}`
              }
              value={notation === 'classic' ? nMoving : nTotal}
              min={notation === 'classic' ? 1 : 2}
              max={15}
              onChange={(v) => handleManualChange(setNMoving)(notation === 'classic' ? v : v - 1)}
            />

            <ParamControl
              label={
                notation === 'classic'
                  ? 'Pary klasy V — 5 więzów (p₅)'
                  : 'Pary klasy I — 1 DOF (p₁)'
              }
              sublabel={mode === '2d' ? 'Przeguby obrotowe i suwaki (odbierają po 2 DOF w 2D)' : 'Odbierają po 5 DOF w 3D (obrotowe, suwakowe, śrubowe)'}
              value={p5}
              min={0}
              max={15}
              onChange={handleManualChange(setP5)}
            />

            <ParamControl
              label={
                notation === 'classic'
                  ? 'Pary klasy IV — 4 więzy (p₄)'
                  : 'Pary klasy II — 2 DOF (p₂)'
              }
              sublabel={mode === '2d' ? 'Pary wyższe: krzywkowe, zębate (odbierają po 1 DOF w 2D)' : 'Odbierają po 4 DOF w 3D (walcowe, kuliste z palcem)'}
              value={p4}
              min={0}
              max={10}
              onChange={handleManualChange(setP4)}
            />

            {mode === '3d' && (
              <>
                <ParamControl
                  label={
                    notation === 'classic'
                      ? 'Pary klasy III — 3 więzy (p₃)'
                      : 'Pary klasy III — 3 DOF (p₃)'
                  }
                  sublabel="Przeguby kuliste, pary płaskie (odbierają po 3 DOF)"
                  value={p3}
                  min={0}
                  max={10}
                  onChange={handleManualChange(setP3)}
                />
                <ParamControl
                  label={
                    notation === 'classic'
                      ? 'Pary klasy II — 2 więzy (p₂)'
                      : 'Pary klasy IV — 4 DOF (p₄)'
                  }
                  sublabel="Walec na płaszczyźnie (odbierają po 2 DOF)"
                  value={p2}
                  min={0}
                  max={10}
                  onChange={handleManualChange(setP2)}
                />
                <ParamControl
                  label={
                    notation === 'classic'
                      ? 'Pary klasy I — 1 więz (p₁)'
                      : 'Pary klasy V — 5 DOF (p₅)'
                  }
                  sublabel="Kula na płaszczyźnie (odbierają po 1 DOF)"
                  value={p1}
                  min={0}
                  max={10}
                  onChange={handleManualChange(setP1)}
                />
              </>
            )}
          </div>

          {/* Live Results + SVG Preview */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            {/* Formula & Result Card */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  Podstawienie na żywo ({mode.toUpperCase()})
                </span>
                <span className="text-xs text-slate-400">
                  Wynik:{' '}
                  <strong className={`text-xl font-mono ${diagnosis.valueClass}`}>
                    W = {W}
                  </strong>
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/90 border border-slate-800/80 px-3 py-2 text-center text-sm">
                <KatexMath math={generalFormula} />
              </div>

              <div className="rounded-lg bg-slate-900/60 border border-slate-800 px-3 py-2.5 text-center text-sm overflow-x-auto">
                <KatexMath math={substitutionFormula} />
              </div>

              {/* Engineering diagnosis */}
              <div className={`rounded-xl border px-3.5 py-3 ${diagnosis.badgeClass}`}>
                <div className="text-xs font-bold">{diagnosis.title}</div>
                <p className="text-xs opacity-90 mt-1 leading-relaxed">{diagnosis.detail}</p>
              </div>
            </div>

            {/* SVG Schematic Preview */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 p-4">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                  {activePreset ? `Schemat: ${activePreset.label}` : 'Konfiguracja własna'}
                </span>
                <span className="text-[11px] font-mono text-slate-500">
                  {mode.toUpperCase()} · n_ruch={nMoving}
                </span>
              </div>

              {activePreset ? (
                <>
                  {activePreset.svg}
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">{activePreset.desc}</p>
                  {activePreset.extraNote && (
                    <p className="text-xs text-rose-300 mt-2 bg-rose-950/40 border border-rose-500/30 rounded-lg px-3 py-2">
                      {activePreset.extraNote}
                    </p>
                  )}
                </>
              ) : (
                <div className="py-5 text-center text-xs text-slate-400">
                  Edytujesz własny układ ({mode === '2d' ? 'płaski' : 'przestrzenny'}):{' '}
                  <span className="font-mono text-slate-200">
                    n_ruch = {nMoving}, p₅(I) = {p5}, p₄(II) = {p4}
                    {mode === '3d' ? `, p₃(III) = ${p3}, p₂(IV) = ${p2}, p₁(V) = ${p1}` : ''}
                  </span>
                  . Kliknij dowolny preset powyżej, aby zobaczyć jego schemat SVG.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
