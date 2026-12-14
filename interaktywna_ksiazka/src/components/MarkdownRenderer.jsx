import { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeRaw from 'rehype-raw';
import rehypeKatex from 'rehype-katex';
import { Contrast, AlertTriangle, Eye, ChevronDown } from 'lucide-react';
import { slugify } from '../utils/markdown';

function extractTextFromChildren(children) {
  if (typeof children === 'string') return children;
  if (typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(extractTextFromChildren).join('');
  if (children && typeof children === 'object' && children.props?.children) {
    return extractTextFromChildren(children.props.children);
  }
  return '';
}

function FigureImage({ src, alt }) {
  const [darkSchematic, setDarkSchematic] = useState(false);

  // Dostosuj sciezki ./obrazy/... -> <BASE_URL>obrazy/... (dziala lokalnie i pod /<repo>/ na GitHub Pages)
  const baseUrl = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;
  const normalizedSrc = src?.startsWith('./obrazy/')
    ? `${baseUrl}${src.slice(2)}`
    : src?.startsWith('/obrazy/')
      ? `${baseUrl}${src.slice(1)}`
      : src?.startsWith('obrazy/')
        ? `${baseUrl}${src}`
        : src;

  return (
    <figure className="my-6 rounded-xl border border-slate-800 bg-slate-900/70 overflow-hidden shadow-lg shadow-black/25">
      <div className="flex items-center justify-between px-4 py-2 border-b border-slate-800/80 bg-slate-900/90 text-xs text-slate-400">
        <span className="font-medium text-slate-300 truncate pr-3">{alt || 'Schemat z podręcznika'}</span>
        <button
          type="button"
          onClick={() => setDarkSchematic((v) => !v)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors shrink-0 cursor-pointer"
          title="Przełącz tło schematu (jasny papier / odwrócony ciemny schemat)"
        >
          <Contrast className="w-3.5 h-3.5" />
          <span>{darkSchematic ? 'Jasne tło' : 'Ciemny schemat'}</span>
        </button>
      </div>
      <div
        className={`flex justify-center p-4 sm:p-6 transition-colors duration-200 ${
          darkSchematic ? 'bg-slate-950' : 'bg-white'
        }`}
      >
        <img
          src={normalizedSrc}
          alt={alt || ''}
          loading="lazy"
          className={`max-h-[540px] w-auto object-contain transition-all duration-200 ${
            darkSchematic ? 'invert contrast-110 brightness-95' : ''
          }`}
        />
      </div>
    </figure>
  );
}

/**
 * remark-math v6 traktuje jednoliniowe `$$...$$` jako math-inline (co psuje `\tag{...}` i tryb display).
 * Zamieniamy samodzielne linie `$$...$$` (rowniez wewnatrz cytatow `> $$...$$`) na wieloliniowe bloki display.
 */
function normalizeDisplayMath(md) {
  return md.replace(
    /^([ \t]*(?:>[ \t]*)?)\$\$([^\n$]+?)\$\$[ \t]*$/gm,
    (_, prefix, expr) => `${prefix}$$\n${prefix}${expr.trim()}\n${prefix}$$`
  );
}

export default function MarkdownRenderer({ content }) {
  const normalizedContent = normalizeDisplayMath(content);
  return (
    <div className="markdown-body text-slate-300 leading-relaxed">
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeRaw, rehypeKatex]}
        components={{
          h1: ({ children }) => {
            const text = extractTextFromChildren(children);
            const isPart = text.startsWith('Część');
            return isPart ? (
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-3 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 text-xs font-semibold tracking-wider uppercase">
                {children}
              </div>
            ) : (
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-6 pb-4 border-b border-slate-800">
                {children}
              </h1>
            );
          },
          h2: ({ children }) => {
            const id = slugify(extractTextFromChildren(children));
            return (
              <h2
                id={id}
                className="scroll-mt-20 text-2xl font-bold tracking-tight text-white mt-12 mb-4 pb-2.5 border-b border-slate-800/90 flex items-center gap-2"
              >
                <span className="w-1.5 h-6 rounded-full bg-sky-500 inline-block shrink-0" />
                <span>{children}</span>
              </h2>
            );
          },
          h3: ({ children }) => {
            const text = extractTextFromChildren(children);
            const isTrap = text.includes('Pułapki');
            const isQuiz = text.includes('Pytania kontrolne');
            const isIntuition = text.includes('O co tu chodzi');
            return (
              <h3
                className={`text-lg font-semibold mt-7 mb-3 flex items-center gap-2 ${
                  isTrap
                    ? 'text-amber-300'
                    : isQuiz
                      ? 'text-emerald-300'
                      : isIntuition
                        ? 'text-sky-300'
                        : 'text-slate-100'
                }`}
              >
                {children}
              </h3>
            );
          },
          h4: ({ children }) => (
            <h4 className="text-base font-semibold text-slate-100 mt-5 mb-2">{children}</h4>
          ),
          h5: ({ children }) => (
            <h5 className="text-sm font-semibold text-sky-300 uppercase tracking-wide mt-6 mb-2">
              {children}
            </h5>
          ),
          p: ({ children }) => {
            // Avoid wrapping standalone <figure> inside <p>
            const hasImg =
              Array.isArray(children)
                ? children.some((c) => c?.type === FigureImage || c?.props?.src)
                : children?.type === FigureImage || children?.props?.src;
            if (hasImg) {
              return <>{children}</>;
            }
            return <p className="my-3.5 text-[15.5px] leading-7 text-slate-300">{children}</p>;
          },
          ul: ({ children }) => (
            <ul className="my-3.5 pl-6 space-y-2 list-disc marker:text-sky-500 text-[15.5px] text-slate-300">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="my-3.5 pl-6 space-y-2 list-decimal marker:text-sky-400 marker:font-semibold text-[15.5px] text-slate-300">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="leading-7 pl-1">{children}</li>,
          strong: ({ children }) => <strong className="font-semibold text-slate-100">{children}</strong>,
          em: ({ children }) => <em className="italic text-slate-200">{children}</em>,
          hr: () => <hr className="my-10 border-slate-800/80" />,
          blockquote: ({ children }) => {
            const text = extractTextFromChildren(children);
            const isCheck = text.includes('DO SPRAWDZENIA W ORYGINALE');
            const isFigureHint = text.includes('[RYS.');

            if (isCheck) {
              return (
                <blockquote className="my-5 rounded-xl border border-amber-500/40 bg-amber-950/25 px-4 py-3.5 text-sm text-amber-100/95">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                    <div className="min-w-0 flex-1 [&>p]:my-1.5 [&>p]:text-amber-100/90">
                      {children}
                    </div>
                  </div>
                </blockquote>
              );
            }

            if (isFigureHint) {
              return (
                <blockquote className="mt-6 mb-2 rounded-xl border border-sky-500/30 bg-sky-950/25 px-4 py-3 text-sm text-sky-100/90">
                  <div className="flex items-start gap-2.5">
                    <Eye className="w-4 h-4 text-sky-400 shrink-0 mt-1" />
                    <div className="min-w-0 flex-1 [&>p]:my-0.5 [&>p]:text-sm [&>p]:leading-6 [&>p]:text-sky-100/90">
                      {children}
                    </div>
                  </div>
                </blockquote>
              );
            }

            return (
              <blockquote className="my-4 border-l-4 border-sky-500/60 bg-slate-900/60 pl-4 pr-3 py-2.5 rounded-r-lg text-slate-300 italic">
                {children}
              </blockquote>
            );
          },
          img: ({ src, alt }) => <FigureImage src={src} alt={alt} />,
          table: ({ children }) => (
            <div className="my-5 overflow-x-auto rounded-xl border border-slate-800 bg-slate-900/50">
              <table className="w-full text-left border-collapse text-sm">{children}</table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-slate-900 text-slate-200 border-b border-slate-800">{children}</thead>
          ),
          th: ({ children }) => (
            <th className="px-4 py-3 font-semibold text-xs uppercase tracking-wider text-sky-300 whitespace-nowrap">
              {children}
            </th>
          ),
          td: ({ children }) => (
            <td className="px-4 py-3 border-t border-slate-800/70 text-slate-300 align-top">
              {children}
            </td>
          ),
          code: ({ inline, children, className }) => {
            if (inline || !className) {
              return (
                <code className="px-1.5 py-0.5 rounded bg-slate-800/90 text-sky-300 text-[0.9em] font-mono border border-slate-700/60">
                  {children}
                </code>
              );
            }
            return (
              <code className={`${className} block p-4 rounded-xl bg-slate-900 border border-slate-800 overflow-x-auto text-sm`}>
                {children}
              </code>
            );
          },
          details: ({ children }) => (
            <details className="group my-8 rounded-xl border border-emerald-500/30 bg-slate-900/70 overflow-hidden">
              {children}
            </details>
          ),
          summary: ({ children }) => (
            <summary className="flex items-center justify-between px-5 py-4 cursor-pointer select-none bg-emerald-950/30 hover:bg-emerald-950/50 text-emerald-200 font-semibold transition-colors">
              <span>{children}</span>
              <ChevronDown className="w-5 h-5 text-emerald-400 transition-transform duration-200 group-open:rotate-180" />
            </summary>
          ),
        }}
      >
        {normalizedContent}
      </ReactMarkdown>
    </div>
  );
}
