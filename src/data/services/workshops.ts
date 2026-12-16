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
    summary: {
      en: "Workshops at Studio Sun & Sea offer an immersive environment for deeper learning, reflection, refinement, and exploration of postures. These sessions move at a slower, more intentional pace than regular classes, giving time to understand technique, refine movement patterns, and explore alignment and breath with clarity and ease.",
      de: "TODO: Atemgeführt, ruhig und fokussiert. Eine zugängliche, aber dennoch fordernde Praxis, die auf Ausrichtung basiert und Sie dort abholt, wo Sie gerade stehen.",
    },
    description: {
      en: "Each workshop focuses on a specific theme—such as posture foundations, mobility, breathwork, mindful transitions, or seasonal practices. With more time for explanation, demonstration, and personal attention, workshops create room for questions and deeper understanding.",
      de: "TODO: Kunga Yoga ist ein dienstorientierter, nicht-lineagebasierter Yogastil für Menschen aller Hintergründe, Formen, Größen und Fähigkeiten. „Kunga“ ist ein Wort aus Ruanda und bedeutet „helfen“ oder „dienen“. Bitte übernimm persönliche Verantwortung für deine Sicherheit und deine Bedürfnisse und übe auf die Weise, die für dich stimmig ist.\n Kunga Yoga unterstützt soziale Projekte. Ein Teil der Einnahmen aus Kunga-Yoga-Kursen unterstützt gemeinnützige Projekte der Kunga-Gemeinschaft.",
    },
    detail: {
      en: "Workshops are open to all levels and all body types. Props, variations, and supportive techniques are used to help you feel stable, comfortable, and confident throughout the session. You are encouraged to take personal responsibility for your safety and needs, honoring your practice in the way that suits you.\n Workshops typically include a blend of guided practice, technique breakdowns, hands-on or verbal assists, and time for exploration. The slower pace allows you to integrate new information and build confidence in your movement patterns.\n Whether you are new to yoga or looking to refine your practice, workshops offer a supportive space for meaningful growth.",
      de: "TODO: Kunga Yoga Flow verbindet Atem und Bewegung in kreativen Sequenzen, die alle wichtigen Gelenke und Muskelgruppen des Körpers ansprechen und längere Haltungen integrieren. Diese Stunde ist für alle Level geeignet und für alle Körperformen und -fähigkeiten zugänglich. Ausrichtung in den Haltungen (Āsana), Meditation, Atemtechniken (Prāṇāyāma), Bewegung und Achtsamkeit werden eingeführt. Verwende Hilfsmittel (Props), um deine Haltungen zu unterstützen. Fühle dich in den grundlegenden Positionen, die angeboten werden, sicher und wohl.",
    },
  },
  "mindfulness": {
    name: "Mindfulness Workshop",
    label: "Mindfulness Through Breath, Movement, and Stillness",
    inventory: 1,
    summary: {
      en: "A workshop combining mindfulness, breath awareness, meditation, movement, and posture exploration in a relaxed and engaging format suitable for all experience levels. No prior yoga or meditation experience is required.",
    },
    description: {
      en: "The experience is designed to help participants slow down, improve focus, reduce stress, and cultivate greater awareness through practical techniques that can be carried into everyday life and work environments.\n The workshop can be adapted depending on the group's interests and experience level, with greater emphasis on mindfulness, meditation, breathwork, movement, or yoga posture exploration as desired.",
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
