/**
 * Zamienia polski naglowek na stabilny identyfikator kotwicy (anchor id).
 */
export function slugify(text) {
  const plMap = {
    ą: 'a', ć: 'c', ę: 'e', ł: 'l', ń: 'n', ó: 'o', ś: 's', ź: 'z', ż: 'z',
    Ą: 'a', Ć: 'c', Ę: 'e', Ł: 'l', Ń: 'n', Ó: 'o', Ś: 's', Ź: 'z', Ż: 'z',
  };
  return String(text)
    .replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (ch) => plMap[ch] || ch)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Wyciaga automatyczny spis podrozdzialow (##) z aktualnego pliku Markdown
 * (pomijajac sekcje wewnatrz bloku odpowiedzi <details>).
 */
export function extractHeadings(markdown) {
  const beforeDetails = markdown.split('<details>')[0];
  const lines = beforeDetails.split(/\r?\n/);
  const headings = [];

  for (const line of lines) {
    const match = line.match(/^(#{2})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const title = match[2].trim();
      headings.push({
        level,
        title,
        id: slugify(title),
      });
    }
  }
  return headings;
}

/**
 * Dzieli tresc Markdown na segmenty (tekst / widget) wedlug konfiguracji rozdzialu,
 * tak aby komponenty interaktywne byly wplecione bezposrednio w odpowiednie podrozdzialy.
 */
export function buildContentSegments(markdown, widgetInjections = []) {
  if (!widgetInjections || widgetInjections.length === 0) {
    return [{ type: 'markdown', content: markdown }];
  }

  const lines = markdown.split(/\r?\n/);
  const segments = [];
  let buffer = [];
  let currentH2 = '';
  const usedWidgets = new Set();

  const flushBuffer = () => {
    const text = buffer.join('\n').trim();
    if (text) {
      segments.push({ type: 'markdown', content: text });
    }
    buffer = [];
  };

  for (const line of lines) {
    const h2Match = line.match(/^##\s+(.+)$/);
    if (h2Match) {
      currentH2 = h2Match[1].trim();
    }

    for (const inj of widgetInjections) {
      if (usedWidgets.has(inj.widgetId)) continue;

      const matchesHeading =
        inj.beforeHeading &&
        line.trim() === inj.beforeHeading &&
        (!inj.withinSection || currentH2.startsWith(inj.withinSection));

      const matchesMarker =
        inj.beforeMarker && line.trim().startsWith(inj.beforeMarker);

      if (matchesHeading || matchesMarker) {
        flushBuffer();
        segments.push({
          type: 'widget',
          widgetId: inj.widgetId,
          anchorId: inj.anchorId,
        });
        usedWidgets.add(inj.widgetId);
      }
    }

    buffer.push(line);
  }

  flushBuffer();
  return segments;
}
