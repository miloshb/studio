// src/data/services/classes.ts
import type { Product } from "../types.ts";

type RawProduct = Omit<Product, "id" | "category">;
/**
 * Class catalogue for Studio Sun & Sea.
 */
const rawClasses: Record<string, RawProduct> = {
  "foundational": {
    name: "Kunga Yoga Flow",
    summary: {
      en: "Breath-led, calm, and focused movement. Accessible yet challenging, alignment-based practice that meets you where you are.",
      de: "Atemgeführt, ruhig und fokussiert. Eine zugängliche, aber dennoch fordernde Praxis, die auf Ausrichtung basiert und Sie dort abholt, wo Sie gerade stehen.",
    },
    description: {
      en: "Kunga Yoga Flow classes link breath and movement in creative sequences that work all of the major joints and muscles of the body and incorporate extended holds. This class is open to all levels and accessible to any and all body types. Posture (Āsana) alignment, meditation, breathing techniques (Prāṇāyāma), movement, and mindfulness are introduced. Use props to support your poses. Feel comfortable in the foundational postures that are offered.",
      de: "Kunga Yoga Flow verbindet Atem und Bewegung in kreativen Sequenzen, die alle wichtigen Gelenke und Muskelgruppen des Körpers ansprechen und längere Haltungen integrieren. Diese Stunde ist für alle Level geeignet und für alle Körperformen und -fähigkeiten zugänglich. Ausrichtung in den Haltungen (Āsana), Meditation, Atemtechniken (Prāṇāyāma), Bewegung und Achtsamkeit werden eingeführt. Verwende Hilfsmittel (Props), um deine Haltungen zu unterstützen. Fühle dich in den grundlegenden Positionen, die angeboten werden, sicher und wohl.",
      hr: "Kunga Yoga Flow povezuje dah i pokret u kreativnim sekvencama koje aktiviraju sve glavne zglobove i mišiće tijela te uključuju dulje zadržavanje položaja. Sat je otvoren za sve razine i prilagođen svakoj tjelesnoj građi. Upoznaju se pravilno poravnanje u položajima (Āsana), tehnike disanja (Prāṇāyāma), pokret, meditacija i svjesnost. Koristite rekvizite (Props) kao podršku tijelu i opustite se u osnovnim položajima.",
    },
    detail: {
      en: "Kunga Yoga is a service-oriented non-lineage style of yoga for all people of all backgrounds, shapes, sizes, and abilities. „Kunga“ is a Rwandan word meaning „to help or to serve“. Please take personal responsibility for your safety and your needs, honoring your practice in the way that suits you.\n Kunga Yoga classes support service work. A portion of proceeds from Kunga Yoga classes supports charitable projects chosen by the Kunga community.",
      de: "Kunga Yoga ist ein dienstorientierter, nicht-lineagebasierter Yogastil für Menschen aller Hintergründe, Formen, Größen und Fähigkeiten. „Kunga“ ist ein Wort aus Ruanda und bedeutet „helfen“ oder „dienen“. Bitte übernimm persönliche Verantwortung für deine Sicherheit und deine Bedürfnisse und übe auf die Weise, die für dich stimmig ist.\n Kunga Yoga unterstützt soziale Projekte. Ein Teil der Einnahmen aus Kunga-Yoga-Kursen unterstützt gemeinnützige Projekte der Kunga-Gemeinschaft.",
      hr: "Kunga Yoga je stil joge usmjeren na doprinos zajednici, neovisan o pojedinoj tradiciji, namijenjen ljudima različitih životnih iskustava, građe, dobi i sposobnosti. „Kunga“ je riječ iz Ruande koja znači „pomoći ili podržati“. Molimo vas da preuzmete osobnu odgovornost za svoju sigurnost i potrebe te da svoju praksu prilagodite onome što vam najbolje odgovara.\n Kunga Yoga podržava rad za opće dobro – dio prihoda od satova Kunga Yoge usmjerava se u dobrotvorne projekte koje odabire Kunga zajednica.",
    },
    image: {
      src: '/images/classes/yoga-class-siva-darsana-400.webp',
      alt: "Śiva Darśana",
      thumbnail: "lg",
      class: "thumbnail-right",
    },
  },
  "26+2-hot": {
    name: "Hot 26+2",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    summary: {
      en: "Traditional hot yoga sequence of 26 postures and 2 breathing exercises. Offered in 60-minute (Express) and 90-minute (Classic) formats.",
      de: "Traditionelle heiße Yoga Abfolge von 26 Haltungen und 2 Atemübungen. Angeboten als 60-minütige (Express) und 90-minütige (Classic) Variante.",
    },
    description: {
      en: "A steady, meditative practice following the classic 26 postures and 2 breathing exercises.",
      de: "Eine ruhige, meditative Praxis basierend auf den klassischen 26 Haltungen und 2 Atemübungen.",
      hr: "Stabilna, meditativna praksa koja prati klasičnih 26 položaja i 2 vježbe disanja.",
    },
    detail: {
      en: "Heated to 38°C with 40% humidity. Offered in 90-minute (Classic) and 60-minute (Express) formats.",
      de: "Unterrichtet bei 38°C und 40% Luftfeuchtigkeit. Angeboten im 90-Minuten- (Classic) und 60-Minuten-Format (Express).",
      hr: "Sat se održava na 38°C i 40% vlažnosti zraka. Dostupno u 90-minutnom (Classic) i 60-minutnom (Express) formatu.",
    },
  },
  "26+2-non-heated": {
    name: "26+2 (Non-Heated)",
    summary: {
      en: "A steady, meditative sequence of 26 postures and 2 breathing exercises, taught without added heat. Offered in 60-minute (Express) and 90-minute (Classic) formats.",
      de: "Eine stabile, meditative Abfolge von 26 Haltungen und 2 Atemübungen, unterrichtet ohne zusätzliche Wärme. Angeboten als 60-minütige (Express) und 90-minütige (Classic) Variante.",
    },
    description: {
      en: "A steady, meditative practice following the classic 26 postures and 2 breathing exercises.",
      de: "Eine ruhige, meditative Praxis basierend auf den klassischen 26 Haltungen und 2 Atemübungen.",
      hr: "Stabilna, meditativna praksa koja prati klasičnih 26 položaja i 2 vježbe disanja.",
    },
    detail: {
      en: "Taught at room temperature, this version offers all the structure, clarity, and focus of the traditional sequence without the intensity of heat. Offered in 90-minute (Classic) and 60-minute (Express) formats.\n Ideal for anyone who wants to learn the postures, build strength and balance progressively, or experience the grounding rhythm of 26+2 in a calm, accessible environment.",
      de: "Bei Raumtemperatur unterrichtet bietet diese Version die Struktur, Klarheit und den Fokus der traditionellen Sequenz, ohne die Intensität der Hitze. Angeboten in 90-Minuten- (Classic) und 60-Minuten-Formaten (Express).\n Ideal für alle, die die Haltungen erlernen, Kraft und Balance schrittweise aufbauen oder den erdenden Rhythmus von 26+2 in einer ruhigen, zugänglichen Umgebung erleben möchten.",
      hr: "Ova verzija, koja se izvodi na sobnoj temperaturi, nudi svu strukturu, jasnoću i fokus tradicionalne sekvence bez intenziteta topline. Dostupna je u 90-minutnom (Classic) i 60-minutnom (Express) formatu.\n Idealno za svakoga tko želi naučiti položaje, postupno razvijati snagu i ravnotežu ili iskusiti umirujući ritam 26+2 u mirnom, pristupačnom okruženju.",
    },
    image: {
      src: '/images/classes/yoga-natarajasana-400.webp',
      alt: "Naṭarājāsana (Standing Bow)",
      thumbnail: "md",
      class: "thumbnail-right",
    },
  },
  "yin": {
    name: "Yin / Restorative",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "A slow, grounding, deeply supportive practice. Long-held, prop-supported postures invite gentle release, deep relaxation, and nervous system restoration.",
      de: "Eine langsame, erdende und tief unterstützende Praxis. Länger gehaltene, mit Hilfsmitteln unterstützte Positionen fördern sanftes Loslassen, tiefe Entspannung und Regeneration.",
      hr: "Spora, uzemljujuća i duboko podržavajuća praksa. Dulje zadržani položaji uz podršku rekvizita potiču nježno otpuštanje napetosti, duboko opuštanje i obnovu živčanog sustava.",
    },
  },
  "barre": {
    name: "Barre",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "Strength, alignment, rhythm, and mindful conditioning. Low-impact, ballet-inspired movements build deep core stability, endurance, and graceful posture.",
      de: "Kraft, Ausrichtung, Rhythmus und achtsames Training. Gelenkschonende, vom Ballett inspirierte Bewegungen stärken die Tiefenmuskulatur, Ausdauer und eine aufrechte Haltung.",
      hr: "Snaga, poravnanje, ritam i svjesno jačanje tijela. Nježni pokreti inspirirani baletom razvijaju stabilnost trupa, izdržljivost i pravilno držanje.",
    },
  },
  "meditation": {
    name: "Meditation",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "A quiet, guided space to settle, breathe, and reconnect. Explore simple breath awareness and stillness techniques to calm the mind and carry clarity into daily life.",
      de: "Ein ruhiger, geführter Raum zum Ankommen, Atmen und Entspannen. Einfache Atem- und Achtsamkeitsübungen helfen, den Geist zu beruhigen und Klarheit in den Alltag mitzunehmen.",
      hr: "Miran, vođeni prostor za smirenje, disanje i povezivanje sa sobom. Jednostavne tehnike svjesnog disanja i tišine umiruju um i donose jasnoću u svakodnevicu.",
    },
  },
};

// Inject ID and category into each class for easier reference and type safety
export const studioClasses: Record<string, Product> = Object.fromEntries(
  Object.entries(rawClasses).map(([id, product]) => [
    id,
    { ...product, id, category: "class" },
  ])
);

export default studioClasses;
