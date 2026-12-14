import { useState, useEffect, useMemo } from 'react';
import { Compass, Play, Pause, SlidersHorizontal, RotateCcw } from 'lucide-react';
import KatexMath from './KatexMath';

const R_CRANK = 0.2; // m
const L_ROD = 0.56; // m
const M_ALONG = 0.45;
const M_OFFSET = 0.16; // m (punkt M na trójkątnym łączniku BCM)

function solveKinematics(deg, omega2, eps2) {
  const phi = (deg * Math.PI) / 180;
  const A = { x: 0, y: 0 };
  const B = { x: R_CRANK * Math.cos(phi), y: R_CRANK * Math.sin(phi) };
  const dx = Math.sqrt(Math.max(1e-6, L_ROD * L_ROD - B.y * B.y));
  const C = { x: B.x + dx, y: 0 };

  const rx = C.x - B.x;
  const ry = C.y - B.y; // = -B.y
  const ux = rx / L_ROD;
  const uy = ry / L_ROD;

  // Punkt M na trójkątnym łączniku BCM
  const M = {
    x: B.x + M_ALONG * rx - M_OFFSET * uy,
    y: B.y + M_ALONG * ry + M_OFFSET * ux,
  };

  // Prędkości (układ prawoskrętny: +ω = CCW)
  const vB = { x: -omega2 * B.y, y: omega2 * B.x };
  const omega3 = -vB.y / rx;
  const vCB = { x: -omega3 * ry, y: omega3 * rx };
  const vC = { x: vB.x + vCB.x, y: 0 };
  const rMB = { x: M.x - B.x, y: M.y - B.y };
  const vM = { x: vB.x - omega3 * rMB.y, y: vB.y + omega3 * rMB.x };

  // Przyspieszenia
  const aBn = { x: -omega2 * omega2 * B.x, y: -omega2 * omega2 * B.y };
  const aBt = { x: -eps2 * B.y, y: eps2 * B.x };
  const aB = { x: aBn.x + aBt.x, y: aBn.y + aBt.y };

  const aCBn = { x: -omega3 * omega3 * rx, y: -omega3 * omega3 * ry };
  const eps3 = -(aB.y + aCBn.y) / rx;
  const aCBt = { x: -eps3 * ry, y: eps3 * rx };
  const aC = { x: aB.x + aCBn.x + aCBt.x, y: 0 };

  const aM = {
    x: aB.x - omega3 * omega3 * rMB.x - eps3 * rMB.y,
    y: aB.y - omega3 * omega3 * rMB.y + eps3 * rMB.x,
  };

  return {
    A,
    B,
    C,
    M,
    vB,
    vCB,
    vC,
    vM,
    omega3,
    aBn,
    aBt,
    aB,
    aCBn,
    aCBt,
    aC,
    aM,
    eps3,
  };
}

function mag(v) {
  return Math.hypot(v.x, v.y);
}

export default function VelocityAccelerationPlanLab() {
  const [angle, setAngle] = useState(50);
  const [omega2, setOmega2] = useState(10); // rad/s
  const [eps2, setEps2] = useState(0); // rad/s^2
  const [showCouplerM, setShowCouplerM] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setAngle((prev) => (prev + 2) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [playing]);

  const kin = useMemo(() => solveKinematics(angle, omega2, eps2), [angle, omega2, eps2]);

  // Skalowanie mechanizmu (m -> px)
  const mechOrigin = { x: 76, y: 118 };
  const mechScale = 205;
  const toMech = (p) => ({
    x: mechOrigin.x + p.x * mechScale,
    y: mechOrigin.y - p.y * mechScale,
  });

  const mA = toMech(kin.A);
  const mB = toMech(kin.B);
  const mC = toMech(kin.C);
  const mM = toMech(kin.M);

  // Automatyczna, czytelna podziałka planu prędkości (dopasowana do omega2)
  const vMaxRef = Math.max(0.5, R_CRANK * omega2 * 1.45);
  const vPxRadius = 68;
  const kv = vMaxRef / vPxRadius; // m / (s * px) -> prezentujemy także jako m/(s*mm)
  const vOrigin = { x: 110, y: 105 };
  const toVel = (v) => ({
    x: vOrigin.x + v.x / kv,
    y: vOrigin.y - v.y / kv,
  });

  const vbPt = toVel(kin.vB);
  const vcPt = toVel(kin.vC);
  const vmPt = toVel(kin.vM);

  // Automatyczna podziałka planu przyspieszeń
  const aMaxRef = Math.max(
    1.5,
    (R_CRANK * omega2 * omega2 + R_CRANK * Math.abs(eps2)) * 1.55
  );
  const aPxRadius = 66;
  const ka = aMaxRef / aPxRadius;
  const aOrigin = { x: 110, y: 105 };
  const toAcc = (a) => ({
    x: aOrigin.x + a.x / ka,
    y: aOrigin.y - a.y / ka,
  });

  const abnPt = toAcc(kin.aBn);
  const abPt = toAcc(kin.aB);
  const acbnEnd = toAcc({ x: kin.aB.x + kin.aCBn.x, y: kin.aB.y + kin.aCBn.y });
  const acPt = toAcc(kin.aC);
  const amPt = toAcc(kin.aM);

  const vB_mag = mag(kin.vB);
  const vCB_mag = mag(kin.vCB);
  const vC_mag = Math.abs(kin.vC.x);
  const aBn_mag = mag(kin.aBn);
  const aBt_mag = mag(kin.aBt);
  const aCBn_mag = mag(kin.aCBn);
  const aCBt_mag = mag(kin.aCBt);
  const aC_mag = Math.abs(kin.aC.x);

  return (
    <section
      id="widget-plany-kinematyczne"
      className="my-8 scroll-mt-20 rounded-2xl border border-emerald-500/30 bg-slate-900/85 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center">
            <Compass className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Interaktywne laboratorium planów prędkości (π_v) i przyspieszeń (π_a)
            </h4>
            <p className="text-xs text-slate-400">
              Zmieniaj φ₂, ω₂ i ε₂ — obserwuj na żywo wieloboki wektorów i zasadę podobieństwa trójkąta BCM ~ bcm
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowCouplerM((v) => !v)}
            className={`px-2.5 py-1.5 rounded-lg border text-xs transition-colors cursor-pointer ${
              showCouplerM
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-300 font-medium'
                : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            {showCouplerM ? 'Trójkąt BCM: WŁ.' : 'Trójkąt BCM: WYŁ.'}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setAngle(50);
              setOmega2(10);
              setEps2(0);
            }}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            title="Przywróć wartości domyślne"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Controls row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Angle + Play */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Kąt korby φ₂</span>
              <span className="font-mono font-bold text-sky-300">{angle}°</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-[11px] cursor-pointer shrink-0"
              >
                {playing ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                <span>{playing ? 'Pauza' : 'Start'}</span>
              </button>
              <input
                type="range"
                min="0"
                max="359"
                value={angle}
                onChange={(e) => setAngle(Number(e.target.value))}
                className="w-full accent-sky-400 cursor-pointer"
                aria-label="Kąt korby"
              />
            </div>
          </div>

          {/* Omega2 */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Prędkość kątowa ω₂</span>
              <span className="font-mono font-bold text-emerald-300">{omega2} rad/s</span>
            </div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <input
                type="range"
                min="2"
                max="20"
                step="1"
                value={omega2}
                onChange={(e) => setOmega2(Number(e.target.value))}
                className="w-full accent-emerald-400 cursor-pointer"
                aria-label="Prędkość kątowa korby"
              />
            </div>
          </div>

          {/* Eps2 */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-300 font-semibold">Przyspieszenie kątowe ε₂</span>
              <span className="font-mono font-bold text-amber-300">
                {eps2 > 0 ? `+${eps2}` : eps2} rad/s²
              </span>
            </div>
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <input
                type="range"
                min="-30"
                max="30"
                step="5"
                value={eps2}
                onChange={(e) => setEps2(Number(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer"
                aria-label="Przyspieszenie kątowe korby"
              />
            </div>
          </div>
        </div>

        {/* 3-panel synchronized SVG view */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Panel 1: Mechanizm */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-200">1. Schemat mechanizmu</span>
              <span className="font-mono text-[10px] text-slate-400">r=0,20 m · l=0,56 m</span>
            </div>
            <div className="rounded-lg bg-slate-900/50 border border-slate-800/70">
              <svg viewBox="0 0 260 200" className="w-full h-48" fill="none">
                {/* Prowadnica suwaka */}
                <line x1="125" y1={mA.y + 12} x2="248" y2={mA.y + 12} stroke="#64748b" strokeWidth="2" />
                <line x1="125" y1={mA.y} x2="248" y2={mA.y} stroke="#475569" strokeWidth="1" strokeDasharray="4 4" />
                {/* Okrąg korby */}
                <circle cx={mA.x} cy={mA.y} r={R_CRANK * mechScale} stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.4" />

                {/* Trójkątny łącznik BCM */}
                {showCouplerM && (
                  <polygon
                    points={`${mB.x},${mB.y} ${mC.x},${mC.y} ${mM.x},${mM.y}`}
                    fill="#f59e0b"
                    fillOpacity="0.16"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                )}

                {/* Korba AB i korbowód BC */}
                <line x1={mA.x} y1={mA.y} x2={mB.x} y2={mB.y} stroke="#38bdf8" strokeWidth="4.2" strokeLinecap="round" />
                <line x1={mB.x} y1={mB.y} x2={mC.x} y2={mC.y} stroke="#e2e8f0" strokeWidth="4.2" strokeLinecap="round" />

                {/* Suwak C */}
                <rect x={mC.x - 14} y={mC.y - 10} width="28" height="20" rx="3" fill="#0f172a" stroke="#34d399" strokeWidth="2.5" />

                {/* Przeguby */}
                <circle cx={mA.x} cy={mA.y} r="5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.4" />
                <circle cx={mB.x} cy={mB.y} r="5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.4" />
                <circle cx={mC.x} cy={mC.y} r="4.5" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
                {showCouplerM && <circle cx={mM.x} cy={mM.y} r="4.5" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.2" />}

                {/* Etykiety */}
                <text x={mA.x - 16} y={mA.y + 16} fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">A</text>
                <text x={mB.x - 12} y={mB.y - 10} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">B</text>
                <text x={mC.x - 4} y={mC.y + 26} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">C</text>
                {showCouplerM && (
                  <text x={mM.x - 4} y={mM.y - 9} fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">M</text>
                )}
              </svg>
            </div>
            <div className="text-[11px] text-slate-400 text-center font-mono">
              ω₃ = {kin.omega3.toFixed(2)} rad/s · ε₃ = {kin.eps3.toFixed(1)} rad/s²
            </div>
          </div>

          {/* Panel 2: Plan prędkości */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-sky-300">2. Plan prędkości (π_v)</span>
              <span className="font-mono text-[10px] text-slate-400">obrót o 90°</span>
            </div>
            <div className="rounded-lg bg-slate-900/50 border border-slate-800/70">
              <svg viewBox="0 0 220 200" className="w-full h-48" fill="none">
                {/* Osie pomocnicze przez biegun π_v */}
                <line x1="12" y1={vOrigin.y} x2="208" y2={vOrigin.y} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                <line x1={vOrigin.x} y1="12" x2={vOrigin.x} y2="188" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

                {/* Trójkąt podobny bcm */}
                {showCouplerM && (
                  <polygon
                    points={`${vbPt.x},${vbPt.y} ${vcPt.x},${vcPt.y} ${vmPt.x},${vmPt.y}`}
                    fill="#f59e0b"
                    fillOpacity="0.2"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                )}

                {/* Wektory vB, vCB, vC, vM */}
                <line x1={vOrigin.x} y1={vOrigin.y} x2={vbPt.x} y2={vbPt.y} stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />
                <line x1={vbPt.x} y1={vbPt.y} x2={vcPt.x} y2={vcPt.y} stroke="#e2e8f0" strokeWidth="2.6" strokeDasharray="5 3" strokeLinecap="round" />
                <line x1={vOrigin.x} y1={vOrigin.y} x2={vcPt.x} y2={vcPt.y} stroke="#34d399" strokeWidth="3.2" strokeLinecap="round" />
                {showCouplerM && (
                  <line x1={vOrigin.x} y1={vOrigin.y} x2={vmPt.x} y2={vmPt.y} stroke="#fbbf24" strokeWidth="2" strokeDasharray="3 3" />
                )}

                {/* Punkty π_v, b, c, m */}
                <circle cx={vOrigin.x} cy={vOrigin.y} r="4.8" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx={vbPt.x} cy={vbPt.y} r="4.2" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
                <circle cx={vcPt.x} cy={vcPt.y} r="4.2" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
                {showCouplerM && <circle cx={vmPt.x} cy={vmPt.y} r="4" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />}

                <text x={vOrigin.x + 7} y={vOrigin.y - 7} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">π_v</text>
                <text x={vbPt.x + 7} y={vbPt.y + 4} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">b</text>
                <text x={vcPt.x - 4} y={vcPt.y + 15} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">c</text>
                {showCouplerM && <text x={vmPt.x + 6} y={vmPt.y + 4} fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">m</text>}
              </svg>
            </div>
            <div className="text-[11px] text-slate-300 text-center font-mono">
              v_B={vB_mag.toFixed(2)} · v_CB={vCB_mag.toFixed(2)} · v_C={vC_mag.toFixed(2)} m/s
            </div>
          </div>

          {/* Panel 3: Plan przyspieszeń */}
          <div className="rounded-xl border border-slate-800 bg-slate-950/90 p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-amber-300">3. Plan przyspieszeń (π_a)</span>
              <span className="font-mono text-[10px] text-slate-400">a_n + a_t</span>
            </div>
            <div className="rounded-lg bg-slate-900/50 border border-slate-800/70">
              <svg viewBox="0 0 220 200" className="w-full h-48" fill="none">
                {/* Osie przez π_a */}
                <line x1="12" y1={aOrigin.y} x2="208" y2={aOrigin.y} stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />
                <line x1={aOrigin.x} y1="12" x2={aOrigin.x} y2="188" stroke="#334155" strokeWidth="1" strokeDasharray="4 4" />

                {/* Trójkąt podobny bcm na planie przyspieszeń */}
                {showCouplerM && (
                  <polygon
                    points={`${abPt.x},${abPt.y} ${acPt.x},${acPt.y} ${amPt.x},${amPt.y}`}
                    fill="#f59e0b"
                    fillOpacity="0.18"
                    stroke="#fbbf24"
                    strokeWidth="1.8"
                    strokeLinejoin="round"
                  />
                )}

                {/* a_B^n i a_B^t -> a_B */}
                <line x1={aOrigin.x} y1={aOrigin.y} x2={abnPt.x} y2={abnPt.y} stroke="#38bdf8" strokeWidth="2.2" strokeDasharray="4 3" />
                {Math.abs(eps2) > 0 && (
                  <line x1={abnPt.x} y1={abnPt.y} x2={abPt.x} y2={abPt.y} stroke="#f472b6" strokeWidth="2.2" strokeDasharray="4 3" />
                )}
                <line x1={aOrigin.x} y1={aOrigin.y} x2={abPt.x} y2={abPt.y} stroke="#38bdf8" strokeWidth="3.2" strokeLinecap="round" />

                {/* a_CB^n (od b do n') oraz a_CB^t (od n' do c) */}
                <line x1={abPt.x} y1={abPt.y} x2={acbnEnd.x} y2={acbnEnd.y} stroke="#c084fc" strokeWidth="2.4" strokeLinecap="round" />
                <line x1={acbnEnd.x} y1={acbnEnd.y} x2={acPt.x} y2={acPt.y} stroke="#e2e8f0" strokeWidth="2.2" strokeDasharray="4 3" />

                {/* Wypadkowe a_C */}
                <line x1={aOrigin.x} y1={aOrigin.y} x2={acPt.x} y2={acPt.y} stroke="#34d399" strokeWidth="3.2" strokeLinecap="round" />

                {/* Punkty */}
                <circle cx={aOrigin.x} cy={aOrigin.y} r="4.8" fill="#0f172a" stroke="#ffffff" strokeWidth="2.2" />
                <circle cx={abPt.x} cy={abPt.y} r="4.2" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.2" />
                <circle cx={acbnEnd.x} cy={acbnEnd.y} r="3" fill="#c084fc" />
                <circle cx={acPt.x} cy={acPt.y} r="4.2" fill="#0f172a" stroke="#34d399" strokeWidth="2.2" />
                {showCouplerM && <circle cx={amPt.x} cy={amPt.y} r="3.8" fill="#0f172a" stroke="#fbbf24" strokeWidth="2" />}

                <text x={aOrigin.x + 7} y={aOrigin.y - 7} fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">π_a</text>
                <text x={abPt.x + 6} y={abPt.y + 4} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">b</text>
                <text x={acPt.x - 4} y={acPt.y + 15} fill="#34d399" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">c</text>
                {showCouplerM && <text x={amPt.x + 6} y={amPt.y + 4} fill="#fbbf24" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">m</text>}
              </svg>
            </div>
            <div className="text-[11px] text-slate-300 text-center font-mono">
              a_B^n={aBn_mag.toFixed(1)} · a_B^t={aBt_mag.toFixed(1)} · a_C={aC_mag.toFixed(1)} m/s²
            </div>
          </div>
        </div>

        {/* Live vector equations & legend */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3.5 space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-sky-400 font-semibold">
              Równanie planu prędkości (dwuczłon BC + suwak):
            </div>
            <div className="text-center text-sky-100 py-0.5">
              <KatexMath math="\underset{-}{\vec{v}_C} = \underset{\equiv}{\vec{v}_B} + \underset{-}{\vec{v}_{CB}} \qquad (v_B = \omega_2 r,\;\; \vec{v}_{CB} \perp BC)" />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Zauważ: żółty trójkąt <strong className="text-amber-300">bcm</strong> na planie prędkości jest zawsze podobny do łącznika <strong className="text-amber-300">BCM</strong> i obrócony o <strong className="text-slate-200">90°</strong> zgodnie ze zwrotem ω₃!
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-slate-950/85 p-3.5 space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-amber-400 font-semibold">
              Równanie planu przyspieszeń (składowe normalne i styczne):
            </div>
            <div className="text-center text-amber-100 py-0.5">
              <KatexMath
                math={`\\underset{-}{\\vec{a}_C} = \\underset{\\equiv}{\\vec{a}_B^n} + \\underset{\\equiv}{\\vec{a}_B^t} + \\underset{\\equiv}{\\vec{a}_{CB}^n} + \\underset{-}{\\vec{a}_{CB}^t}`}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Fioletowy wektor <strong className="text-purple-300">a_CB^n = v_CB²/l = {aCBn_mag.toFixed(2)} m/s²</strong> biegnie od C ku B, a <strong className="text-slate-200">a_CB^t = {aCBt_mag.toFixed(2)} m/s²</strong> jest do niego prostopadły.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
