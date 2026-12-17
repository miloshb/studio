// src/data/services/privates.ts
import type { Product, SessionKey } from "../types.ts";

type RawProduct = Omit<Product, "id" | "category">;
/**
 * Private catalogue for Studio Sun & Sea.
 */
const rawPrivates: Record<SessionKey, RawProduct> = {
  single: {
    name: "One-to-One Yoga",
    tagline: {
      en: "Personalized Practice",
      de: "Personalisierte Einzelunterricht",
    },
    description: {
      en: "Private yoga sessions offer a personalized practice designed around your individual needs, goals, and movement patterns. In these one-to-one sessions, we explore posture (Āsana) alignment, breathwork (Prāṇāyāma), and mindful movement at a pace that supports your body and your learning style. Hands-on assists, verbal cueing, and detailed alignment guidance help you feel safe, supported, and confident in each shape.\n Together, we workshop foundational postures, refine transitions, and explore modifications or progressions that suit your unique anatomy. Whether you are building strength, increasing mobility, recovering from injury, or deepening your understanding of yoga, private sessions create space for focused attention and meaningful growth.\n These sessions are open to all levels and all body types. Props, variations, and supportive techniques are used to help you feel stable and comfortable. You are encouraged to take personal responsibility for your safety and needs, honoring your practice in the way that suits you.",
      de: "Private Yogastunden bieten eine individuell abgestimmte Praxis, die auf deine persönlichen Bedürfnisse, Ziele und Bewegungsmuster zugeschnitten ist. In diesen Eins-zu-eins-Sitzungen erforschen wir die Ausrichtung der Körperhaltungen (Āsana), Atemtechniken (Prāṇāyāma) und achtsame Bewegungen in einem Tempo, das deinen Körper und deinen Lernstil unterstützt. Hands-on-Assists, verbale Hinweise und präzise Ausrichtungsanleitungen helfen dir, dich in jeder Haltung sicher, getragen und selbstbewusst zu fühlen.\n Gemeinsam erarbeiten wir grundlegende Haltungen, verfeinern Übergänge und erkunden Modifikationen oder Progressionen, die zu deiner individuellen Anatomie passen. Ob du Kraft aufbauen, deine Beweglichkeit erhöhen, dich von einer Verletzung erholen oder dein Verständnis von Yoga vertiefen möchtest – private Sitzungen schaffen Raum für fokussierte Aufmerksamkeit und nachhaltiges Wachstum.\n Diese Sitzungen sind für alle Erfahrungsstufen und alle Körpertypen geeignet. Hilfsmittel, Variationen und unterstützende Techniken werden genutzt, um dir Stabilität und Komfort zu bieten. Du wirst ermutigt, persönliche Verantwortung für deine Sicherheit und deine Bedürfnisse zu übernehmen und deine Praxis so zu gestalten, wie sie dir entspricht.",
    },
    image: {
      src: "/images/classes/yoga-parivrtta-utthita-asva-sanchalanasana-400.webp",
      alt: "Parivrtta Utthita Aśva Sanchalanāsana",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
  duet: {
    name: "Duet Yoga",
    tagline: {
      en: "Paired Practice",
      de: "Partnerpraxis",
    },
    description: {
      en: "Duet sessions offer a shared private experience for two students who want to practice together while still receiving individualized attention. These sessions blend personalized alignment work with the supportive energy of practicing alongside a partner, friend, or family member. Whether you are building strength, increasing mobility, recovering from injury, or deepening your understanding of yoga, duet sessions create space for meaningful growth alongside a partner.\n We explore posture (Āsana) alignment, breathwork (Prāṇāyāma), and mindful movement in a way that honors each person’s unique body and learning style. Hands-on assists, verbal cueing, and tailored modifications help both students feel safe, supported, and confident in their practice.\n Duet sessions are open to all levels and all body types. Props and variations are used to ensure accessibility and comfort. You are encouraged to take personal responsibility for your safety and needs, honoring your practice in the way that suits you.",
      de: "Duet-Sitzungen bieten ein gemeinsames privates Erlebnis für zwei Personen, die zusammen üben möchten und dennoch individuelle Aufmerksamkeit erhalten wollen. Diese Sitzungen verbinden personalisierte Ausrichtungsarbeit mit der unterstützenden Energie des gemeinsamen Übens mit einem Partner, Freund oder Familienmitglied. Ob ihr Kraft aufbauen, Beweglichkeit erhöhen, euch von einer Verletzung erholen oder euer Verständnis von Yoga vertiefen möchtet – Duet-Sitzungen schaffen Raum für gemeinsames, bedeutungsvolles Wachstum.\n Wir erforschen die Ausrichtung der Körperhaltungen (Āsana), Atemtechniken (Prāṇāyāma) und achtsame Bewegungen auf eine Weise, die den einzigartigen Körper und Lernstil jeder Person respektiert. Hands-on-Assists, verbale Hinweise und angepasste Modifikationen helfen beiden Übenden, sich sicher, unterstützt und selbstbewusst zu fühlen.\n Duet-Sitzungen sind für alle Erfahrungsstufen und alle Körpertypen geeignet. Hilfsmittel und Variationen werden genutzt, um Zugänglichkeit und Komfort zu gewährleisten. Ihr werdet ermutigt, persönliche Verantwortung für eure Sicherheit und Bedürfnisse zu übernehmen und eure Praxis so zu gestalten, wie sie euch entspricht.",
    },
    image: {
      src: "/images/classes/yoga-class-parivrtta-utkatasana-400.webp",
      alt: "Parivrtta Utkatāsana",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
  group: {
    name: "Small-Group Yoga",
    tagline: {
      en: "Personalized Group Practice (Up to 4 Students)",
      de: "Personalisierte Gruppenpraxis (bis zu 4 Personen)",
    },
    description: {
      en: "Small-group private sessions offer a personalized yoga experience for a small circle of students who want the intimacy of private instruction with the shared energy of group practice. With a maximum of four students, these sessions allow for meaningful alignment support, individualized cueing, and a practice tailored to the needs of the group.\n We explore posture (Āsana) alignment, breathwork (Prāṇāyāma), and mindful movement in creative sequences that support a range of bodies and experience levels. Hands-on assists and thoughtful modifications help each student feel safe, stable, and confident.\n Small-group sessions are open to all levels and all body types. Props and variations are used to ensure accessibility and comfort. Students are encouraged to take personal responsibility for their safety and needs, honoring their practice in the way that suits them.",
      de: "Kleingruppen-Privatstunden bieten eine personalisierte Yogaerfahrung für eine kleine Gruppe von Übenden, die die Intimität privater Anleitung mit der gemeinsamen Energie einer Gruppenpraxis verbinden möchten. Mit maximal vier Teilnehmenden ermöglichen diese Sitzungen eine sinnvolle Ausrichtungsunterstützung, individuelle Hinweise und eine Praxis, die auf die Bedürfnisse der Gruppe abgestimmt ist.\n Wir erforschen die Ausrichtung der Körperhaltungen (Āsana), Atemtechniken (Prāṇāyāma) und achtsame Bewegungen in kreativen Sequenzen, die eine Vielzahl von Körpern und Erfahrungsstufen unterstützen. Hands-on-Assists und durchdachte Modifikationen helfen jeder Person, sich sicher, stabil und selbstbewusst zu fühlen.\n Kleingruppen-Sitzungen sind für alle Erfahrungsstufen und alle Körpertypen geeignet. Hilfsmittel und Variationen werden genutzt, um Zugänglichkeit und Komfort zu gewährleisten. Die Teilnehmenden werden ermutigt, persönliche Verantwortung für ihre Sicherheit und Bedürfnisse zu übernehmen und ihre Praxis so zu gestalten, wie sie ihnen entspricht.",
    },
    image: {
      src: "/images/classes/yoga-class-utkata-konasana-400.webp",
      alt: "Utkaṭa Koṇāsana",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
  private_workshop: {
    name: "Private Workshop",
    tagline: {
      en: "Adapted to Your Group (5-12 Students)",
      de: "Auf eure Gruppe abgestimmt (5-12 Teilnehmende)",
    },
    description: {
      en: "Private workshops offer opportunities for deeper exploration in groups, with content adapted to participants' interests and experience levels. Depending on the group's focus, sessions may explore mindfulness, meditation, breathwork (Prāṇāyāma), movement, or yoga postures (Āsana).",
      de: "Private Workshops bieten Raum für eine vertiefte Auseinandersetzung mit Yoga und Achtsamkeit in einer Gruppe. Je nach Interessen und Erfahrung der Teilnehmenden können unterschiedliche Schwerpunkte gesetzt werden, etwa auf Achtsamkeit, Meditation, Atemarbeit (Prāṇāyāma), Bewegung oder die Erkundung von Yoga-Haltungen (Āsana).",
    },
    image: {
      src: '/images/classes/yoga-class-sukhasana-anjali-mudra-400.webp',
      alt: "Sukhasana Añjali Mudrā",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
};

// Inject ID and category into each private session for easier reference and type safety
export const privateSessions: Record<string, Product> = Object.fromEntries(
  Object.entries(rawPrivates).map(([id, product]) => [
    id,
    { ...product, id, category: "private" },
  ])
);

export default privateSessions;
