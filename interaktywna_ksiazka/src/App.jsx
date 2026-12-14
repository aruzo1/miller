import { useState, useMemo, useEffect } from 'react';
import { Menu, BookOpen, ArrowLeft, ArrowRight } from 'lucide-react';
import { ALL_CHAPTERS } from './data/chapters';
import { extractHeadings, buildContentSegments } from './utils/markdown';
import Sidebar from './components/Sidebar';
import MarkdownRenderer from './components/MarkdownRenderer';
import KinematicPairsBoard from './components/KinematicPairsBoard';
import MobilityCalculator from './components/MobilityCalculator';
import ChapterQuiz from './components/ChapterQuiz';
import MechanismFamiliesExplorer from './components/MechanismFamiliesExplorer';
import AssurGroupAnalyzer from './components/AssurGroupAnalyzer';
import Chapter2Quiz from './components/Chapter2Quiz';
import InstantCentersSimulator from './components/InstantCentersSimulator';
import VelocityAccelerationPlanLab from './components/VelocityAccelerationPlanLab';
import Chapter3Quiz from './components/Chapter3Quiz';

const WIDGET_MAP = {
  'kinematic-pairs-board': KinematicPairsBoard,
  'mobility-calculator': MobilityCalculator,
  'chapter-quiz': ChapterQuiz,
  'mechanism-families-explorer': MechanismFamiliesExplorer,
  'assur-group-analyzer': AssurGroupAnalyzer,
  'chapter-2-quiz': Chapter2Quiz,
  'instant-centers-simulator': InstantCentersSimulator,
  'velocity-acceleration-plan-lab': VelocityAccelerationPlanLab,
  'chapter-3-quiz': Chapter3Quiz,
};

export default function App() {
  const [activeChapterId, setActiveChapterId] = useState('ch-01');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHeadingId, setActiveHeadingId] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);

  const activeIndex = useMemo(
    () => Math.max(0, ALL_CHAPTERS.findIndex((c) => c.id === activeChapterId)),
    [activeChapterId]
  );

  const activeChapter = ALL_CHAPTERS[activeIndex] || ALL_CHAPTERS[0];
  const prevChapter = activeIndex > 0 ? ALL_CHAPTERS[activeIndex - 1] : null;
  const nextChapter = activeIndex < ALL_CHAPTERS.length - 1 ? ALL_CHAPTERS[activeIndex + 1] : null;

  const handleSelectChapter = (chapterId) => {
    setActiveChapterId(chapterId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const headings = useMemo(
    () => extractHeadings(activeChapter.content || ''),
    [activeChapter]
  );

  const segments = useMemo(
    () => buildContentSegments(activeChapter.content || '', activeChapter.widgetInjections),
    [activeChapter]
  );

  // Scroll-spy for automatic subsection TOC + reading progress bar
  useEffect(() => {
    if (headings.length > 0) {
      setActiveHeadingId(headings[0].id);
    }

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      let current = headings[0]?.id || '';
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= 130) {
          current = h.id;
        }
      }
      setActiveHeadingId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [headings]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex">
      {/* Reading progress bar */}
      <div className="fixed top-0 left-0 right-0 h-0.5 z-50 bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-sky-500 to-emerald-400 transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Left Sidebar */}
      <Sidebar
        activeChapter={activeChapter}
        onSelectChapter={handleSelectChapter}
        headings={headings}
        activeHeadingId={activeHeadingId}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Mobile/Compact Top Header */}
        <header className="sticky top-0 z-30 lg:hidden flex items-center justify-between px-4 py-3 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-200 text-xs font-medium"
          >
            <Menu className="w-4 h-4 text-sky-400" />
            <span>Spis treści</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 truncate">
            <BookOpen className="w-4 h-4 text-sky-400 shrink-0" />
            <span className="truncate">
              Rozdz. {activeChapter.number}: {activeChapter.title}
            </span>
          </div>
        </header>

        {/* Documentation Article Body */}
        <main className="flex-1 w-full max-w-4xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
          {segments.map((seg, idx) => {
            if (seg.type === 'widget') {
              const WidgetComponent = WIDGET_MAP[seg.widgetId];
              return WidgetComponent ? <WidgetComponent key={`${activeChapter.id}-${seg.widgetId}`} /> : null;
            }
            return <MarkdownRenderer key={`${activeChapter.id}-md-${idx}`} content={seg.content} />;
          })}

          {/* Bottom chapter navigation */}
          <footer className="mt-16 pt-8 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
            <div>
              Podręcznik interaktywny na bazie: <span className="text-slate-300">Stefan Miller — Teoria Maszyn i Mechanizmów</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {prevChapter && prevChapter.available && (
                <button
                  type="button"
                  onClick={() => handleSelectChapter(prevChapter.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-slate-300 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-sky-400" />
                  <span>
                    {prevChapter.number}. {prevChapter.title}
                  </span>
                </button>
              )}
              {nextChapter &&
                (nextChapter.available ? (
                  <button
                    type="button"
                    onClick={() => handleSelectChapter(nextChapter.id)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/40 text-sky-200 font-medium transition-colors cursor-pointer"
                  >
                    <span>
                      Następny rozdział: {nextChapter.number}. {nextChapter.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-sky-400" />
                  </button>
                ) : (
                  <div className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400">
                    Następny rozdział: {nextChapter.number}. {nextChapter.title} (w przygotowaniu)
                  </div>
                ))}
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
