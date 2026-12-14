import { BookOpen, Lock, Sparkles, ChevronRight, X } from 'lucide-react';
import { BOOK_PARTS } from '../data/chapters';

export default function Sidebar({
  activeChapter,
  onSelectChapter,
  headings,
  activeHeadingId,
  mobileOpen,
  onCloseMobile,
}) {
  const widgetLinks = activeChapter?.widgetInjections || [];

  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onCloseMobile?.();
  };

  const sidebarBody = (
    <div className="flex flex-col h-full bg-slate-950 border-r border-slate-800/90">
      {/* Header / Book Title */}
      <div className="p-5 border-b border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-9 h-9 rounded-lg bg-sky-500/15 border border-sky-500/30 flex items-center justify-center shrink-0">
            <BookOpen className="w-5 h-5 text-sky-400" />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-bold text-white truncate">Teoria Maszyn i Mechanizmów</div>
            <div className="text-xs text-slate-400 truncate">Stefan Miller · Wersja interaktywna</div>
          </div>
        </div>
        {mobileOpen && (
          <button
            type="button"
            onClick={onCloseMobile}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
            aria-label="Zamknij menu"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Scrollable Navigation */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {/* Automatyczny spis podrozdziałów z aktywnego pliku */}
        <div>
          <div className="px-2.5 mb-2 text-[11px] font-semibold uppercase tracking-wider text-sky-400">
            W tym rozdziale ({activeChapter.number}. {activeChapter.title})
          </div>
          <nav className="space-y-0.5" aria-label="Spis podrozdziałów">
            {headings.map((h) => {
              const isActive = activeHeadingId === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => handleJump(h.id)}
                  className={`w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                    isActive
                      ? 'bg-sky-500/15 text-sky-300 font-medium border border-sky-500/30'
                      : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900 border border-transparent'
                  }`}
                >
                  <ChevronRight
                    className={`w-3.5 h-3.5 shrink-0 transition-transform ${
                      isActive ? 'text-sky-400 translate-x-0.5' : 'text-slate-600'
                    }`}
                  />
                  <span className="truncate">{h.title}</span>
                </button>
              );
            })}
          </nav>

          {/* Szybkie skróty do interaktywnych modułów */}
          {widgetLinks.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-800/70">
              <div className="px-2.5 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Moduły interaktywne</span>
              </div>
              <div className="space-y-1">
                {widgetLinks.map((w) => (
                  <button
                    key={w.widgetId}
                    type="button"
                    onClick={() => handleJump(w.anchorId)}
                    className="w-full text-left px-2.5 py-1.5 rounded-lg text-xs text-emerald-300/90 hover:text-emerald-200 hover:bg-emerald-500/10 transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                    <span className="truncate">{w.navLabel}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Spis wszystkich rozdziałów książki (skalowalny) */}
        <div className="pt-4 border-t border-slate-800/80 space-y-4">
          <div className="px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Spis rozdziałów
          </div>
          {BOOK_PARTS.map((part) => (
            <div key={part.id} className="space-y-1">
              <div className="px-2.5 text-[11px] font-semibold text-slate-500 uppercase tracking-wide">
                {part.title}
              </div>
              {part.chapters.map((ch) => {
                const isSelected = ch.id === activeChapter.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    disabled={!ch.available}
                    onClick={() => {
                      if (ch.available) {
                        onSelectChapter(ch.id);
                        onCloseMobile?.();
                      }
                    }}
                    className={`w-full text-left px-2.5 py-2 rounded-lg text-xs flex items-center justify-between gap-2 transition-colors ${
                      isSelected
                        ? 'bg-slate-800/90 text-white font-semibold border border-slate-700'
                        : ch.available
                          ? 'text-slate-300 hover:bg-slate-900 cursor-pointer'
                          : 'text-slate-600 cursor-not-allowed'
                    }`}
                  >
                    <span className="truncate">
                      <span className="font-mono text-[11px] opacity-75 mr-1.5">{ch.number}.</span>
                      {ch.title}
                    </span>
                    {!ch.available ? (
                      <Lock className="w-3 h-3 text-slate-700 shrink-0" />
                    ) : isSelected ? (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-medium shrink-0">
                        Aktywny
                      </span>
                    ) : (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-medium shrink-0">
                        Dostępny
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="p-3.5 border-t border-slate-800/80 text-[11px] text-slate-500 flex items-center justify-between">
        <span>TMM · Rozdz. {activeChapter.number} z 15</span>
        <span className="font-mono text-slate-600">KaTeX + SVG</span>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop fixed sidebar */}
      <aside className="hidden lg:block w-72 xl:w-80 shrink-0 h-screen sticky top-0">
        {sidebarBody}
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-80 max-w-[85vw] h-full shadow-2xl">
            {sidebarBody}
          </aside>
        </div>
      )}
    </>
  );
}
