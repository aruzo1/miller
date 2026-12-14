import { useState } from 'react';
import { Layers, Wrench, CheckCircle2, Lock } from 'lucide-react';
import KatexMath from './KatexMath';

const PAIRS = [
  {
    id: 'obrotowa',
    name: 'Para obrotowa',
    subtitle: 'Przegub walcowy (obrotowy)',
    dof: 1,
    constraints: 5,
    millerClass: 'I',
    artoClass: 'V',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: 'R_z',
    activeAxes: ['Rz'],
    coupled: false,
    example: 'Łożysko wału korbowego, zawias drzwiowy, sworzeń w oku korbowodu.',
    note: 'Pozwala wyłącznie na obrót jednego członu względem drugiego wokół ustalonej osi.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="25" y1="80" x2="78" y2="55" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <line x1="102" y1="55" x2="155" y2="30" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        <circle cx="90" cy="55" r="12" fill="#0f172a" stroke="#38bdf8" strokeWidth="3.5" />
        <path d="M 74 33 A 22 22 0 0 1 106 33" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrow-g)" />
        <text x="26" y="65" fill="#94a3b8" fontSize="12" fontFamily="JetBrains Mono">1</text>
        <text x="145" y="50" fill="#94a3b8" fontSize="12" fontFamily="JetBrains Mono">2</text>
        <defs>
          <marker id="arrow-g" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
        </defs>
      </svg>
    ),
  },
  {
    id: 'przesuwna',
    name: 'Para przesuwna',
    subtitle: 'Postępowa (pryzmatyczna)',
    dof: 1,
    constraints: 5,
    millerClass: 'I',
    artoClass: 'V',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: 'T_x',
    activeAxes: ['Tx'],
    coupled: false,
    example: 'Suwak prasy w prowadnicy pryzmatycznej, sanie suportu tokarki, tłoczysko z wpustem antyobrotowym.',
    note: 'Umożliwia wyłącznie ruch prostoliniowy wzdłuż prowadnicy; przekrój niekołowy blokuje obrót.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="20" y1="62" x2="160" y2="62" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="64" y="46" width="52" height="32" rx="3" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="66" y1="48" x2="114" y2="76" stroke="#64748b" strokeWidth="1.5" />
        <line x1="114" y1="48" x2="66" y2="76" stroke="#64748b" strokeWidth="1.5" />
        <line x1="90" y1="46" x2="90" y2="20" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M 65 94 L 115 94" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" markerEnd="url(#arrow-p)" markerStart="url(#arrow-p-rev)" />
        <text x="24" y="54" fill="#94a3b8" fontSize="12" fontFamily="JetBrains Mono">1</text>
        <text x="98" y="28" fill="#94a3b8" fontSize="12" fontFamily="JetBrains Mono">2</text>
        <defs>
          <marker id="arrow-p" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
          </marker>
          <marker id="arrow-p-rev" viewBox="0 0 10 10" refX="3" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 10 1 L 0 5 L 10 9 z" fill="#34d399" />
          </marker>
        </defs>
      </svg>
    ),
  },
  {
    id: 'srubowa',
    name: 'Para śrubowa',
    subtitle: 'Sprzężony obrót i przesuw',
    dof: 1,
    constraints: 5,
    millerClass: 'I',
    artoClass: 'V',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: '(T_x R_x)',
    activeAxes: ['Tx', 'Rx'],
    coupled: true,
    example: 'Śruba pociągowa tokarki z nakrętką, podnośnik śrubowy, imadło warsztatowe, śruba mikrometryczna.',
    note: 'Obrót i przesuw są sztywno sprzężone skokiem gwintu — to wciąż tylko 1 stopień swobody!',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="22" y1="55" x2="158" y2="55" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        {/* Gwint */}
        <path d="M 65 44 L 73 66 M 77 44 L 85 66 M 89 44 L 97 66 M 101 44 L 109 66 M 113 44 L 121 66" stroke="#94a3b8" strokeWidth="2" />
        {/* Nakrętka */}
        <rect x="74" y="37" width="38" height="36" rx="4" fill="#0f172a" fillOpacity="0.82" stroke="#e2e8f0" strokeWidth="3" />
        <path d="M 80 42 L 90 68 M 92 42 L 102 68" stroke="#38bdf8" strokeWidth="2" />
        {/* Strzałki sprzężone */}
        <path d="M 42 86 L 78 86" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 38 40 A 16 16 0 0 0 38 70" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <text x="128" y="88" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">(TxRx)</text>
      </svg>
    ),
  },
  {
    id: 'walcowa',
    name: 'Para walcowa',
    subtitle: 'Obrotowo-przesuwna',
    dof: 2,
    constraints: 4,
    millerClass: 'II',
    artoClass: 'IV',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: 'T_x, R_x',
    activeAxes: ['Tx', 'Rx'],
    coupled: false,
    example: 'Wałek okrągły w tulei bez pierścieni ustalających, tłok cylindryczny w gładkim cylindrze, amortyzator teleskopowy.',
    note: 'Wałek może niezależnie obracać się wokół osi oraz przesuwać wzdłuż tej samej osi.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="18" y1="55" x2="162" y2="55" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
        <rect x="64" y="38" width="52" height="34" rx="4" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="64" y1="55" x2="116" y2="55" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 4" />
        <path d="M 38 36 A 16 20 0 0 0 38 74" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 128 84 L 158 84" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" />
        <text x="26" y="92" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">Rx</text>
        <text x="134" y="76" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">Tx</text>
      </svg>
    ),
  },
  {
    id: 'kulista-z-palcem',
    name: 'Para kulista z palcem',
    subtitle: 'Przegub sferyczny z blokadą 1 obrotu',
    dof: 2,
    constraints: 4,
    millerClass: 'II',
    artoClass: 'IV',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: 'R_x, R_y',
    activeAxes: ['Rx', 'Ry'],
    coupled: false,
    example: 'Przegub kulisty z kołkiem prowadzącym w rowku (rys. 10a), joystick dwuosiowy, przegub Cardana jako para zastępcza.',
    note: 'Palec (kołek) w rowku czaszy blokuje obrót wokół własnej osi trzonu, pozostawiając 2 niezależne obroty.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <path d="M 65 65 A 25 25 0 1 0 115 65" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="90" cy="60" r="17" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="90" y1="43" x2="90" y2="16" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        {/* Palec blokujący */}
        <rect x="103" y="56" width="16" height="7" rx="2" fill="#f59e0b" />
        <text x="124" y="63" fill="#fbbf24" fontSize="10" fontFamily="JetBrains Mono">palec</text>
        <path d="M 50 40 A 26 26 0 0 1 70 22" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
        <text x="24" y="34" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">Rx, Ry</text>
      </svg>
    ),
  },
  {
    id: 'kulista',
    name: 'Para kulista',
    subtitle: 'Przegub sferyczny',
    dof: 3,
    constraints: 3,
    millerClass: 'III',
    artoClass: 'III',
    contact: 'Niższa (powierzchniowy)',
    motionsLatex: 'R_x, R_y, R_z',
    activeAxes: ['Rx', 'Ry', 'Rz'],
    coupled: false,
    example: 'Sworzeń kulowy wahacza i drążka kierowniczego w samochodzie, głowica kulowa statywu, staw biodrowy.',
    note: 'Kula w czaszy kulistej (rys. 7a) blokuje wszystkie 3 przesuwy, ale pozwala na 3 dowolne obroty.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <path d="M 64 62 A 26 26 0 1 0 116 62" stroke="#38bdf8" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="90" cy="60" r="18" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="90" y1="42" x2="90" y2="15" stroke="#e2e8f0" strokeWidth="4" strokeLinecap="round" />
        <path d="M 76 24 A 15 6 0 1 0 104 24" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M 52 50 A 38 38 0 0 1 68 25" stroke="#34d399" strokeWidth="2.2" strokeLinecap="round" />
        <text x="118" y="34" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">Rx,Ry,Rz</text>
      </svg>
    ),
  },
  {
    id: 'walec-plaszczyzna',
    name: 'Walec na płaszczyźnie',
    subtitle: 'Styk liniowy (para wyższa)',
    dof: 4,
    constraints: 2,
    millerClass: 'IV',
    artoClass: 'II',
    contact: 'Wyższa (styk liniowy)',
    motionsLatex: 'T_x, T_y, R_x, R_z',
    activeAxes: ['Tx', 'Ty', 'Rx', 'Rz'],
    coupled: false,
    example: 'Wałek toczny na płaskiej bieżni, styk koła walcowego z szyną lub płaską prowadnicą (Tabela 1).',
    note: 'Styk wzdłuż tworzącej odbiera tylko 1 przesuw w głąb płaszczyzny (Tz) oraz 1 obrót przechyłowy (Ry).',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="22" y1="82" x2="158" y2="82" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <path d="M 28 82 L 22 92 M 44 82 L 38 92 M 60 82 L 54 92 M 76 82 L 70 92 M 92 82 L 86 92 M 108 82 L 102 92 M 124 82 L 118 92 M 140 82 L 134 92" stroke="#475569" strokeWidth="2" />
        <ellipse cx="64" cy="54" rx="14" ry="26" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <path d="M 64 28 L 122 28 A 14 26 0 0 1 122 80 L 64 80" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <ellipse cx="64" cy="54" rx="14" ry="26" fill="#1e293b" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="64" y1="80" x2="122" y2="80" stroke="#34d399" strokeWidth="3.5" />
        <text x="128" y="45" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">4 DOF</text>
      </svg>
    ),
  },
  {
    id: 'kula-plaszczyzna',
    name: 'Kula na płaszczyźnie',
    subtitle: 'Styk punktowy (para wyższa)',
    dof: 5,
    constraints: 1,
    millerClass: 'V',
    artoClass: 'I',
    contact: 'Wyższa (styk punktowy)',
    motionsLatex: 'T_x, T_y, R_x, R_y, R_z',
    activeAxes: ['Tx', 'Ty', 'Rx', 'Ry', 'Rz'],
    coupled: false,
    example: 'Kulka w łożysku kulkowym oparta o płaską bieżnię, kulista końcówka popychacza na płaskiej krzywce (rys. 7c).',
    note: 'Odbiera tylko 1 stopień swobody (przesuw prostopadły do płaszczyzny Tz); aż 5 ruchów pozostaje swobodnych.',
    svg: (
      <svg viewBox="0 0 180 110" className="w-full h-28" fill="none">
        <line x1="26" y1="82" x2="154" y2="82" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <path d="M 34 82 L 28 92 M 52 82 L 46 92 M 70 82 L 64 92 M 88 82 L 82 92 M 106 82 L 100 92 M 124 82 L 118 92 M 142 82 L 136 92" stroke="#475569" strokeWidth="2" />
        <circle cx="90" cy="54" r="26" fill="#0f172a" stroke="#e2e8f0" strokeWidth="3" />
        <line x1="90" y1="28" x2="90" y2="10" stroke="#e2e8f0" strokeWidth="3.5" strokeLinecap="round" />
        <circle cx="90" cy="80" r="4.5" fill="#34d399" />
        <text x="122" y="52" fill="#34d399" fontSize="11" fontFamily="JetBrains Mono">5 DOF</text>
      </svg>
    ),
  },
];

const ALL_AXES = [
  { key: 'Tx', label: 'T_x' },
  { key: 'Ty', label: 'T_y' },
  { key: 'Tz', label: 'T_z' },
  { key: 'Rx', label: 'R_x' },
  { key: 'Ry', label: 'R_y' },
  { key: 'Rz', label: 'R_z' },
];

export default function KinematicPairsBoard() {
  const [selectedId, setSelectedId] = useState(PAIRS[0].id);
  const [convention, setConvention] = useState('miller'); // 'miller' | 'arto'

  const pair = PAIRS.find((p) => p.id === selectedId) || PAIRS[0];

  return (
    <section
      id="widget-tablica-par"
      className="my-8 scroll-mt-20 rounded-2xl border border-sky-500/30 bg-slate-900/80 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
            <Layers className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Interaktywna tablica par kinematycznych (klasy I–V)
            </h4>
            <p className="text-xs text-slate-400">
              Kliknij kafelek, aby zobaczyć klasę pary, odebrane więzy, symbol SVG i przykład z mechaniki
            </p>
          </div>
        </div>

        {/* Convention Toggle */}
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => setConvention('miller')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              convention === 'miller'
                ? 'bg-sky-500/20 text-sky-300 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Klasy Millera (wg DOF)
          </button>
          <button
            type="button"
            onClick={() => setConvention('arto')}
            className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
              convention === 'arto'
                ? 'bg-sky-500/20 text-sky-300 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Klasy Artobolewskiego (wg więzów)
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Clickable Tiles Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {PAIRS.map((item) => {
            const active = item.id === pair.id;
            const shownClass = convention === 'miller' ? item.millerClass : item.artoClass;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                  active
                    ? 'bg-sky-500/15 border-sky-400/70 shadow-md shadow-sky-950/50'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span
                    className={`text-[11px] font-mono px-1.5 py-0.5 rounded font-semibold ${
                      active
                        ? 'bg-sky-400/20 text-sky-200'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    Kl. {shownClass}
                  </span>
                  <span className="text-[11px] font-mono text-emerald-400">
                    {item.dof} DOF
                  </span>
                </div>
                <div className={`text-xs font-semibold leading-snug ${active ? 'text-white' : 'text-slate-200'}`}>
                  {item.name}
                </div>
                <div className="text-[11px] text-slate-400 truncate mt-0.5">
                  {item.constraints} więz{item.constraints === 1 ? '' : item.constraints < 5 ? 'y' : 'ów'}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Pair Detail Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 rounded-xl border border-slate-800 bg-slate-950/90 p-4">
          {/* SVG Diagram */}
          <div className="md:col-span-4 flex flex-col items-center justify-center rounded-xl border border-slate-800/80 bg-slate-900/70 p-4">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1">
              Symbol kinematyczny (SVG)
            </div>
            {pair.svg}
            <div className="mt-2 px-2.5 py-1 rounded-md bg-slate-950 border border-slate-800 text-xs text-sky-300">
              <KatexMath math={pair.motionsLatex} />
              {pair.coupled && <span className="ml-1.5 text-[11px] text-amber-300">(sprzężone)</span>}
            </div>
          </div>

          {/* Technical Properties */}
          <div className="md:col-span-8 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h5 className="text-lg font-bold text-white">{pair.name}</h5>
                <span className="text-xs text-slate-400">· {pair.subtitle}</span>
              </div>
              <p className="text-sm text-slate-300">{pair.note}</p>
            </div>

            {/* 3 Stat Badges */}
            <div className="grid grid-cols-3 gap-2.5">
              <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
                <div className="text-[11px] text-slate-400">Klasa pary</div>
                <div className="text-base font-bold text-sky-300 font-mono">
                  Klasa {convention === 'miller' ? pair.millerClass : pair.artoClass}
                </div>
                <div className="text-[10px] text-slate-500 mt-0.5">
                  {convention === 'miller'
                    ? `Artobolewski: kl. ${pair.artoClass}`
                    : `Miller: kl. ${pair.millerClass}`}
                </div>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
                <div className="text-[11px] text-slate-400">Stopnie swobody</div>
                <div className="text-base font-bold text-emerald-400 font-mono">{pair.dof}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">dozwolone ruchy</div>
              </div>
              <div className="rounded-lg bg-slate-900 border border-slate-800 p-2.5">
                <div className="text-[11px] text-slate-400">Odebrane więzy</div>
                <div className="text-base font-bold text-rose-400 font-mono">{pair.constraints}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{pair.contact}</div>
              </div>
            </div>

            {/* 6-axis visualizer */}
            <div>
              <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-1.5">
                Rozkład 6 stopni swobody w 3D
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {ALL_AXES.map((ax) => {
                  const isFree = pair.activeAxes.includes(ax.key);
                  return (
                    <div
                      key={ax.key}
                      className={`flex flex-col items-center justify-center py-1.5 rounded-lg border text-xs ${
                        isFree
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-900 border-slate-800 text-slate-500'
                      }`}
                    >
                      <KatexMath math={ax.label} />
                      <span className="mt-0.5">
                        {isFree ? (
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Lock className="w-3 h-3 text-slate-600" />
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mechanical example */}
            <div className="flex items-start gap-2.5 rounded-lg bg-slate-900/90 border border-slate-800 px-3 py-2.5 text-xs text-slate-300">
              <Wrench className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-slate-100">Przykład z mechaniki: </span>
                {pair.example}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
