// src/data/services/workshop-mindfulness.ts
import type { LocalizedListItem } from "../i18n.ts";

export const logistics: LocalizedListItem = {
  text: {
    en: "Workshop Logistics",
    de: "Organisatorisches",
    hr: "Organizacijske informacije",
  },
  children: [
    {
      en: "Duration: approximately 3½–4 hours",
      de: "Dauer: ca. 3½–4 Stunden",
      hr: "Trajanje: približno 3½–4 sata",
    },
    {
      en: "Recommended group size: 8–15 participants",
      de: "Empfohlene Gruppengröße: 8–15 Teilnehmende",
      hr: "Preporučena veličina grupe: 8–15 sudionika",
    },
  ],
} as const;

/**
 * Defines the structure of the Mindfulness Workshop.
 */
export const structure: LocalizedListItem = {
  text: {
    en: "Workshop Structure",
    de: "Aufbau des Workshops",
    hr: "Struktura radionice",
  },
  listType: "ol",
  children: [
    {
      text: {
        en: "Welcome & Intentions (10 min)",
        de: "Ankommen & Ausrichtung (10 Min.)",
        hr: "Dobrodošlica i namjere (10 min)",
      },
      children: [
        {
          en: "Welcome and introductions",
          de: "Begrüßung und Kennenlernen",
          hr: "Dobrodošlica i upoznavanje",
        },
        {
          en: "Workshop overview",
          de: "Überblick über den Workshop",
          hr: "Pregled radionice",
        },
        {
          en: "Personal expectations and intentions",
          de: "Persönliche Erwartungen und Intentionen",
          hr: "Osobna očekivanja i namjere",
        },
        {
          en: "Creating a supportive group environment",
          de: "Eine offene und unterstützende Gruppenatmosphäre schaffen",
          hr: "Stvaranje otvorenog i podržavajućeg grupnog okruženja",
        },
      ],
    },
    {
      text: {
        en: "Why Practice Mindfulness? (15–20 min)",
        de: "Warum Achtsamkeit praktizieren? (15–20 Min.)",
        hr: "Zašto prakticirati svjesnost? (15–20 min)",
      },
      children: [
        {
          en: "Attention and awareness",
          de: "Aufmerksamkeit und Gewahrsein",
          hr: "Pažnja i svjesnost",
        },
        {
          en: "Stress and nervous system regulation",
          de: "Stress und Regulation des Nervensystems",
          hr: "Stres i regulacija živčanog sustava",
        },
        {
          en: "Mindfulness beyond meditation",
          de: "Achtsamkeit über die Meditation hinaus",
          hr: "Svjesnost izvan meditacije",
        },
        {
          en: "Practical applications in daily life and work",
          de: "Praktische Anwendung im Alltag und Beruf",
          hr: "Praktična primjena u svakodnevnom životu i radu",
        },
      ],
    },
    {
      text: {
        en: "Breath Awareness & Prāṇāyāma (25–60 min)",
        de: "Atemwahrnehmung & Prāṇāyāma (25–60 Min.)",
        hr: "Svjesnost daha i Prāṇāyāma (25–60 min)",
      },
      children: [
        {
          en: "Introduction to conscious breathing",
          de: "Einführung in die bewusste Atmung",
          hr: "Uvod u svjesno disanje",
        },
        {
          text: {
            en: "Selected breathing practices, including:",
            de: "Ausgewählte Atemtechniken, darunter:",
            hr: "Odabrane tehnike disanja, uključujući:",
          },
          children: [
            {
              en: "Diaphragmatic breathing",
              de: "Zwerchfellatmung",
              hr: "Dijafragmalno disanje",
            },
            {
              en: "Three-Part Breath (Dīrgha Prāṇāyāma)",
              de: "Dreiteiliger Atem (Dīrgha Prāṇāyāma)",
              hr: "Trodijelni dah (Dīrgha Prāṇāyāma)",
            },
            {
              en: "Extended Exhalation (Viṣama Vṛtti)",
              de: "Verlängerte Ausatmung (Viṣama Vṛtti)",
              hr: "Produženi izdah (Viṣama Vṛtti)",
            },
            {
              en: "Box Breathing (Sama Vṛtti Kumbhaka)",
              de: "Box-Atmung (Sama Vṛtti Kumbhaka)",
              hr: "Kvadratno disanje (Sama Vṛtti Kumbhaka)",
            },
            {
              en: "Alternate Nostril Breathing (Nādi Śodhana)",
              de: "Wechselatmung (Nādi Śodhana)",
              hr: "Naizmjenično disanje kroz nosnice (Nādi Śodhana)",
            },
          ],
        },
      ],
    },
    {
      text: {
        en: "Guided Meditation (20–40 min)",
        de: "Geführte Meditation (20–40 Min.)",
        hr: "Vođena meditacija (20–40 min)",
      },
      children: [
        {
          en: "Posture, props, and comfort",
          de: "Haltung, Hilfsmittel und Komfort",
          hr: "Položaj tijela, pomagala i udobnost",
        },
        {
          en: "Breath awareness",
          de: "Atemwahrnehmung",
          hr: "Svjesnost daha",
        },
        {
          en: "Body awareness",
          de: "Körperwahrnehmung",
          hr: "Svjesnost tijela",
        },
        {
          en: "Present-moment attention",
          de: "Aufmerksamkeit im gegenwärtigen Moment",
          hr: "Pažnja u sadašnjem trenutku",
        },
      ],
    },
    {
      text: {
        en: "Kriyā & Somatic Preparation (10–20 min)",
        de: "Kriyā & somatische Vorbereitung (10–20 Min.)",
        hr: "Kriyā i somatska priprema (10–20 min)",
      },
      children: [
        {
          en: "Gentle preparatory movement practices to connect breath and body awareness",
          de: "Sanfte vorbereitende Bewegungsübungen zur Verbindung von Atem- und Körperwahrnehmung",
          hr: "Nježne pripremne vježbe pokreta za povezivanje svjesnosti daha i tijela",
        },
      ],
    },
    {
      text: {
        en: "Kunga Yoga Slow Flow (40–65 min)",
        de: "Kunga Yoga Slow Flow (40–65 Min.)",
        hr: "Kunga Yoga Slow Flow (40–65 min)",
      },
      children: [
        {
          text: {
            en: "An accessible yoga practice for all experience levels, exploring:",
            de: "Eine Yogapraxis für alle Erfahrungsstufen mit Schwerpunkt auf:",
            hr: "Pristupačna praksa joge za sve razine iskustva s naglaskom na:",
          },
          children: [
            {
              en: "Breath-movement integration",
              de: "Verbindung von Atem und Bewegung",
              hr: "Povezivanje daha i pokreta",
            },
            {
              en: "Mindful transitions",
              de: "Achtsame Übergänge",
              hr: "Svjesni prijelazi",
            },
            {
              en: "Balance, stability, and ease",
              de: "Balance, Stabilität und Leichtigkeit",
              hr: "Ravnoteža, stabilnost i lakoća",
            },
            {
              en: "Exploring awareness through extended holds",
              de: "Bewusstes Wahrnehmen in länger gehaltenen Positionen",
              hr: "Razvijanje svjesnosti kroz dulje zadržavanje položaja",
            },
          ],
        },
      ],
    },
    {
      text: {
        en: "Break (10 min)",
        de: "Pause (10 Min.)",
        hr: "Pauza (10 min)",
      },
    },
    {
      text: {
        en: "Āsana Laboratory (30–60 min)",
        de: "Āsana-Labor (30–60 Min.)",
        hr: "Āsana laboratorij (30–60 min)",
      },
      children: [
        {
          text: {
            en: "Interactive exploration of yoga postures, including:",
            de: "Interaktive Erkundung von Yoga-Haltungen mit Schwerpunkt auf:",
            hr: "Interaktivno istraživanje joga položaja koje uključuje:",
          },
          children: [
            {
              en: "Alignment and body awareness",
              de: "Ausrichtung und Körperwahrnehmung",
              hr: "Poravnanje i svjesnost tijela",
            },
            {
              en: "Balance and stability",
              de: "Balance und Stabilität",
              hr: "Ravnoteža i stabilnost",
            },
            {
              en: "Modifications and variations",
              de: "Anpassungen und Variationen",
              hr: "Prilagodbe i varijacije",
            },
            {
              en: "Learning through observation and shared exploration",
              de: "Gegenseitiges Beobachten und gemeinsames Erkunden",
              hr: "Učenje kroz promatranje i zajedničko istraživanje",
            },
            {
              en: "Practical application of mindfulness through movement",
              de: "Praktische Anwendung von Achtsamkeit in der Bewegung",
              hr: "Praktična primjena svjesnosti kroz pokret",
            },
          ],
        },
      ],
    },
    {
      text: {
        en: "Closing Practice & Reflection (15–20 min)",
        de: "Abschlusspraxis & Reflexion (15–20 Min.)",
        hr: "Završna praksa i refleksija (15–20 min)",
      },
      children: [
        {
          en: "Short closing meditation",
          de: "Kurze Abschlussmeditation",
          hr: "Kratka završna meditacija",
        },
        {
          en: "Group reflection and exchange",
          de: "Gemeinsame Reflexion und Austausch",
          hr: "Zajedničko promišljanje i razmjena iskustava",
        },
        {
          en: "Integrating mindfulness into everyday life",
          de: "Achtsamkeit in den Alltag integrieren",
          hr: "Integracija svjesnosti u svakodnevni život",
        },
      ],
    },
  ],
} as const;

export const detail: LocalizedListItem = {
  text: "",
  listType: "h3",
  children: [
    structure,
    logistics,
  ],
} as const;

export default detail;
