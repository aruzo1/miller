import chapter01Raw from '../content/01_rozdzial.md?raw';
import chapter02Raw from '../content/02_rozdzial.md?raw';
import chapter03Raw from '../content/03_rozdzial.md?raw';

export const BOOK_PARTS = [
  {
    id: 'part-1',
    title: 'Część I. Struktura',
    chapters: [
      {
        id: 'ch-01',
        number: '1',
        title: 'Pojęcia podstawowe',
        pages: 'str. 7–28',
        available: true,
        content: chapter01Raw,
        // Wstawianie interaktywnych komponentow przed okreslonymi naglowkami w tresci
        widgetInjections: [
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '1.2.',
            widgetId: 'kinematic-pairs-board',
            navLabel: 'Tablica par (I–V)',
            anchorId: 'widget-tablica-par',
          },
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '1.5.',
            widgetId: 'mobility-calculator',
            navLabel: 'Kalkulator ruchliwości W',
            anchorId: 'widget-kalkulator-w',
          },
          {
            beforeMarker: '<details>',
            widgetId: 'chapter-quiz',
            navLabel: 'Generator zadań / Quiz',
            anchorId: 'widget-quiz',
          },
        ],
      },
      {
        id: 'ch-02',
        number: '2',
        title: 'Klasyfikacja mechanizmów',
        pages: 'str. 29–34',
        available: true,
        content: chapter02Raw,
        widgetInjections: [
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '2.2. ',
            widgetId: 'mechanism-families-explorer',
            navLabel: 'Eksplorator rodzin (0–5)',
            anchorId: 'widget-rodziny-mechanizmow',
          },
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '2.2.1.',
            widgetId: 'assur-group-analyzer',
            navLabel: 'Analizator grup Assura',
            anchorId: 'widget-analizator-assura',
          },
          {
            beforeMarker: '<details>',
            widgetId: 'chapter-2-quiz',
            navLabel: 'Generator zadań / Quiz',
            anchorId: 'widget-quiz-ch2',
          },
        ],
      },
    ],
  },
  {
    id: 'part-2',
    title: 'Część II. Kinematyka',
    chapters: [
      {
        id: 'ch-03',
        number: '3',
        title: 'Metody graficzne',
        pages: 'str. 35–67',
        available: true,
        content: chapter03Raw,
        widgetInjections: [
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '3.3.1.',
            widgetId: 'instant-centers-simulator',
            navLabel: 'Symulator środków obrotu',
            anchorId: 'widget-srodki-obrotu',
          },
          {
            beforeHeading: '### 3. Pułapki / na co uważać w zadaniach',
            withinSection: '3.3.4.',
            widgetId: 'velocity-acceleration-plan-lab',
            navLabel: 'Laboratorium planów (π_v, π_a)',
            anchorId: 'widget-plany-kinematyczne',
          },
          {
            beforeMarker: '<details>',
            widgetId: 'chapter-3-quiz',
            navLabel: 'Generator zadań / Quiz',
            anchorId: 'widget-quiz-ch3',
          },
        ],
      },
      { id: 'ch-04', number: '4', title: 'Metody analityczne', pages: 'str. 69–78', available: false },
      { id: 'ch-05', number: '5', title: 'Metody numeryczne', pages: 'str. 79–80', available: false },
      { id: 'ch-06', number: '6', title: 'Przegląd wybranych grup mechanizmów', pages: 'str. 81–127', available: false },
      { id: 'ch-07', number: '7', title: 'Analiza dokładności', pages: 'str. 128–134', available: false },
    ],
  },
  {
    id: 'part-3',
    title: 'Część III. Dynamika',
    chapters: [
      { id: 'ch-08', number: '8', title: 'Wprowadzenie do dynamiki', pages: 'str. 135', available: false },
      { id: 'ch-09', number: '9', title: 'Siły i ich przegląd', pages: 'str. 136–142', available: false },
      { id: 'ch-10', number: '10', title: 'Kinetostatyka', pages: 'str. 143–161', available: false },
      { id: 'ch-11', number: '11', title: 'Tarcie w parach kinematycznych', pages: 'str. 162–178', available: false },
      { id: 'ch-12', number: '12', title: 'Bilans energetyczny maszyny', pages: 'str. 179–189', available: false },
      { id: 'ch-13', number: '13', title: 'Badanie ruchu maszyn', pages: 'str. 190–210', available: false },
      { id: 'ch-14', number: '14', title: 'Wyważanie', pages: 'str. 211–231', available: false },
      { id: 'ch-15', number: '15', title: 'Dynamika członów podatnych', pages: 'str. 232–245', available: false },
    ],
  },
];

export const ALL_CHAPTERS = BOOK_PARTS.flatMap((part) => part.chapters);
