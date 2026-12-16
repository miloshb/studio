// src/data/services/workshop-mindfulness.ts
import type { LocalizedListItem } from "../i18n.ts";

export const groupSize: LocalizedListItem = {
  text: {
    en: "Group Size",
    de: "Gruppengröße",
    hr: "Veličina grupe",
  },
  children: [
    {
      en: "Recommended for 8–15 participants.",
      de: "Empfohlen für 8–15 Teilnehmende.",
      hr: "Preporučeno za 8–15 sudionika.",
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
        en: "Introduction & Intentions (10 min)",
        de: "Einführung & Intentionen (10 Min.)",
        hr: "Uvod i namjere (10 min)",
      },
      children: [
        { en: "Welcome and introductions", de: "Begrüßung und Vorstellungsrunde", hr: "Dobrodošlica i upoznavanje" },
        { en: "Workshop overview", de: "Überblick über den Workshop", hr: "Pregled radionice" },
        { en: "Individual expectations and intentions", de: "Persönliche Erwartungen und Intentionen", hr: "Osobna očekivanja i namjere" },
        { en: "Group agreements", de: "Gruppenvereinbarungen", hr: "Zajednički dogovori" },
      ],
    },
    {
      text: {
        en: "Why Practice Mindfulness? (15 min)",
        de: "Warum Achtsamkeit praktizieren? (15 Min.)",
        hr: "Zašto prakticirati svjesnost? (15 min)",
      },
      children: [
        { en: "Attention and awareness", de: "Aufmerksamkeit und Gewahrsein", hr: "Pažnja i svjesnost" },
        { en: "Stress and nervous system regulation", de: "Stress und Regulation des Nervensystems", hr: "Stres i regulacija živčanog sustava" },
        { en: "Mindfulness beyond meditation", de: "Achtsamkeit über die Meditation hinaus", hr: "Svjesnost izvan meditacije" },
        { en: "Practical applications in daily life and work", de: "Praktische Anwendung im Alltag und Beruf", hr: "Praktična primjena u svakodnevnom životu i radu" },
      ],
    },
    {
      text: {
        en: "Breath Awareness & Prāṇāyāma (20 min)",
        de: "Atemwahrnehmung & Prāṇāyāma (20 Min.)",
        hr: "Svjesnost daha i Prāṇāyāma (20 min)",
      },
      children: [
        { en: "Introduction to conscious breathing", de: "Einführung in das bewusste Atmen", hr: "Uvod u svjesno disanje" },
        { en: "Diaphragmatic breathing", de: "Zwerchfellatmung", hr: "Dijafragmalno disanje" },
        { en: "Three-Part Breath (Dīrgha Prāṇāyāma)", de: "Dreiteiliger Atem (Dīrgha Prāṇāyāma)", hr: "Trodijelni dah (Dīrgha Prāṇāyāma)" },
        { en: "Equal Ratio Breath (Sama Vṛtti)", de: "Gleichmäßiger Atem (Sama Vṛtti)", hr: "Ujednačeni dah (Sama Vṛtti)" },
        { en: "Box Breath (Chaturaṅga / Sama Vṛtti Kumbhaka)", de: "Box-Atmung (Chaturaṅga / Sama Vṛtti Kumbhaka)", hr: "Kvadratno disanje (Chaturaṅga / Sama Vṛtti Kumbhaka)" },
        { en: "Alternating Nostril Breath (Nādi Śodhana)", de: "Wechselatmung (Nādi Śodhana)", hr: "Naizmjenično disanje kroz nosnice (Nādi Śodhana)" },
      ],
    },
    {
      text: {
        en: "Guided Meditation (30 min)",
        de: "Geführte Meditation (30 Min.)",
        hr: "Vođena meditacija (30 min)",
      },
      children: [
        { en: "Posture and comfort", de: "Sitzhaltung und Komfort", hr: "Položaj tijela i udobnost" },
        { en: "Breath awareness", de: "Atemwahrnehmung", hr: "Svjesnost daha" },
        { en: "Body awareness", de: "Körperwahrnehmung", hr: "Svjesnost tijela" },
        { en: "Present-moment attention", de: "Aufmerksamkeit im gegenwärtigen Moment", hr: "Pažnja u sadašnjem trenutku" },
      ],
    },
    {
      text: {
        en: "Kriyā & Somatic Preparation (20 min)",
        de: "Kriyā & somatische Vorbereitung (20 Min.)",
        hr: "Kriyā i somatska priprema (20 min)",
      },
      children: [
        {
          en: "Gentle preparatory movement practices to connect breath and body awareness.",
          de: "Sanfte vorbereitende Bewegungsübungen zur Verbindung von Atem- und Körperwahrnehmung.",
          hr: "Nježne pripremne vježbe pokreta za povezivanje svjesnosti daha i tijela.",
        },
      ],
    },
    {
      text: {
        en: "Kunga Yoga Slow Flow (60–75 min)",
        de: "Kunga Yoga Slow Flow (60–75 Min.)",
        hr: "Kunga Yoga Slow Flow (60–75 min)",
      },
      children: [
        {
          text: {
            en: "An accessible all-levels yoga practice emphasizing:",
            de: "Eine zugängliche Yogapraxis für alle Level mit Fokus auf:",
            hr: "Pristupačna praksa joge za sve razine s naglaskom na:",
          },
          children: [
            { en: "Breath-movement integration", de: "Verbindung von Atem und Bewegung", hr: "Povezivanje daha i pokreta" },
            { en: "Mindful transitions", de: "Achtsame Übergänge", hr: "Svjesni prijelazi" },
            { en: "Balance, stability, and ease", de: "Balance, Stabilität und Leichtigkeit", hr: "Ravnoteža, stabilnost i lakoća" },
            { en: "Extended holds and awareness", de: "Längere Haltungen und Achtsamkeit", hr: "Dulje zadržavanje položaja i svjesnost" },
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
        en: "Āsana Laboratory (45–60 min)",
        de: "Āsana-Labor (45–60 Min.)",
        hr: "Āsana laboratorij (45–60 min)",
      },
      children: [
        {
          text: {
            en: "Interactive posture exploration including:",
            de: "Interaktive Erkundung der Haltungen mit Fokus auf:",
            hr: "Interaktivno istraživanje položaja koje uključuje:",
          },
          children: [
            { en: "Alignment principles", de: "Ausrichtungsprinzipien", hr: "Načela poravnanja" },
            { en: "Balance and stability", de: "Balance und Stabilität", hr: "Ravnoteža i stabilnost" },
            { en: "Modifications and variations", de: "Modifikationen und Variationen", hr: "Prilagodbe i varijacije" },
            { en: "Partner observation", de: "Partnerbeobachtung", hr: "Promatranje u paru" },
            { en: "Practical application of mindfulness through movement", de: "Praktische Anwendung von Achtsamkeit in der Bewegung", hr: "Praktična primjena svjesnosti kroz pokret" },
          ],
        },
      ],
    },
    {
      text: {
        en: "Closing Practice & Reflection (10 min)",
        de: "Abschlusspraxis & Reflexion (10 Min.)",
        hr: "Završna praksa i refleksija (10 min)",
      },
      children: [
        { en: "Short meditation", de: "Kurze Meditation", hr: "Kratka meditacija" },
        { en: "Group discussion", de: "Gruppendiskussion", hr: "Grupna rasprava" },
        { en: "Questions and reflections", de: "Fragen und Reflexionen", hr: "Pitanja i promišljanja" },
      ],
    },
  ],
} as const;

export const detail : LocalizedListItem = {
  text: "",
  listType: "h3",
  children: [
    structure,
    groupSize,
  ],
} as const;

export default detail;
