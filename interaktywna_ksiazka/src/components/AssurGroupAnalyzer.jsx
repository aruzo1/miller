import { useState, useEffect, useMemo } from 'react';
import {
  Layers,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  AlertTriangle,
  CheckCircle2,
  SlidersHorizontal,
} from 'lucide-react';
import KatexMath from './KatexMath';

// ============================================================================
// Solvery kinematyki 2D (dokładne geometrycznie, 0/360 błędów)
// ============================================================================

function circleIntersect(x1, y1, r1, x2, y2, r2, pick = 'right') {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.hypot(dx, dy);
  if (d > r1 + r2 || d < Math.abs(r1 - r2) || d < 1e-9) return null;
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const xm = x1 + (a * dx) / d;
  const ym = y1 + (a * dy) / d;
  const p1 = { x: xm + (h * dy) / d, y: ym - (h * dx) / d };
  const p2 = { x: xm - (h * dy) / d, y: ym + (h * dx) / d };
  if (pick === 'left') return p1.x < p2.x ? p1 : p2;
  if (pick === 'right') return p1.x >= p2.x ? p1 : p2;
  if (pick === 'top') return p1.y < p2.y ? p1 : p2;
  return p1.y >= p2.y ? p1 : p2;
}

// 1. Kruszarka (Rys. 36) — czworobok korbowo-wahaczowy
function solveCrusher(deg) {
  const phi = (deg * Math.PI) / 180;
  const O2 = { x: 84, y: 66 };
  const O4 = { x: 74, y: 164 };
  const L2 = 20;
  const L3 = 96;
  const L4 = 72;

  const A = { x: O2.x + L2 * Math.cos(phi), y: O2.y + L2 * Math.sin(phi) };
  const B = circleIntersect(A.x, A.y, L3, O4.x, O4.y, L4, 'right') || { x: 145, y: 164 };
  return { O2, O4, A, B };
}

// 2. Nożyce do blachy (Rys. 37) — 6-członowy mechanizm III klasy
function solveShears(deg) {
  const phi = (deg * Math.PI) / 180;
  const O2 = { x: 66, y: 98 };
  const L2 = 15;
  const L3 = 74;
  const O5 = { x: 204, y: 34 };
  const L5 = 68;
  const O6 = { x: 62, y: 196 };
  const L6 = 136;
  const cCB = 88;
  const cCA = 68;
  const alpha = (-35 * Math.PI) / 180;

  const A = { x: O2.x + L2 * Math.cos(phi), y: O2.y + L2 * Math.sin(phi) };

  const evalTri = (th6) => {
    const PC = { x: O6.x + L6 * Math.cos(th6), y: O6.y + L6 * Math.sin(th6) };
    const PB = circleIntersect(PC.x, PC.y, cCB, O5.x, O5.y, L5, 'left');
    if (!PB) return null;
    const ux = (PB.x - PC.x) / cCB;
    const uy = (PB.y - PC.y) / cCB;
    const ca = Math.cos(alpha);
    const sa = Math.sin(alpha);
    const PA = {
      x: PC.x + cCA * (ux * ca - uy * sa),
      y: PC.y + cCA * (ux * sa + uy * ca),
    };
    return { PC, PB, PA };
  };

  let prevTh = null;
  let prevF = null;
  let solvedTh = (-16 * Math.PI) / 180;

  for (let i = 0; i <= 60; i++) {
    const th = ((-30 + (27 * i) / 60) * Math.PI) / 180;
    const res = evalTri(th);
    if (!res) continue;
    const f = Math.hypot(res.PA.x - A.x, res.PA.y - A.y) - L3;
    if (prevF !== null && prevF * f <= 0) {
      let lo = prevTh;
      let hi = th;
      let flo = prevF;
      for (let it = 0; it < 20; it++) {
        const mid = 0.5 * (lo + hi);
        const rm = evalTri(mid);
        const fm = Math.hypot(rm.PA.x - A.x, rm.PA.y - A.y) - L3;
        if (flo * fm <= 0) hi = mid;
        else {
          lo = mid;
          flo = fm;
        }
      }
      solvedTh = 0.5 * (lo + hi);
      break;
    }
    prevTh = th;
    prevF = f;
  }

  const tri = evalTri(solvedTh) || evalTri((-16 * Math.PI) / 180);
  return { O2, O5, O6, A, PA: tri.PA, PB: tri.PB, PC: tri.PC };
}

// 3. Sześcioczłonowy szeregowy (dwie grupy II klasy — pułapka!)
function solveDoubleClass2(deg) {
  const phi = (deg * Math.PI) / 180;
  const O2 = { x: 52, y: 148 };
  const O4 = { x: 144, y: 168 };
  const O6 = { x: 256, y: 164 };
  const L2 = 22;
  const L3 = 96;
  const L4 = 74;
  const L5 = 108;
  const L6 = 78;

  const A = { x: O2.x + L2 * Math.cos(phi), y: O2.y + L2 * Math.sin(phi) };
  const B = circleIntersect(A.x, A.y, L3, O4.x, O4.y, L4, 'top') || { x: 140, y: 94 };
  const C = circleIntersect(B.x, B.y, L5, O6.x, O6.y, L6, 'top') || { x: 244, y: 88 };
  return { O2, O4, O6, A, B, C };
}

// ============================================================================
// Metadane mechanizmów i kroków dekompozycji
// ============================================================================

const MECHANISMS = [
  {
    id: 'crusher',
    title: 'Kruszarka do skał',
    ref: 'Rys. 36 · Klasa II',
    totalLinks: 4,
    mechClass: 'II',
    badgeColor: 'sky',
    groups: [
      {
        name: 'Grupa Assura II klasy (dwuczłon)',
        members: 'człony 3 i 4',
        k: 2,
        p1: 3,
        klass: 'II',
        color: 'emerald',
      },
    ],
    steps: [
      {
        title: 'Krok 0: Cały mechanizm w ruchu',
        desc: 'Czworobok przegubowy kruszarki (Rys. 36a): podstawa (1), korba czynna (2), ruchoma szczęka/łącznik (3) oraz wahacz (4). Przesuń suwak kąta φ₂ lub kliknij Animuj.',
        math: 'n = 4,\\quad p_1 = 4 \\implies W = 3(4 - 1) - 2 \\cdot 4 = 1',
      },
      {
        title: 'Krok 1: Wydziel człon czynny (mechanizm I klasy)',
        desc: 'Odłączamy korbę czynną (2) wraz z podstawą (1). To tzw. mechanizm I klasy (1 człon ruchomy, 1 para obrotowa, W = 1).',
        math: 'W_{\\text{czynny}} = 3 \\cdot 1 - 2 \\cdot 1 = 1\\quad (\\text{mechanizm I klasy})',
      },
      {
        title: 'Krok 2: Wyodrębnij pozostałą grupę Assura',
        desc: 'Po odłączeniu korby (2) pozostaje dwuczłon (3–4) połączony parą wewnętrzną oraz zakończony dwiema parami zewnętrznymi (Rys. 36c).',
        math: 'k = 2,\\quad p_1 = 3 \\implies 3k = 6 = 2p_1\\quad (\\text{grupa II klasy, postać 1})',
      },
      {
        title: 'Krok 3: Test sztywności i werdykt klasy',
        desc: 'Po podłączeniu par zewnętrznych dwuczłonu (3–4) do nieruchomej podstawy układ staje się sztywnym trójkątem (W = 0). Najwyższa klasa grupy = II → mechanizm II klasy.',
        math: 'W_{\\text{grupy}} = 3 \\cdot 2 - 2 \\cdot 3 = 0 \\implies \\textbf{Mechanizm II klasy}',
      },
    ],
  },
  {
    id: 'shears',
    title: 'Nożyce do blachy',
    ref: 'Rys. 37 · Klasa III',
    totalLinks: 6,
    mechClass: 'III',
    badgeColor: 'amber',
    groups: [
      {
        name: 'Grupa Assura III klasy (czteroczłon)',
        members: 'człony 3, 4 (bazowy trójwęzłowy), 5 i 6',
        k: 4,
        p1: 6,
        klass: 'III',
        color: 'amber',
      },
    ],
    steps: [
      {
        title: 'Krok 0: Cały mechanizm w ruchu',
        desc: 'Sześcioczłonowy mechanizm nożyc do blachy (Rys. 37a): podstawa (1), korba czynna (2), łącznik (3), człon trójwęzłowy (4), ramię (5) oraz dźwignia noża (6).',
        math: 'n = 6,\\quad p_1 = 7 \\implies W = 3(6 - 1) - 2 \\cdot 7 = 1',
      },
      {
        title: 'Krok 1: Wydziel człon czynny (mechanizm I klasy)',
        desc: 'Odłączamy napędzaną korbę (2) na podstawie (1) (Rys. 37b). Pozostają 4 człony (3, 4, 5, 6) oraz 6 par obrotowych (3 wewnętrzne i 3 zewnętrzne).',
        math: 'W_{\\text{czynny}} = 3 \\cdot 1 - 2 \\cdot 1 = 1\\quad (\\text{mechanizm I klasy})',
      },
      {
        title: 'Krok 2: Wyodrębnij nierozkładalną grupę III klasy',
        desc: 'Z członów 3–4–5–6 nie da się odłączyć żadnego dwuczłonu II klasy (człon 4 jest trójwęzłowym „rdzeniem” spinającym trzy ramiona). To jedna grupa III klasy (Rys. 37c).',
        math: 'k = 4,\\quad p_1 = 6 \\implies 3k = 12 = 2p_1\\quad (\\text{grupa III klasy})',
      },
      {
        title: 'Krok 3: Test sztywności i werdykt klasy',
        desc: 'Po przypięciu trzech par zewnętrznych grupy (3–4–5–6) do podstawy powstaje sztywna konstrukcja (W = 0). O klasie decyduje grupa III klasy → mechanizm III klasy.',
        math: 'W_{\\text{grupy}} = 3 \\cdot 4 - 2 \\cdot 6 = 0 \\implies \\textbf{Mechanizm III klasy}',
      },
    ],
  },
  {
    id: 'double-c2',
    title: '6-członowy szeregowy (pułapka!)',
    ref: 'Dwie grupy II kl. · Klasa II',
    totalLinks: 6,
    mechClass: 'II',
    badgeColor: 'emerald',
    groups: [
      {
        name: '1. grupa II klasy',
        members: 'dwuczłon 3–4',
        k: 2,
        p1: 3,
        klass: 'II',
        color: 'emerald',
      },
      {
        name: '2. grupa II klasy',
        members: 'dwuczłon 5–6',
        k: 2,
        p1: 3,
        klass: 'II',
        color: 'violet',
      },
    ],
    steps: [
      {
        title: 'Krok 0: Cały mechanizm w ruchu (6 członów — jak nożyce!)',
        desc: 'Ten mechanizm ma dokładnie tyle samo członów (n = 6) i par (p₁ = 7) co nożyce z Rys. 37! Sprawdźmy, czy też należy do III klasy.',
        math: 'n = 6,\\quad p_1 = 7 \\implies W = 3(6 - 1) - 2 \\cdot 7 = 1',
      },
      {
        title: 'Krok 1: Wydziel człon czynny (mechanizm I klasy)',
        desc: 'Odłączamy korbę czynną (2) od podstawy (1). Pozostają cztery człony (3, 4, 5, 6), lecz tym razem NIE ma centralnego członu trójwęzłowego wiążącego trzy zewnętrzne ramiona.',
        math: 'k_{\\text{reszta}} = 4,\\quad p_{1,\\text{reszta}} = 6',
      },
      {
        title: 'Krok 2: Rozłóż na dwie osobne grupy II klasy!',
        desc: 'Zaczynając od końca łańcucha, łatwo odłączamy dwuczłon (5–6) [k=2, p₁=3], a po nim zostaje drugi dwuczłon (3–4) [k=2, p₁=3]. Układ rozpada się na dwie grupy II klasy!',
        math: '(k=2, p_1=3) + (k=2, p_1=3) \\implies \\text{dwie grupy II klasy}',
      },
      {
        title: 'Krok 3: Werdykt — to jest mechanizm II klasy!',
        desc: 'Klasy grup się NIE sumują! O klasie mechanizmu decyduje najwyższa klasa pojedynczej grupy Assura. Najwyższa klasa = II → mechanizm II klasy (pułapka egzaminacyjna!).',
        math: '\\max(\\text{II},\\; \\text{II}) = \\text{II} \\implies \\textbf{Mechanizm II klasy}',
      },
    ],
  },
];

// ============================================================================
// Dane dla Trybu B: Konstruktor postaci grupy II klasy (Rys. 34b)
// ============================================================================

function classifyDyad(a, b, c) {
  const key = `${a}-${b}-${c}`;
  if (key === 'R-R-R') {
    return {
      formNum: 1,
      valid: true,
      name: 'Postać 1 (R–R–R)',
      mirrorNote: null,
      example: 'Czworobok przegubowy, mechanizm kruszarki do skał (Rys. 36c).',
      desc: 'Trzy pary obrotowe — dwa łączniki połączone przegubem wewnętrznym B i podpinane przegubami A oraz C.',
    };
  }
  if (key === 'P-R-R' || key === 'R-R-P') {
    return {
      formNum: 2,
      valid: true,
      name: 'Postać 2 (P–R–R)',
      mirrorNote: key === 'R-R-P' ? 'Lustrzane odbicie układu P–R–R (ta sama postać 2 z Rys. 34b).' : null,
      example: 'Mechanizm korbowo-wodzikowy silnika spalinowego (korbowód + suwak/tłok).',
      desc: 'Jedna para zewnętrzna postępowa (suwak), para wewnętrzna obrotowa oraz druga para zewnętrzna obrotowa.',
    };
  }
  if (key === 'R-P-R') {
    return {
      formNum: 3,
      valid: true,
      name: 'Postać 3 (R–P–R)',
      mirrorNote: null,
      example: 'Mechanizm jarzmowy (wahacz z suwakiem) lub siłownik hydrauliczny mocowany na obu końcach przegubowo.',
      desc: 'Dwie pary zewnętrzne obrotowe, a pomiędzy członami grupy — para wewnętrzna postępowa (tłok w cylindrze / kamień w jarzmie).',
    };
  }
  if (key === 'P-R-P') {
    return {
      formNum: 4,
      valid: true,
      name: 'Postać 4 (P–R–P)',
      mirrorNote: null,
      example: 'Mechanizm elipsografu, krzyżowe prowadnice suwakowe połączone łącznikiem.',
      desc: 'Obie pary zewnętrzne są postępowe (dwa suwaki), a w środku łączy je przegub obrotowy B.',
    };
  }
  if (key === 'R-P-P' || key === 'P-P-R') {
    return {
      formNum: 5,
      valid: true,
      name: 'Postać 5 (R–P–P)',
      mirrorNote: key === 'P-P-R' ? 'Lustrzane odbicie układu R–P–P (ta sama postać 5 z Rys. 34b).' : null,
      example: 'Mechanizm jarzmowy z wyjściowym suwakiem (np. strugarka poprzeczna).',
      desc: 'Jedna para zewnętrzna obrotowa, para wewnętrzna postępowa oraz druga para zewnętrzna postępowa.',
    };
  }
  return {
    formNum: 6,
    valid: false,
    name: 'Postać 6 (P–P–P) — przypadek osobliwy!',
    mirrorNote: null,
    example: 'Na Rys. 34b celowo narysowana linią przerywaną — nie stanowi poprawnej grupy Assura.',
    desc: 'Choć równanie 3·2 − 2·3 = 0 jest formalnie spełnione, w układzie płaskim 3 pary postępowe powielają blokadę obrotu Rz (1 więz bierny Rb = 1), więc układ podpięty do podstawy nie jest sztywny (Wrz = 1)!',
  };
}

// Pomocniczy symbol podpory kreskowanej w SVG
function GroundSupport({ x, y, flip = false }) {
  const dir = flip ? -1 : 1;
  return (
    <g>
      <path
        d={`M ${x} ${y} L ${x - 9} ${y + 11 * dir} L ${x + 9} ${y + 11 * dir} Z`}
        fill="#0f172a"
        stroke="#64748b"
        strokeWidth="1.7"
      />
      <line x1={x - 14} y1={y + 11 * dir} x2={x + 14} y2={y + 11 * dir} stroke="#64748b" strokeWidth="2" />
      <path
        d={`M ${x - 10} ${y + 11 * dir} L ${x - 14} ${y + 17 * dir} M ${x - 3} ${y + 11 * dir} L ${x - 7} ${y + 17 * dir} M ${x + 4} ${y + 11 * dir} L ${x} ${y + 17 * dir} M ${x + 11} ${y + 11 * dir} L ${x + 7} ${y + 17 * dir}`}
        stroke="#64748b"
        strokeWidth="1.4"
      />
    </g>
  );
}

// ============================================================================
// Główny komponent
// ============================================================================

export default function AssurGroupAnalyzer() {
  const [mode, setMode] = useState('decompose'); // 'decompose' | 'builder'
  const [mechId, setMechId] = useState('crusher');
  const [step, setStep] = useState(0); // 0..3
  const [angle, setAngle] = useState(35);
  const [playing, setPlaying] = useState(false);

  // Stan dla Trybu B (konstruktor grupy II klasy)
  const [jointA, setJointA] = useState('R');
  const [jointB, setJointB] = useState('R');
  const [jointC, setJointC] = useState('R');

  const mech = useMemo(() => MECHANISMS.find((m) => m.id === mechId) || MECHANISMS[0], [mechId]);

  useEffect(() => {
    if (!playing || mode !== 'decompose') return undefined;
    const id = window.setInterval(() => {
      setAngle((prev) => (prev + 3) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [playing, mode]);

  const handleSelectMech = (id) => {
    setMechId(id);
    setStep(0);
  };

  // Rozwiązania kinematyczne dla aktualnego kąta
  const crusherPts = useMemo(() => solveCrusher(angle), [angle]);
  const shearsPts = useMemo(() => solveShears(angle), [angle]);
  const doublePts = useMemo(() => solveDoubleClass2(angle), [angle]);

  const dyadInfo = useMemo(() => classifyDyad(jointA, jointB, jointC), [jointA, jointB, jointC]);

  // Przesunięcie graficzne (rozsunięcie członów) w krokach 1..3
  const splitOffset = step === 0 ? 0 : step === 1 ? 18 : 34;

  const renderMechanismSvg = () => {
    if (mechId === 'crusher') {
      const { O2, O4, A, B } = crusherPts;
      const gShift = splitOffset;
      return (
        <svg viewBox="0 0 340 220" className="w-full h-56 sm:h-64" fill="none">
          {/* Nieruchoma szczęka (kontekst kruszarki, wygaszana przy dekompozycji) */}
          <g opacity={step === 0 ? 0.85 : 0.2}>
            <polygon points="222,40 242,40 218,182 198,182" fill="#1e293b" stroke="#64748b" strokeWidth="1.8" />
            <line x1="34" y1="192" x2="262" y2="192" stroke="#64748b" strokeWidth="2.5" />
            <path d="M 42 192 L 36 200 M 72 192 L 66 200 M 102 192 L 96 200 M 132 192 L 126 200 M 162 192 L 156 200 M 192 192 L 186 200 M 222 192 L 216 200 M 252 192 L 246 200" stroke="#64748b" strokeWidth="1.5" />
          </g>

          {/* Okrąg obrotu korby 2 */}
          <circle cx={O2.x} cy={O2.y} r="20" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />

          {/* CZŁON CZYNNY (Mechanizm I klasy: 1 + 2) */}
          <g opacity={step === 2 ? 0.45 : 1}>
            <GroundSupport x={O2.x} y={O2.y} />
            <line x1={O2.x} y1={O2.y} x2={A.x} y2={A.y} stroke="#38bdf8" strokeWidth="5" strokeLinecap="round" />
            <circle cx={O2.x} cy={O2.y} r="6" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.6" />
            <circle cx={A.x} cy={A.y} r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <text x={O2.x - 24} y={O2.y - 12} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              2 (I kl.)
            </text>
          </g>

          {/* GRUPA ASSURA II KLASY (człony 3 i 4) */}
          <g transform={`translate(${gShift}, 0)`} opacity={step === 1 ? 0.35 : 1}>
            {step >= 2 && (
              <rect
                x={Math.min(O4.x, A.x, B.x) - 20}
                y={Math.min(A.y, B.y) - 18}
                width={Math.max(O4.x, A.x, B.x) - Math.min(O4.x, A.x, B.x) + 46}
                height={Math.max(O4.y, B.y) - Math.min(A.y, B.y) + 40}
                rx="16"
                fill="#10b981"
                fillOpacity="0.08"
                stroke="#34d399"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
            )}

            {/* W kroku 3: podstawa zamykająca pary zewnętrzne A i O4 -> test W = 0 */}
            {step === 3 && (
              <g>
                <line x1={A.x} y1={A.y} x2={O4.x} y2={O4.y} stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5 3" />
                <text x={(A.x + O4.x) / 2 - 42} y={(A.y + O4.y) / 2} fill="#fbbf24" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
                  W = 0
                </text>
              </g>
            )}

            {/* Podpora O4 w kroku 0 lub 3 */}
            {(step === 0 || step === 3) && <GroundSupport x={O4.x} y={O4.y} />}

            {/* Człon 3 (szczęka) i 4 (wahacz) */}
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />
            <line x1={O4.x} y1={O4.y} x2={B.x} y2={B.y} stroke="#34d399" strokeWidth="5" strokeLinecap="round" />

            {/* Pary kinematyczne */}
            <circle cx={A.x} cy={A.y} r="5.5" fill="#0f172a" stroke={step >= 2 ? '#fbbf24' : '#34d399'} strokeWidth="2.5" />
            <circle cx={B.x} cy={B.y} r="5.5" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />
            <circle cx={O4.x} cy={O4.y} r="5.5" fill="#0f172a" stroke={step >= 2 ? '#fbbf24' : '#34d399'} strokeWidth="2.5" />

            <text x={(A.x + B.x) / 2 + 8} y={(A.y + B.y) / 2} fill="#6ee7b7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              3
            </text>
            <text x={(O4.x + B.x) / 2} y={(O4.y + B.y) / 2 + 16} fill="#6ee7b7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              4
            </text>
            {step >= 2 && (
              <text x={B.x + 12} y={A.y + 10} fill="#34d399" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
                II kl. (k=2, p₁=3)
              </text>
            )}
          </g>
        </svg>
      );
    }

    if (mechId === 'shears') {
      const { O2, O5, O6, A, PA, PB, PC } = shearsPts;
      const gShift = splitOffset * 1.15;
      return (
        <svg viewBox="0 0 340 230" className="w-full h-56 sm:h-64" fill="none">
          {/* Okrąg obrotu korby 2 */}
          <circle cx={O2.x} cy={O2.y} r="15" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />

          {/* CZŁON CZYNNY (korba 2 + podstawa 1) */}
          <g opacity={step === 2 ? 0.45 : 1}>
            <GroundSupport x={O2.x} y={O2.y} />
            <line x1={O2.x} y1={O2.y} x2={A.x} y2={A.y} stroke="#38bdf8" strokeWidth="4.8" strokeLinecap="round" />
            <circle cx={O2.x} cy={O2.y} r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <circle cx={A.x} cy={A.y} r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
            <text x={O2.x - 24} y={O2.y - 18} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              2 (I kl.)
            </text>
          </g>

          {/* GRUPA ASSURA III KLASY (człony 3, 4, 5, 6) */}
          <g transform={`translate(${gShift}, 0)`} opacity={step === 1 ? 0.35 : 1}>
            {step >= 2 && (
              <rect
                x={Math.min(A.x, O6.x) - 16}
                y={O5.y - 16}
                width={Math.max(O5.x, PC.x) - Math.min(A.x, O6.x) + 46}
                height={O6.y - O5.y + 36}
                rx="18"
                fill="#f59e0b"
                fillOpacity="0.08"
                stroke="#fbbf24"
                strokeWidth="1.8"
                strokeDasharray="6 4"
              />
            )}

            {/* Podpory O5 i O6 */}
            {(step === 0 || step === 3) && (
              <>
                <GroundSupport x={O5.x} y={O5.y} flip />
                <GroundSupport x={O6.x} y={O6.y} />
              </>
            )}

            {/* W kroku 3: symboliczne zamknięcie pary zewnętrznej A z podstawą */}
            {step === 3 && (
              <>
                <GroundSupport x={A.x} y={A.y} />
                <text x={O6.x + 28} y={O6.y - 24} fill="#fbbf24" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
                  W = 3·4 − 2·6 = 0
                </text>
              </>
            )}

            {/* Centralny człon trójwęzłowy 4 */}
            <polygon
              points={`${PA.x},${PA.y} ${PB.x},${PB.y} ${PC.x},${PC.y}`}
              fill="#f59e0b"
              fillOpacity="0.24"
              stroke="#fbbf24"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
            {/* Ramiona 3, 5, 6 */}
            <line x1={A.x} y1={A.y} x2={PA.x} y2={PA.y} stroke="#fcd34d" strokeWidth="4.2" strokeLinecap="round" />
            <line x1={PB.x} y1={PB.y} x2={O5.x} y2={O5.y} stroke="#fcd34d" strokeWidth="4.2" strokeLinecap="round" />
            <line x1={PC.x} y1={PC.y} x2={O6.x} y2={O6.y} stroke="#fcd34d" strokeWidth="4.5" strokeLinecap="round" />

            {/* Węzły wewnętrzne (PA, PB, PC) */}
            {[PA, PB, PC].map((pt, i) => (
              <circle key={`in-${i}`} cx={pt.x} cy={pt.y} r="5" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.4" />
            ))}
            {/* Węzły zewnętrzne (A, O5, O6) */}
            {[A, O5, O6].map((pt, i) => (
              <circle
                key={`ext-${i}`}
                cx={pt.x}
                cy={pt.y}
                r="5.5"
                fill="#0f172a"
                stroke={step >= 2 ? '#34d399' : '#fcd34d'}
                strokeWidth="2.5"
              />
            ))}

            {/* Etykiety członów */}
            <text x={(A.x + PA.x) / 2 - 4} y={(A.y + PA.y) / 2 - 8} fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              3
            </text>
            <text x={(PA.x + PB.x + PC.x) / 3 - 3} y={(PA.y + PB.y + PC.y) / 3 + 4} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              4
            </text>
            <text x={(PB.x + O5.x) / 2 - 14} y={(PB.y + O5.y) / 2} fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              5
            </text>
            <text x={(PC.x + O6.x) / 2} y={(PC.y + O6.y) / 2 + 16} fill="#fde68a" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
              6
            </text>
            {step >= 2 && (
              <text x={PC.x + 8} y={PB.y + 8} fill="#fbbf24" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
                III kl.
              </text>
            )}
          </g>
        </svg>
      );
    }

    // 3. Sześcioczłonowy szeregowy (dwie grupy II klasy)
    const { O2, O4, O6, A, B, C } = doublePts;
    const shift1 = step === 0 ? 0 : step === 1 ? 10 : 18;
    const shift2 = step === 0 ? 0 : step === 1 ? 10 : 38;
    return (
      <svg viewBox="0 0 340 220" className="w-full h-56 sm:h-64" fill="none">
        <circle cx={O2.x} cy={O2.y} r="22" stroke="#38bdf8" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.5" />

        {/* Człon czynny (2) */}
        <g opacity={step === 2 ? 0.45 : 1}>
          <GroundSupport x={O2.x} y={O2.y} />
          <line x1={O2.x} y1={O2.y} x2={A.x} y2={A.y} stroke="#38bdf8" strokeWidth="4.8" strokeLinecap="round" />
          <circle cx={O2.x} cy={O2.y} r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx={A.x} cy={A.y} r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <text x={O2.x - 16} y={O2.y - 28} fill="#38bdf8" fontSize="10.5" fontFamily="JetBrains Mono" fontWeight="bold">
            2 (I kl.)
          </text>
        </g>

        {/* Pierwsza grupa II klasy (3–4) */}
        <g transform={`translate(${shift1}, 0)`} opacity={step === 1 ? 0.35 : 1}>
          {step >= 2 && (
            <rect
              x={Math.min(A.x, B.x, O4.x) - 14}
              y={Math.min(A.y, B.y) - 16}
              width={Math.max(A.x, B.x, O4.x) - Math.min(A.x, B.x, O4.x) + 30}
              height={O4.y - Math.min(A.y, B.y) + 32}
              rx="14"
              fill="#10b981"
              fillOpacity="0.09"
              stroke="#34d399"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
          )}
          {(step === 0 || step === 3) && <GroundSupport x={O4.x} y={O4.y} />}
          {step === 3 && <GroundSupport x={A.x} y={A.y} />}
          <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={B.x} y1={B.y} x2={O4.x} y2={O4.y} stroke="#34d399" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx={A.x} cy={A.y} r="5" fill="#0f172a" stroke="#34d399" strokeWidth="2.4" />
          <circle cx={B.x} cy={B.y} r="5" fill="#0f172a" stroke="#34d399" strokeWidth="2.4" />
          <circle cx={O4.x} cy={O4.y} r="5" fill="#0f172a" stroke="#34d399" strokeWidth="2.4" />
          <text x={(A.x + B.x) / 2 - 4} y={(A.y + B.y) / 2 - 8} fill="#6ee7b7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
            3
          </text>
          <text x={(B.x + O4.x) / 2 + 8} y={(B.y + O4.y) / 2} fill="#6ee7b7" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
            4
          </text>
          {step >= 2 && (
            <text x={B.x - 24} y={B.y - 22} fill="#34d399" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              II kl. (#1)
            </text>
          )}
        </g>

        {/* Druga grupa II klasy (5–6) */}
        <g transform={`translate(${shift2}, 0)`} opacity={step === 1 ? 0.35 : 1}>
          {step >= 2 && (
            <rect
              x={Math.min(B.x, C.x, O6.x) - 14}
              y={Math.min(B.y, C.y) - 16}
              width={Math.max(B.x, C.x, O6.x) - Math.min(B.x, C.x, O6.x) + 30}
              height={O6.y - Math.min(B.y, C.y) + 32}
              rx="14"
              fill="#a78bfa"
              fillOpacity="0.09"
              stroke="#a78bfa"
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
          )}
          {(step === 0 || step === 3) && <GroundSupport x={O6.x} y={O6.y} />}
          {step === 3 && <GroundSupport x={B.x} y={B.y} />}
          <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke="#c4b5fd" strokeWidth="4.5" strokeLinecap="round" />
          <line x1={C.x} y1={C.y} x2={O6.x} y2={O6.y} stroke="#c4b5fd" strokeWidth="4.5" strokeLinecap="round" />
          <circle cx={B.x} cy={B.y} r="5" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.4" />
          <circle cx={C.x} cy={C.y} r="5" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.4" />
          <circle cx={O6.x} cy={O6.y} r="5" fill="#0f172a" stroke="#a78bfa" strokeWidth="2.4" />
          <text x={(B.x + C.x) / 2 - 4} y={(B.y + C.y) / 2 - 8} fill="#ddd6fe" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
            5
          </text>
          <text x={(C.x + O6.x) / 2 + 8} y={(C.y + O6.y) / 2} fill="#ddd6fe" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
            6
          </text>
          {step >= 2 && (
            <text x={C.x - 32} y={C.y - 22} fill="#c4b5fd" fontSize="10" fontFamily="JetBrains Mono" fontWeight="bold">
              II kl. (#2)
            </text>
          )}
        </g>
      </svg>
    );
  };

  // SVG konstruktora grupy II klasy (Tryb B)
  const renderDyadSvg = () => {
    const strokeCol = dyadInfo.valid ? '#38bdf8' : '#fb7185';
    const dash = dyadInfo.valid ? undefined : '7 5';
    const Ax = 74;
    const Ay = 148;
    const Bx = 160;
    const By = 68;
    const Cx = 266;
    const Cy = 112;

    return (
      <svg viewBox="0 0 340 200" className="w-full h-52" fill="none">
        {/* Człony A-B i B-C */}
        <line x1={Ax} y1={Ay} x2={Bx} y2={By} stroke={strokeCol} strokeWidth="4.5" strokeDasharray={dash} strokeLinecap="round" />
        <line x1={Bx} y1={By} x2={Cx} y2={Cy} stroke={strokeCol} strokeWidth="4.5" strokeDasharray={dash} strokeLinecap="round" />

        {/* Węzeł A (zewnętrzny) */}
        {jointA === 'R' ? (
          <circle cx={Ax} cy={Ay} r="9" fill="#0f172a" stroke={strokeCol} strokeWidth="3" strokeDasharray={dash} />
        ) : (
          <g transform={`translate(${Ax}, ${Ay}) rotate(-43)`}>
            <rect x="-15" y="-10" width="30" height="20" rx="3" fill="#0f172a" stroke={strokeCol} strokeWidth="2.8" strokeDasharray={dash} />
            <line x1="-24" y1="15" x2="24" y2="15" stroke="#64748b" strokeWidth="2" />
          </g>
        )}
        <text x={Ax - 32} y={Ay + 6} fill="#e2e8f0" fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">
          A ({jointA})
        </text>

        {/* Węzeł B (wewnętrzny) */}
        {jointB === 'R' ? (
          <circle cx={Bx} cy={By} r="9" fill="#0f172a" stroke={dyadInfo.valid ? '#34d399' : '#fb7185'} strokeWidth="3" strokeDasharray={dash} />
        ) : (
          <g transform={`translate(${Bx}, ${By}) rotate(-43)`}>
            <line x1="-22" y1="0" x2="28" y2="0" stroke={strokeCol} strokeWidth="3.5" strokeDasharray={dash} />
            <rect x="-14" y="-10" width="28" height="20" rx="3" fill="#0f172a" stroke={dyadInfo.valid ? '#34d399' : '#fb7185'} strokeWidth="2.8" strokeDasharray={dash} />
          </g>
        )}
        <text x={Bx - 16} y={By - 22} fill={dyadInfo.valid ? '#34d399' : '#fb7185'} fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">
          B ({jointB})
        </text>

        {/* Węzeł C (zewnętrzny) */}
        {jointC === 'R' ? (
          <circle cx={Cx} cy={Cy} r="9" fill="#0f172a" stroke={strokeCol} strokeWidth="3" strokeDasharray={dash} />
        ) : (
          <g transform={`translate(${Cx}, ${Cy}) rotate(22)`}>
            <rect x="-15" y="-10" width="30" height="20" rx="3" fill="#0f172a" stroke={strokeCol} strokeWidth="2.8" strokeDasharray={dash} />
            <line x1="-24" y1="15" x2="24" y2="15" stroke="#64748b" strokeWidth="2" />
          </g>
        )}
        <text x={Cx + 16} y={Cy + 6} fill="#e2e8f0" fontSize="13" fontFamily="JetBrains Mono" fontWeight="bold">
          C ({jointC})
        </text>

        {/* Podpis wariantu */}
        <text x="170" y="186" textAnchor="middle" fill={dyadInfo.valid ? '#94a3b8' : '#fb7185'} fontSize="11" fontFamily="JetBrains Mono">
          {dyadInfo.valid ? `Rys. 34b · Postać ${dyadInfo.formNum} (k = 2, p₁ = 3, W = 0)` : 'Rys. 34b · Postać 6 (przerywana — więz bierny!)'}
        </text>
      </svg>
    );
  };

  return (
    <section
      id="widget-analizator-assura"
      className="my-8 scroll-mt-20 rounded-2xl border border-amber-500/30 bg-slate-900/85 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center">
            <Layers className="w-4 h-4 text-amber-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Interaktywny analizator grup Assura (SVG)
            </h4>
            <p className="text-xs text-slate-400">
              Rozkładaj mechanizmy krok po kroku albo buduj postacie grupy II klasy z Rys. 34
            </p>
          </div>
        </div>

        {/* Mode switch */}
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
          <button
            type="button"
            onClick={() => setMode('decompose')}
            className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
              mode === 'decompose'
                ? 'bg-amber-500/20 text-amber-300 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Dekompozycja (Rys. 36–37)
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setMode('builder');
            }}
            className={`px-3 py-1 rounded-md transition-colors cursor-pointer ${
              mode === 'builder'
                ? 'bg-sky-500/20 text-sky-300 font-semibold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Postacie II kl. (Rys. 34)
          </button>
        </div>
      </div>

      {mode === 'decompose' ? (
        <div className="p-5 space-y-5">
          {/* Mechanism preset tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {MECHANISMS.map((m) => {
              const active = m.id === mechId;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => handleSelectMech(m.id)}
                  className={`px-3.5 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-amber-500/15 border-amber-400/60 text-white'
                      : 'bg-slate-950/75 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                  }`}
                >
                  <div className="text-xs font-bold">{m.title}</div>
                  <div className="text-[11px] font-mono opacity-80 mt-0.5">{m.ref}</div>
                </button>
              );
            })}
          </div>

          {/* Canvas/SVG + Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            {/* Left: Animated SVG */}
            <div className="lg:col-span-7 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">{mech.title}</span>
                <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300">
                  φ₂ = {angle}°
                </span>
              </div>

              <div className="rounded-lg bg-slate-900/50 border border-slate-800/70 p-2">
                {renderMechanismSvg()}
              </div>

              {/* Angle slider & Play/Pause */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setPlaying((p) => !p)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-xs transition-colors cursor-pointer shrink-0"
                >
                  {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{playing ? 'Pauza' : 'Animuj'}</span>
                </button>
                <div className="flex-1 flex items-center gap-2">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                  <input
                    type="range"
                    min="0"
                    max="359"
                    value={angle}
                    onChange={(e) => setAngle(Number(e.target.value))}
                    className="w-full accent-sky-400 cursor-pointer"
                    aria-label="Kąt obrotu korby czynnej"
                  />
                </div>
              </div>
            </div>

            {/* Right: Step-by-step decomposition */}
            <div className="lg:col-span-5 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                {/* Step indicator pills */}
                <div className="flex items-center justify-between gap-1.5">
                  {[0, 1, 2, 3].map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStep(s)}
                      className={`flex-1 py-1.5 rounded-lg text-[11px] font-mono font-semibold border transition-all cursor-pointer ${
                        step === s
                          ? 'bg-amber-500/20 border-amber-400/70 text-amber-200'
                          : s < step
                            ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300'
                            : 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      Krok {s}
                    </button>
                  ))}
                </div>

                {/* Current step explanation */}
                <div className="space-y-2">
                  <h5 className="text-sm font-bold text-white">{mech.steps[step].title}</h5>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {mech.steps[step].desc}
                  </p>
                </div>

                {/* Live formula */}
                <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2.5 text-center text-xs sm:text-sm text-sky-200">
                  <KatexMath math={mech.steps[step].math} />
                </div>

                {/* Detached groups summary */}
                <div className="space-y-1.5 pt-1">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    Skład strukturalny po rozkładzie:
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-sky-500/10 border border-sky-500/25 text-xs text-sky-200 flex items-center justify-between">
                    <span>Mechanizm I klasy (korba 2 + podstawa 1)</span>
                    <span className="font-mono text-[11px]">W = 1</span>
                  </div>
                  {mech.groups.map((g, i) => (
                    <div
                      key={i}
                      className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 flex items-center justify-between gap-2"
                    >
                      <span className="truncate">
                        <strong>{g.name}</strong> ({g.members})
                      </span>
                      <span className="font-mono text-[11px] text-emerald-300 shrink-0">
                        k={g.k}, p₁={g.p1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Prev / Next step buttons */}
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  disabled={step === 0}
                  onClick={() => setStep((s) => Math.max(0, s - 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-xs text-slate-200 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Wstecz</span>
                </button>
                <span className="text-[11px] font-mono text-slate-500">
                  {step + 1} / 4
                </span>
                <button
                  type="button"
                  disabled={step === 3}
                  onClick={() => setStep((s) => Math.min(3, s + 1))}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-slate-800 disabled:text-slate-500 text-slate-950 font-semibold text-xs transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Następny krok</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Tryb B: Konstruktor postaci grupy II klasy */
        <div className="p-5 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            {/* Left: Joint toggles + SVG */}
            <div className="md:col-span-7 rounded-xl border border-slate-800 bg-slate-950/90 p-4 space-y-4">
              <div className="grid grid-cols-3 gap-2">
                {[
                  { label: 'Para A (zewn.)', val: jointA, set: setJointA },
                  { label: 'Para B (wewn.)', val: jointB, set: setJointB },
                  { label: 'Para C (zewn.)', val: jointC, set: setJointC },
                ].map((j) => (
                  <div
                    key={j.label}
                    className="rounded-lg border border-slate-800 bg-slate-900/90 p-2.5 text-center space-y-2"
                  >
                    <div className="text-[11px] text-slate-400 font-semibold">{j.label}</div>
                    <div className="grid grid-cols-2 gap-1">
                      {['R', 'P'].map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => j.set(t)}
                          className={`py-1 rounded text-xs font-mono font-bold transition-colors cursor-pointer ${
                            j.val === t
                              ? t === 'R'
                                ? 'bg-sky-500/25 text-sky-200 border border-sky-400/60'
                                : 'bg-emerald-500/25 text-emerald-200 border border-emerald-400/60'
                              : 'bg-slate-950 text-slate-500 border border-slate-800 hover:text-slate-300'
                          }`}
                        >
                          {t === 'R' ? 'Obr. (R)' : 'Post. (P)'}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-lg bg-slate-900/50 border border-slate-800/70 p-2">
                {renderDyadSvg()}
              </div>
            </div>

            {/* Right: Classification & validity verdict */}
            <div className="md:col-span-5 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  {dyadInfo.valid ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                  )}
                  <h5 className={`text-sm font-bold ${dyadInfo.valid ? 'text-white' : 'text-rose-300'}`}>
                    {dyadInfo.name}
                  </h5>
                </div>

                {dyadInfo.mirrorNote && (
                  <div className="rounded-lg border border-sky-500/30 bg-sky-950/25 px-3 py-2 text-xs text-sky-200">
                    {dyadInfo.mirrorNote}
                  </div>
                )}

                <p className="text-xs text-slate-300 leading-relaxed">{dyadInfo.desc}</p>

                <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3 space-y-1 text-xs">
                  <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    Zastosowanie / przykład:
                  </div>
                  <div className="text-slate-200">{dyadInfo.example}</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="rounded-lg border border-slate-800 bg-slate-900/90 px-3 py-2 text-center text-xs text-sky-200">
                  <KatexMath
                    math={
                      dyadInfo.valid
                        ? 'k = 2,\\; p_1 = 3 \\implies 3 \\cdot 2 - 2 \\cdot 3 = 0\\; (\\text{sztywna!})'
                        : 'W = 0,\\; R_b = 1 \\implies W_{\\text{rz}} = 0 + 1 = 1\\; (\\text{nie jest sztywna!})'
                    }
                  />
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: '1: R-R-R', a: 'R', b: 'R', c: 'R' },
                    { label: '2: P-R-R', a: 'P', b: 'R', c: 'R' },
                    { label: '3: R-P-R', a: 'R', b: 'P', c: 'R' },
                    { label: '4: P-R-P', a: 'P', b: 'R', c: 'P' },
                    { label: '5: R-P-P', a: 'R', b: 'P', c: 'P' },
                    { label: '6: P-P-P', a: 'P', b: 'P', c: 'P' },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => {
                        setJointA(p.a);
                        setJointB(p.b);
                        setJointC(p.c);
                      }}
                      className="px-2 py-1 rounded-md bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-mono text-slate-300 cursor-pointer"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
