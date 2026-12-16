// src/data/services/workshops.ts
import type { Product } from "../types.ts";
import mindfulnessDetail from "./workshop-mindfulness.ts";

type RawProduct = Omit<Product, "id" | "category">;
/**
 * Workshop catalogue for Studio Sun & Sea.
 */
const rawWorkshops: Record<string, RawProduct> = {
  "foundational": {
    name: "Yoga Workshops",
    label: {
      en: "Deepen your practice with our specialized workshops",
      de: "Vertiefen Sie Ihre Praxis mit unseren spezialisierten Workshops",
    },
    summary: {
      en: "Workshops at Studio Sun & Sea offer an immersive environment for deeper learning, reflection, refinement, and exploration of postures. These sessions move at a slower, more intentional pace than regular classes, giving time to understand technique, refine movement patterns, and explore alignment and breath with clarity and ease.",
      de: "Workshops im Studio Sun & Sea bieten einen ruhigen, großzügigen Rahmen für vertieftes Lernen, Reflexion, Verfeinerung und die Erkundung von Haltungen. Diese Sessions verlaufen langsamer und bewusster als reguläre Klassen und geben dir Zeit, Technik zu verstehen, Bewegungsmuster zu verfeinern sowie Ausrichtung und Atem mit Klarheit und Leichtigkeit zu erkunden.",
    },
    description: {
      en: "Each workshop focuses on a specific theme—such as posture foundations, mobility, breathwork, mindful transitions, or seasonal practices. With more time for explanation, demonstration, and personal attention, workshops create room for questions and deeper understanding.",
      de: "Jeder Workshop widmet sich einem bestimmten Thema - zum Beispiel Grundlagen der Ausrichtung, Mobilität, Atemarbeit, achtsame Übergänge oder saisonale Schwerpunkte. Mit mehr Raum für Erklärungen, Demonstrationen und persönliche Unterstützung entsteht ein Umfeld, das Fragen und tiefes Verständnis ermöglicht.",
    },
    detail: {
      en: "Workshops are open to all levels and all body types. Props, variations, and supportive techniques are used to help you feel stable, comfortable, and confident throughout the session. You are encouraged to take personal responsibility for your safety and needs, honoring your practice in the way that suits you.\n Workshops typically include a blend of guided practice, technique breakdowns, hands-on or verbal assists, and time for exploration. The slower pace allows you to integrate new information and build confidence in your movement patterns.\n Whether you are new to yoga or looking to refine your practice, workshops offer a supportive space for meaningful growth.",
      de: "Workshops sind für alle Level und alle Körpertypen geeignet. Hilfsmittel, Variationen und unterstützende Techniken sorgen dafür, dass du dich stabil, wohl und sicher fühlst. Du wirst ermutigt, Verantwortung für deine Bedürfnisse zu übernehmen und deine Praxis so zu gestalten, wie es dir entspricht.\n Workshops beinhalten in der Regel eine Mischung aus angeleiteter Praxis, Technik-Vertiefung, Hands-on- oder verbalen Assists sowie Zeit für eigene Erkundung. Das langsamere Tempo ermöglicht es dir, neue Informationen zu integrieren und Vertrauen in deine Bewegungsmuster aufzubauen.\n Ob du neu im Yoga bist oder deine Praxis verfeinern möchtest - Workshops bieten einen unterstützenden Raum für nachhaltiges Wachstum.",
    },
  },
  "mindfulness": {
    name: "Mindfulness Workshop",
    label: {
      en: "Mindfulness Through Breath, Movement, and Stillness",
      de: "Achtsamkeit durch Atmung, Bewegung und Stille",
    },
    inventory: 1,
    summary: {
      en: "A workshop combining mindfulness, breath awareness, meditation, movement, and posture exploration in a relaxed and engaging format suitable for all experience levels. No prior yoga or meditation experience is required.",
      de: "Ein Workshop, der Achtsamkeit, bewusste Atmung, Meditation, Bewegung und das Erkunden von Yoga-Haltungen in einer entspannten und abwechslungsreichen Atmosphäre verbindet. Für alle Erfahrungsstufen geeignet. Vorkenntnisse in Yoga oder Meditation sind nicht erforderlich.",
    },
    description: {
      en: "The experience is designed to help participants slow down, improve focus, reduce stress, and cultivate greater awareness through practical techniques that can be carried into everyday life and work environments.\n The workshop can be adapted depending on the group's interests and experience level, with greater emphasis on mindfulness, meditation, breathwork, movement, or yoga posture exploration as desired.",
      de: "Der Workshop lädt dazu ein, zur Ruhe zu kommen, die Konzentration zu stärken, Stress abzubauen und durch praktische Übungen mehr Achtsamkeit zu entwickeln. Die vermittelten Techniken lassen sich einfach in den Alltag und das Berufsleben integrieren.\n Je nach Interessen und Erfahrung der Gruppe können unterschiedliche Schwerpunkte gesetzt werden, etwa auf Achtsamkeit, Meditation, Atemarbeit, Bewegung oder das Erkunden von Yoga-Haltungen.",
    },
    detail: mindfulnessDetail,
    image: {
      src: '/images/classes/yoga-class-sukhasana-anjali-mudra-400.webp',
      alt: "Sukhasana Añjali Mudrā",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
};

// Inject ID and category (treated as mini-retreats) into each workshop for easier reference and type safety
export const workshops: Record<string, Product> = Object.fromEntries(
  Object.entries(rawWorkshops).map(([id, product]) => [
    id,
    { ...product, id, category: "retreat" },
  ])
);
