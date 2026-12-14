import { useState, useEffect, useMemo } from 'react';
import { Compass, Play, Pause, Eye, SlidersHorizontal } from 'lucide-react';
import KatexMath from './KatexMath';

function circleIntersect(x1, y1, r1, x2, y2, r2) {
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
  // Wybieramy górną konfigurację (otwarty czworobok jak na Rys. 50)
  return p1.y < p2.y ? p1 : p2;
}

function lineIntersect(p1, p2, p3, p4) {
  const x1 = p1.x;
  const y1 = p1.y;
  const x2 = p2.x;
  const y2 = p2.y;
  const x3 = p3.x;
  const y3 = p3.y;
  const x4 = p4.x;
  const y4 = p4.y;
  const denom = (x1 - x2) * (y3 - y4) - (y1 - y2) * (x3 - x4);
  if (Math.abs(denom) < 1e-4) return null;
  const px =
    ((x1 * y2 - y1 * x2) * (x3 - x4) - (x1 - x2) * (x3 * y4 - y3 * x4)) / denom;
  const py =
    ((x1 * y2 - y1 * x2) * (y3 - y4) - (y1 - y2) * (x3 * y4 - y3 * x4)) / denom;
  return { x: px, y: py };
}

export default function InstantCentersSimulator() {
  const [angle, setAngle] = useState(55);
  const [playing, setPlaying] = useState(false);
  const [highlightCenter, setHighlightCenter] = useState('S24'); // 'S24' | 'S13' | 'both'
  const [showVelocities, setShowVelocities] = useState(true);

  useEffect(() => {
    if (!playing) return undefined;
    const id = window.setInterval(() => {
      setAngle((prev) => (prev + 2) % 360);
    }, 35);
    return () => window.clearInterval(id);
  }, [playing]);

  // Geometria czworoboku z Rys. 50 (1: korba, 2: łącznik, 3: wahacz, 4: podstawa)
  const geom = useMemo(() => {
    const S14 = { x: 165, y: 185 };
    const S34 = { x: 295, y: 185 };
    const L1 = 44; // korba 1 (pełny obrót)
    const L2 = 128; // łącznik 2
    const L3 = 96; // wahacz 3

    const phi = (-angle * Math.PI) / 180; // CCW na ekranie (y w dół)
    const S12 = {
      x: S14.x + L1 * Math.cos(phi),
      y: S14.y + L1 * Math.sin(phi),
    };
    const S23 = circleIntersect(S12.x, S12.y, L2, S34.x, S34.y, L3) || { x: 270, y: 92 };

    // Chwilowe środki obrotu z twierdzenia o trzech środkach:
    // S24 = (S14 - S12) ∩ (S34 - S23)
    const S24 = lineIntersect(S14, S12, S34, S23);
    // S13 = (S12 - S23) ∩ (S14 - S34)
    const S13 = lineIntersect(S12, S23, S14, S34);

    // Przełożenie chwilowe ω3 / ω1 = (S14 -> S13) / (S34 -> S13)
    let ratio = null;
    if (S13) {
      const d1 = S13.x - S14.x;
      const d3 = S13.x - S34.x;
      if (Math.abs(d3) > 1e-3) {
        ratio = d1 / d3;
      }
    }

    // Wektory prędkości w S12 i S23 (przy ω1 = +1 CCW)
    const v12 = {
      x: -(S12.y - S14.y) * 0.72,
      y: (S12.x - S14.x) * 0.72,
    };
    let v23 = { x: 0, y: 0 };
    if (S24) {
      // ω2 z v12 = ω2 × (S12 - S24)
      const rx1 = S12.x - S24.x;
      const ry1 = S12.y - S24.y;
      const r1Sq = rx1 * rx1 + ry1 * ry1;
      if (r1Sq > 1e-3) {
        const omega2 = (rx1 * v12.y - ry1 * v12.x) / r1Sq;
        const rx2 = S23.x - S24.x;
        const ry2 = S23.y - S24.y;
        v23 = { x: -omega2 * ry2, y: omega2 * rx2 };
      }
    }

    return { S14, S34, S12, S23, S24, S13, ratio, v12, v23 };
  }, [angle]);

  const { S14, S34, S12, S23, S24, S13, ratio, v12, v23 } = geom;

  const isInBounds = (pt) => pt && pt.x > -180 && pt.x < 560 && pt.y > -160 && pt.y < 360;
  const s24Visible = isInBounds(S24);
  const s13Visible = isInBounds(S13);

  const showS24 = highlightCenter === 'S24' || highlightCenter === 'both';
  const showS13 = highlightCenter === 'S13' || highlightCenter === 'both';

  // Wierzchołki grafu struktury (4 człony: 1, 2, 3, 4)
  const gNodes = {
    1: { x: 40, y: 92 },
    2: { x: 40, y: 28 },
    3: { x: 120, y: 28 },
    4: { x: 120, y: 92 },
  };

  return (
    <section
      id="widget-srodki-obrotu"
      className="my-8 scroll-mt-20 rounded-2xl border border-sky-500/30 bg-slate-900/85 shadow-xl shadow-black/30 overflow-hidden"
    >
      {/* Header */}
      <div className="px-5 py-4 border-b border-slate-800 bg-slate-900 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center">
            <Compass className="w-4 h-4 text-sky-400" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">
              Symulator środków obrotu i twierdzenia o trzech środkach (Rys. 50)
            </h4>
            <p className="text-xs text-slate-400">
              Obracaj korbą (1) i obserwuj na żywo wędrujące środki chwilowe S₂₄ i S₁₃ oraz graf struktury
            </p>
          </div>
        </div>

        {/* Highlight tabs */}
        <div className="inline-flex rounded-lg bg-slate-950 p-1 border border-slate-800 text-xs">
          {[
            { id: 'S24', label: 'Środek S₂₄' },
            { id: 'S13', label: 'Środek S₁₃' },
            { id: 'both', label: 'Oba naraz' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setHighlightCenter(tab.id)}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                highlightCenter === tab.id
                  ? 'bg-sky-500/20 text-sky-300 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Left: Live SVG Mechanism + Instant Centers */}
        <div className="lg:col-span-8 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-300 font-medium">
              Czworobok przegubowy (<span className="font-mono text-sky-300">n = 4 → i = 6</span>)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setShowVelocities((v) => !v)}
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded border text-[11px] transition-colors cursor-pointer ${
                  showVelocities
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-slate-900 border-slate-700 text-slate-400'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Wektory v</span>
              </button>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-sky-300">
                φ₁ = {angle}°
              </span>
            </div>
          </div>

          <div className="rounded-lg bg-slate-900/50 border border-slate-800/80 overflow-hidden">
            <svg viewBox="-20 -40 420 270" className="w-full h-64 sm:h-72" fill="none">
              <defs>
                <marker id="ic-arrow-v" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#34d399" />
                </marker>
              </defs>

              {/* Okrąg korby 1 */}
              <circle cx={S14.x} cy={S14.y} r="44" stroke="#38bdf8" strokeWidth="1" strokeDasharray="3 3" opacity="0.35" />

              {/* Konstrukcja S24: proste a (S14-S12) oraz c (S34-S23) */}
              {showS24 && s24Visible && (
                <g>
                  <line x1={S14.x} y1={S14.y} x2={S24.x} y2={S24.y} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.85" />
                  <line x1={S34.x} y1={S34.y} x2={S24.x} y2={S24.y} stroke="#fbbf24" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.85" />
                  <circle cx={S24.x} cy={S24.y} r="7" fill="#f59e0b" fillOpacity="0.22" stroke="#fbbf24" strokeWidth="2.4" />
                  <text x={S24.x + 10} y={S24.y - 4} fill="#fbbf24" fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">
                    S₂₄
                  </text>
                </g>
              )}

              {/* Konstrukcja S13: proste b (S12-S23) oraz d (S14-S34) */}
              {showS13 && s13Visible && (
                <g>
                  <line x1={S12.x} y1={S12.y} x2={S13.x} y2={S13.y} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.85" />
                  <line x1={S14.x} y1={S14.y} x2={S13.x} y2={S13.y} stroke="#f472b6" strokeWidth="1.5" strokeDasharray="5 4" opacity="0.85" />
                  <line x1={S34.x} y1={S34.y} x2={S13.x} y2={S13.y} stroke="#f472b6" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.55" />
                  <circle cx={S13.x} cy={S13.y} r="7" fill="#ec4899" fillOpacity="0.22" stroke="#f472b6" strokeWidth="2.4" />
                  <text x={S13.x - 10} y={S13.y - 12} fill="#f472b6" fontSize="12" fontFamily="JetBrains Mono" fontWeight="bold">
                    S₁₃
                  </text>
                </g>
              )}

              {/* Podstawa (człon 4) */}
              <line x1={S14.x} y1={S14.y} x2={S34.x} y2={S34.y} stroke="#64748b" strokeWidth="2.5" strokeDasharray="4 4" />
              {[S14, S34].map((p, idx) => (
                <g key={idx}>
                  <path d={`M ${p.x} ${p.y} L ${p.x - 10} ${p.y + 13} L ${p.x + 10} ${p.y + 13} Z`} fill="#0f172a" stroke="#64748b" strokeWidth="1.8" />
                  <line x1={p.x - 15} y1={p.y + 13} x2={p.x + 15} y2={p.y + 13} stroke="#64748b" strokeWidth="2" />
                </g>
              ))}

              {/* Człony 1, 2, 3 */}
              <line x1={S14.x} y1={S14.y} x2={S12.x} y2={S12.y} stroke="#38bdf8" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={S12.x} y1={S12.y} x2={S23.x} y2={S23.y} stroke="#e2e8f0" strokeWidth="4.5" strokeLinecap="round" />
              <line x1={S34.x} y1={S34.y} x2={S23.x} y2={S23.y} stroke="#94a3b8" strokeWidth="4.5" strokeLinecap="round" />

              {/* Wektory prędkości (prostopadłe do promieni z S24!) */}
              {showVelocities && (
                <g>
                  <line
                    x1={S12.x}
                    y1={S12.y}
                    x2={S12.x + v12.x}
                    y2={S12.y + v12.y}
                    stroke="#34d399"
                    strokeWidth="2.4"
                    markerEnd="url(#ic-arrow-v)"
                  />
                  <line
                    x1={S23.x}
                    y1={S23.y}
                    x2={S23.x + v23.x}
                    y2={S23.y + v23.y}
                    stroke="#34d399"
                    strokeWidth="2.4"
                    markerEnd="url(#ic-arrow-v)"
                  />
                </g>
              )}

              {/* Stałe (S14, S34) i trwałe (S12, S23) środki obrotu */}
              <circle cx={S14.x} cy={S14.y} r="5.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
              <circle cx={S34.x} cy={S34.y} r="5.5" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
              <circle cx={S12.x} cy={S12.y} r="5.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
              <circle cx={S23.x} cy={S23.y} r="5.5" fill="#0f172a" stroke="#e2e8f0" strokeWidth="2.5" />

              {/* Etykiety */}
              <text x={S14.x - 14} y={S14.y + 27} fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">S₁₄ (stały)</text>
              <text x={S34.x - 14} y={S34.y + 27} fill="#94a3b8" fontSize="11" fontFamily="JetBrains Mono">S₃₄ (stały)</text>
              <text x={S12.x - 28} y={S12.y - 8} fill="#38bdf8" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">S₁₂</text>
              <text x={S23.x + 9} y={S23.y - 8} fill="#e2e8f0" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">S₂₃</text>

              {/* Numery członów */}
              <text x={(S14.x + S12.x) / 2 - 12} y={(S14.y + S12.y) / 2 + 4} fill="#38bdf8" fontSize="10" fontFamily="JetBrains Mono">1</text>
              <text x={(S12.x + S23.x) / 2} y={(S12.y + S23.y) / 2 - 8} fill="#e2e8f0" fontSize="10" fontFamily="JetBrains Mono">2</text>
              <text x={(S34.x + S23.x) / 2 + 8} y={(S34.y + S23.y) / 2} fill="#94a3b8" fontSize="10" fontFamily="JetBrains Mono">3</text>
              <text x={(S14.x + S34.x) / 2 - 4} y={S14.y + 13} fill="#64748b" fontSize="10" fontFamily="JetBrains Mono">4</text>
            </svg>
          </div>

          {/* Slider + Play */}
          <div className="flex items-center gap-3">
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
                aria-label="Kąt obrotu korby 1"
              />
            </div>
          </div>
        </div>

        {/* Right: Structural Graph + Kennedy Rule + Instantaneous Ratio */}
        <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-950/90 p-4 flex flex-col justify-between gap-4">
          {/* Graf struktury (metoda z Rys. 51b) */}
          <div className="space-y-2">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Graf struktury (przekątne = środki chwilowe)
            </div>
            <div className="rounded-lg border border-slate-800 bg-slate-900/70 p-2 flex justify-center">
              <svg viewBox="0 0 160 120" className="w-44 h-32" fill="none">
                {/* Znane krawędzie (stałe i trwałe) */}
                <line x1={gNodes[1].x} y1={gNodes[1].y} x2={gNodes[2].x} y2={gNodes[2].y} stroke="#64748b" strokeWidth="2.2" />
                <line x1={gNodes[2].x} y1={gNodes[2].y} x2={gNodes[3].x} y2={gNodes[3].y} stroke="#64748b" strokeWidth="2.2" />
                <line x1={gNodes[3].x} y1={gNodes[3].y} x2={gNodes[4].x} y2={gNodes[4].y} stroke="#64748b" strokeWidth="2.2" />
                <line x1={gNodes[4].x} y1={gNodes[4].y} x2={gNodes[1].x} y2={gNodes[1].y} stroke="#64748b" strokeWidth="2.2" />

                {/* Przekątna 2-4 (S24) */}
                <line
                  x1={gNodes[2].x}
                  y1={gNodes[2].y}
                  x2={gNodes[4].x}
                  y2={gNodes[4].y}
                  stroke="#fbbf24"
                  strokeWidth={showS24 ? 2.8 : 1.3}
                  strokeDasharray="5 3"
                  opacity={showS24 ? 1 : 0.35}
                />
                {/* Przekątna 1-3 (S13) */}
                <line
                  x1={gNodes[1].x}
                  y1={gNodes[1].y}
                  x2={gNodes[3].x}
                  y2={gNodes[3].y}
                  stroke="#f472b6"
                  strokeWidth={showS13 ? 2.8 : 1.3}
                  strokeDasharray="5 3"
                  opacity={showS13 ? 1 : 0.35}
                />

                {/* Wierzchołki (człony 1-4) */}
                {Object.entries(gNodes).map(([num, pos]) => (
                  <g key={num}>
                    <circle cx={pos.x} cy={pos.y} r="10" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
                    <text x={pos.x} y={pos.y + 4} textAnchor="middle" fill="#ffffff" fontSize="11" fontFamily="JetBrains Mono" fontWeight="bold">
                      {num}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          {/* Reguła indeksów */}
          <div className="space-y-2 text-xs">
            <div className="rounded-lg border border-amber-500/30 bg-amber-950/20 px-3 py-2">
              <div className="text-[11px] font-semibold text-amber-300 mb-1">
                Środek chwilowy S₂₄ (łącznik 2 wzgl. podstawy 4):
              </div>
              <div className="text-center text-amber-100">
                <KatexMath math="S_{24} = (S_{14}\text{—}S_{12}) \cap (S_{34}\text{—}S_{23})" />
              </div>
              {!s24Visible && (
                <div className="text-[11px] text-amber-400/90 mt-1 text-center">
                  Proste niemal równoległe — S₂₄ wędruje do ∞!
                </div>
              )}
            </div>

            <div className="rounded-lg border border-pink-500/30 bg-pink-950/20 px-3 py-2">
              <div className="text-[11px] font-semibold text-pink-300 mb-1">
                Środek chwilowy S₁₃ (korba 1 wzgl. wahacza 3):
              </div>
              <div className="text-center text-pink-100">
                <KatexMath math="S_{13} = (S_{12}\text{—}S_{23}) \cap (S_{14}\text{—}S_{34})" />
              </div>
              {!s13Visible && (
                <div className="text-[11px] text-pink-400/90 mt-1 text-center">
                  Łącznik niemal równoległy do podstawy — S₁₃ → ∞!
                </div>
              )}
            </div>
          </div>

          {/* Chwilowe przełożenie kątowe z S13 */}
          <div className="rounded-lg border border-slate-800 bg-slate-900/90 p-3 space-y-1.5 text-xs">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
              Przełożenie chwilowe z położenia S₁₃:
            </div>
            <div className="text-center text-emerald-300">
              <KatexMath
                math={`\\frac{\\omega_3}{\\omega_1} = \\frac{S_{14}S_{13}}{S_{34}S_{13}} = ${
                  ratio !== null ? ratio.toFixed(2) : '\\approx 1{,}00'
                }`}
              />
            </div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Znak minus oznacza przeciwny zwrot obrotu wahacza (3) względem korby (1); zero odpowiada położeniu zwrotnemu wahacza!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
