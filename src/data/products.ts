// src/data/products.ts
import { journeyLevel } from "./types.ts"
import type { DiscountInfo, ProductPrice, ClassPrice, Product } from "./types.ts";

type RawProductPrice = Omit<ProductPrice, "id">;
/**
 * Product catalogue for Studio Sun & Sea.
 */
const rawProducts: Record<string, RawProductPrice> = {
  // STAY products
  "suite": {
    name: "Wellness Suite",
    category: "stay",
    description: {
      en: "Upgrade to the Wellness Suite for a more spacious and luxurious stay. The Wellness Suite features a private steam spa, soaking tub, comfortable living area, spacious king bedroom, and enhanced amenities designed for deep rest and relaxation.",
      de: "Upgrade auf die Wellness Suite für einen besonders großzügigen und komfortablen Aufenthalt. Die Wellness Suite bietet ein privates Dampfbad, eine Badewanne, einen gemütlichen Wohnbereich, ein großzügiges Schlafzimmer sowie zusätzliche Annehmlichkeiten für tiefe Erholung und Entspannung.",
      hr: "Nadogradite svoj boravak uz Wellness Suite za više prostora, udobnosti i privatnosti. Wellness Suite uključuje privatnu parnu kupelj, kadu za opuštanje, udoban dnevni boravak, prostranu spavaću sobu te dodatne sadržaje osmišljene za duboki odmor i opuštanje.",
    },
    note: "Subject to availability and retreat occupancy.",
    inventory: 1, // Only one Wellness Suite available in Phase 1 (then 3 total after Phase 2)
    eur: 400,
    calculate: true,
    billingUnit: {
      en: "per booking",
      de: "pro Buchung",
      hr: "po rezervaciji",
    },
    standalone: false,
    upgrade: true,
  },
  "residence": {
    name: "Wellness Residence",
    category: "stay",
    description: {
      en: "Upgrade to the luxurious Wellness Residence featuring three private sleeping areas and a private steam spa. Designed for three participants traveling together who wish to share a premium retreat stay experience while enjoying their own private space.",
      de: "Upgrade auf die luxuriöse Wellness Residence mit drei privaten Schlafbereichen. Ideal für drei gemeinsam reisende Teilnehmer, die ein hochwertiges Retreat-Erlebnis teilen und gleichzeitig ihren eigenen Rückzugsraum genießen möchten.",
      hr: "Nadogradite svoj boravak uz luksuznu Wellness Residence s tri privatna prostora za spavanje. Idealno za troje sudionika koji putuju zajedno i žele dijeliti vrhunsko retreat iskustvo uz vlastiti prostor za odmor i privatnost.",
    },
    note: "Per person; 3 participants required.",
    inventory: 2, // Wellness Residences only in Jadranska 33; Grand Residence (Suite+2×Studio = 6 double occ.) not available for retreats
    eur: 400,
    calculate: true,
    billingUnit: {
      en: "×3 participants (each)",
      de: "×3 Teilnehmer (jeweils)",
      hr: "×3 sudionika (svaki)",
    },
    standalone: false,
    upgrade: false, // Wellness Residence only available after Phase 2 (change to true when available)
  },
  "singleOccupancy": {
    name: "Single Occupancy",
    category: "stay",
      description: {
      en: "Enhance your stay with private occupancy for a more spacious, comfortable, and personalized retreat experience.",
      de: "Gestalte deinen Aufenthalt mit einer Einzelbelegung noch persönlicher und genieße mehr Raum, Komfort und Privatsphäre.",
      hr: "Učinite svoj boravak još ugodnijim uz jednokrevetni smještaj te uživajte u više prostora, privatnosti i osobne udobnosti.",
    },
    note: "Subject to availability and retreat occupancy. Assign Studios first, then Apartments.",
    capacity: 4, // Soft limit (additional upgrades may require spillover bookings)
    inventory: 8, // Actual number of stays units available for upgrades if only 8 participants are attending the retreat
    eur: 800,
    calculate: true,
    billingUnit: {
      en: "per participant",
      de: "pro Teilnehmer",
      hr: "po sudioniku",
    },
    standalone: false,
    upgrade: true,
  },

  // RETREAT products
  "arrivalStay": {
    name: "Arrival Stay",
    category: "retreat",
    description: {
      en: "Arrive early, settle into the island rhythm, and begin your retreat fully relaxed. Arrival Stay participants enjoy unlimited access to regular studio classes, beach walks, and unstructured space before beginning the retreat.",
      de: "Reise einige Tage früher an, finde deinen Platz im Rhythmus der Insel und beginne dein Retreat vollkommen entspannt. Teilnehmer des Arrival Stay genießen unbegrenzten Zugang zu den regulären Studiokursen, Spaziergängen am Meer und freier Zeit, bevor das Retreat beginnt.",
      hr: "Dođite nekoliko dana ranije, prepustite se ritmu otoka i započnite svoj retreat potpuno opušteni. Sudionici programa Arrival Stay imaju neograničen pristup redovitim studijskim satovima, šetnjama uz more i slobodnom vremenu prije početka retreata.",
    },
    note: "Per person per night (no retreat programming)",
    eur: 100,
    calculate: true,
    billingUnit: {
      en: "per night",
      de: "pro Nacht",
      hr: "po noćenju",
    },
    standalone: false,
    upgrade: true,
  },
  "integrationStay": {
    name: "Integration Stay",
    category: "retreat",
    description: {
      en: "Continue your time on Brač with additional nights after the retreat concludes. Integration Stay participants enjoy unlimited access to regular studio classes, open practice time, beach walks, journaling, reflection, and unstructured space to integrate their experience before returning home.",
      de: "Verlängere deinen Aufenthalt auf Brač um einige zusätzliche Nächte nach dem Ende des Retreats. Teilnehmer des Integration Stay genießen unbegrenzten Zugang zu regulären Studiokursen, freier Übungszeit, Spaziergängen am Meer, Journaling, Reflexion und ausreichend Raum, um ihre Erfahrungen zu integrieren, bevor sie nach Hause zurückkehren.",
      hr: "Produžite svoj boravak na Braču dodatnim noćenjima nakon završetka retreata. Sudionici programa Integration Stay imaju neograničen pristup redovitim studijskim satovima, vremenu za samostalnu praksu, šetnjama uz more, vođenju dnevnika, refleksiji i slobodnom prostoru za integraciju iskustva prije povratka kući.",
    },
    note: "Per person per night",
    eur: 100,
    calculate: true,
    billingUnit: {
      en: "per night",
      de: "pro Nacht",
      hr: "po noćenju",
    },
    standalone: false,
    upgrade: true,
  },
  "earlyDeparture": {
    name: "Early Departure",
    category: "retreat",
    description: {
      en: "Provides schedule flexibility if attendance for the full week is not feasible.",
      de: "Bietet zeitliche Flexibilität, falls die Teilnahme an der gesamten Woche nicht möglich ist.",
      hr: "Pruža fleksibilnost u rasporedu ako sudjelovanje tijekom cijelog tjedna nije moguće.",
    },
    note: "Available for participants unable to commit to the full retreat week.",
    eur: -100,
    calculate: true,
    billingUnit: {
      en: "per day",
      de: "pro Tag",
      hr: "po danu",
    },
    standalone: false,
    upgrade: true,
  },
  "bringFriend": {
    name: "Bring a Friend",
    category: "retreat",
    description: {
      en: "When two or more friends book a retreat together, each participant receives a complimentary Integration Stay night.",
      de: "Wenn zwei oder mehr Freunde gemeinsam ein Retreat buchen, erhält jede teilnehmende Person eine kostenlose Integration Stay Nacht.",
      hr: "Kada dvoje ili više prijatelja zajedno rezerviraju retreat, svaki sudionik dobiva besplatnu noć u programu Integration Stay.",
    },
    note: "Integration Stay can also be swapped for Arrival Stay.",
    eur: 0,
    billingUnit: {
      en: "2+ participants · Integration Stay",
      de: "2+ Teilnehmer · Integration Stay",
      hr: "2+ sudionika · Integration Stay",
    },
    standalone: false,
    upgrade: true,
  },

  // RETREAT products (core retreat and advanced immersion)
  "advancedImmersion": {
    name: "Advanced Immersion",
    label: {
      en: "5-day program",
      hr: "Petodnevni Yoga Retreat (Brač)",
    },
    category: "retreat",
    tagline: {
      en: "A small-group experience intended for dedicated practitioners who wish to go deeper.",
      de: "Eine intensive Erfahrung in kleiner Gruppe für engagierte Praktizierende, die ihre Praxis vertiefen möchten.",
    },
    summary: {
      en: "An intensive 5-day small-group experience intended for dedicated practitioners who wish to go deeper into the practice. Designed as a standalone retreat or as an extension to the 7-day retreat, Advanced Immersion is a more focused and intimate experience with additional time for practice, reflection, and personalized guidance.",
      de: "Ein intensives fünftägiges Kleingruppenprogramm für Fortgeschrittene, die ihre Praxis vertiefen möchten. Advanced Immersion kann eigenständig gebucht oder als Erweiterung des 7-Tage-Retreat ergänzt werden und bietet zusätzliche Zeit für Praxis, Reflexion und individuelle Begleitung in einem besonders fokussierten Rahmen.",
      hr: "Intenzivan petodnevni program u maloj grupi namijenjen posvećenim praktičarima koji žele produbiti svoju praksu. Advanced Immersion može se pohađati kao samostalni retreat ili kao produžetak 7-dnevnog retreata te pruža dodatno vrijeme za praksu, refleksiju i individualno vodstvo u usmjerenijem i intimnijem okruženju.",
    },
    description: {
      en: "Advanced Immersion focuses on sustained practice, individual attention, thoughtful discussion, and integration. Group size is intentionally limited (six to eight participants) to preserve an intimate learning environment.",
      de: "Die Advanced Immersion konzentriert sich auf nachhaltige Praxis, individuelle Begleitung, vertiefende Gespräche und Integration. Die Gruppengröße ist bewusst auf sechs bis acht Teilnehmende begrenzt, um einen persönlichen und konzentrierten Rahmen zu ermöglichen.",
    },
    detail: {
      en: "Including a six-night stay with arrival on Saturday, Advanced Immersion creates space for deeper exploration and reflection through five days of guided programming beginning on Sunday.\n Participation requires an application and may not be appropriate for every student or stage of practice.\n Advanced Immersion may be attended as a standalone offering or, when available, as a continuation of the Studio Sun & Sea 7-Day Yoga Retreat. Retreat participants receive priority consideration and are eligible for continuation pricing when extending directly into the Advanced Immersion.",
      de: "Mit sechs Übernachtungen und Anreise am Samstag schafft die Advanced Immersion Raum für Vertiefung und Reflexion durch fünf Tage intensiver Begleitung, beginnend am Sonntag.\n Die Teilnahme erfolgt auf Bewerbung und ist nicht für jede Person oder jede Phase der Praxis geeignet.\n Die Advanced Immersion kann als eigenständiges Angebot besucht werden oder, sofern verfügbar, direkt an das Studio Sun & Sea 7-Day Yoga Retreat anschließen. Teilnehmende des Retreats werden bei der Platzvergabe bevorzugt und können bei direktem Übergang den Fortsetzungspreis in Anspruch nehmen.",
    },
    note: "Maximum 8 students; target 5-7; minimum 4",
    duration: 5,
    capacity: 7, // Target participants 5-7
    inventory: 8, // Capped at 8 students
    discountApply: 25, // 25% discount as an upgrade for those already attending the 7-day retreat
    eur: 2000,
    calculate: true,
    billingUnit: {
      en: "5-day program + 6-day stay · small-group intensive",
      de: "5-Tage-Programm + 6 Tage Aufenthalt · Kleingruppen-Intensivkurs",
      hr: "petodnevni program + 6 dana boravka · intenziv u maloj grupi",
    },
    standalone: true,
    upgrade: true,
  },
  "coreRetreat": {
    name: "7-Day Yoga Retreat",
    label: {
      en: "7-day program",
      hr: "Sedmodnevni Yoga Retreat (Brač)",
    },
    category: "retreat",
    tagline: {
      en: "A week of practice, reflection, community, and renewal on the Dalmatian island of Brač.",
      de: "Eine Woche Praxis, Reflexion, Gemeinschaft und Erneuerung auf der dalmatinischen Insel Brač.",
    },
    description: {
      en: "The Studio Sun & Sea Yoga Retreat is designed to create space away from the pace and distractions of everyday life. Through daily yoga, guided practice, time for rest, community meals, and personal reflection, participants are invited to reconnect with themselves and deepen their relationship with practice.",
      de: "Das Studio Sun & Sea Yoga Retreat schafft Raum fernab vom Tempo und den Ablenkungen des Alltags. Durch tägliche Yogapraxis, angeleitete Einheiten, Zeit für Erholung, gemeinsame Mahlzeiten und persönliche Reflexion werden die Teilnehmenden eingeladen, wieder bei sich selbst anzukommen und ihre Beziehung zur eigenen Praxis zu vertiefen.",
    },
    detail: {
      en: "The retreat includes seven days of guided programming and an eight-night stay. Optional arrival begins on Saturday, allowing time for travel and a relaxed transition into the week. Formal retreat programming begins on Sunday and concludes the following Saturday. Departure is on Sunday.\n Shared stay and daily breakfast is included. Optional upgrades such as Wellness Suites and single-occupancy can be added based on availability.",
      de: "Das Retreat umfasst sieben Tage Programm sowie einen achttägigen Aufenthalt. Die Anreise ist bereits am Samstag möglich und ermöglicht eine entspannte Ankunft auf der Insel. Das offizielle Retreat startet am Sonntag und endet am darauffolgenden Samstag. Die Abreise erfolgt am Sonntag.\n Ein gemeinsamer Aufenthalt sowie tägliches Frühstück sind inbegriffen. Wellness-Suiten und Einzelbelegung können je nach Verfügbarkeit hinzugebucht werden.",
    },
    note: "Maximum 16 students; target 12-14; minimum 5-6",
    duration: 7,
    capacity: 14, // Target participants 12-14
    inventory: 16, // Capped at 16 participants
    eur: 2000,
    calculate: true,
    billingUnit: {
      en: "7-day program + 8-day stay",
      de: "7-Tage-Programm + 8 Tage Aufenthalt",
      hr: "sedmodnevni program + 8 dana boravka",
    },
    standalone: true,
    upgrade: false,
  },

  // RESERVATION products
  "bicycle": {
    name: "Bicycle Reservation",
    category: "reservation",
    description: {
      en: "Reserve a bicycle for the day to explore the island at your own pace.",
      de: "Reserviere ein Fahrrad für den Tag, um die Insel in deinem eigenen Tempo zu erkunden.",
      hr: "Rezervirajte bicikl za dan i istražite otok vlastitim tempom.",
    },
    note: "Reservation optional; free when available on a first-come, first-served basis.",
    inventory: 5,
    eur: 5,
    billingUnit: {
      en: "per day",
      de: "pro Tag",
    },
    standalone: true,
  },
  "eMobility": {
    name: "E-Mobility Reservation",
    category: "reservation",
    description: {
      en: "Reserve an electric mobility option for the day to explore the island at your own pace.",
      de: "Reserviere ein Elektrofahrzeug für einen Tag, um die Insel in deinem eigenen Tempo zu erkunden.",
      hr: "Rezervirajte e-bicikl za dan i istražite otok vlastitim tempom.",
    },
    note: "Reservation optional; free when available on a first-come, first-served basis.",
    inventory: 2,
    eur: 10,
    billingUnit: {
      en: "per day",
      de: "pro Tag",
    },
    standalone: true,
  },
  "parking": {
    name: "On-Site Parking Reservation",
    category: "reservation",
    description: {
      en: "Reserve a parking space for your automobile during your stay.",
      de: "Reserviere einen Parkplatz für dein Auto während deines Aufenthalts.",
      hr: "Rezervirajte parking mjesto za vaše auto tijekom boravka.",
    },
    note: "Advance reservation required.",
    inventory: 3,
    eur: 5,
    billingUnit: {
      en: "per day",
      de: "pro Tag",
    },
    standalone: true,
  },
};
// Inject ID into each product for easier reference and type safety
const products: Record<string, ProductPrice> = Object.fromEntries(
  Object.entries(rawProducts).map(([id, product]) => [
    id,
    { ...product, id },
  ])
);
export type ProductKey = keyof typeof products;

type RawProduct = Omit<Product, "id">;
/**
 * Class catalogue for Studio Sun & Sea.
 */
export const studioClasses: Record<string, RawProduct> = {
  "foundational": {
    name: "Kunga Yoga Flow",
    category: "class",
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
  "26+2": {
    name: "26+2",
    category: "class",
    description: {
      en: "A steady, meditative practice following the classic 26 postures and 2 breathing exercises.",
      de: "Eine ruhige, meditative Praxis basierend auf den klassischen 26 Haltungen und 2 Atemübungen.",
      hr: "Stabilna, meditativna praksa koja prati klasičnih 26 položaja i 2 vježbe disanja.",
    },
    detail: {
      en: "Heated to 38°C with 40% humidity. Offered in 90-minute (Classic) and 60-minute (Express) formats.",
      de: "Unterrichtet bei 38 °C und 40 % Luftfeuchtigkeit. Angeboten im 90-Minuten- (Classic) und 60-Minuten-Format (Express).",
      hr: "Sat se održava na 38 °C i 40 % vlažnosti zraka. Dostupno u 90-minutnom (Classic) i 60-minutnom (Express) formatu.",
    },
  },
  "26+2-non-heated": {
    name: "26+2 (Non-Heated)",
    category: "class",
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
    category: "class",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "A slow, grounding, deeply supportive practice. Long-held, prop-supported postures invite gentle release, deep relaxation, and nervous system restoration.",
      de: "Eine langsame, erdende und tief unterstützende Praxis. Länger gehaltene, mit Hilfsmitteln unterstützte Positionen fördern sanftes Loslassen, tiefe Entspannung und Regeneration.",
      hr: "Spora, uzemljujuća i duboko podržavajuća praksa. Dulje zadržani položaji uz podršku rekvizita potiču nježno otpuštanje napetosti, duboko opuštanje i obnovu živčanog sustava.",
    },
  },
  "barre": {
    name: "Barre",
    category: "class",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "Strength, alignment, rhythm, and mindful conditioning. Low-impact, ballet-inspired movements build deep core stability, endurance, and graceful posture.",
      de: "Kraft, Ausrichtung, Rhythmus und achtsames Training. Gelenkschonende, vom Ballett inspirierte Bewegungen stärken die Tiefenmuskulatur, Ausdauer und eine aufrechte Haltung.",
      hr: "Snaga, poravnanje, ritam i svjesno jačanje tijela. Nježni pokreti inspirirani baletom razvijaju stabilnost trupa, izdržljivost i pravilno držanje.",
    },
  },
  "meditation": {
    name: "Meditation",
    category: "class",
    inventory: 0, // Not currently on the schedule (but may be offered in the future)
    description: {
      en: "A quiet, guided space to settle, breathe, and reconnect. Explore simple breath awareness and stillness techniques to calm the mind and carry clarity into daily life.",
      de: "Ein ruhiger, geführter Raum zum Ankommen, Atmen und Entspannen. Einfache Atem- und Achtsamkeitsübungen helfen, den Geist zu beruhigen und Klarheit in den Alltag mitzunehmen.",
      hr: "Miran, vođeni prostor za smirenje, disanje i povezivanje sa sobom. Jednostavne tehnike svjesnog disanja i tišine umiruju um i donose jasnoću u svakodnevicu.",
    },
  },
};


// Pricing data for service offerings
// Note: These do NOT display on the website unless you choose to surface them.
export const pricing: {
  intro: {
    trialClass: number;
    trialWeek: number;
    trialTwoWeek: number;
  };
  membership: {
    unlimitedMonthly: ClassPrice;
    fiveClassMonthly: ClassPrice;
    tenClassMonthly: ClassPrice;
  };
  class: {
    single: ClassPrice;
    tenPack: ClassPrice;
    unlimitedMonth: ClassPrice;
  };
  private: ClassPrice[];
  duet: ClassPrice[];
  group: ClassPrice[];
  workshop: ClassPrice[];
  retreats: {
    retreats: ProductPrice[];
    discounts: DiscountInfo;
    upgrades: Record<ProductKey, ProductPrice>;
  }
} = {
  // Intro options (available for purchase once per person)
  intro: {
    trialClass: 10,
    trialWeek: 55,
    trialTwoWeek: 95,
  },

  // Recurring billing options
  membership: {
    unlimitedMonthly: {
      eur: 120,
    },
    // Mindbody-only memberships (not displayed on website)
    fiveClassMonthly: {
      eur: 75,
      minCommit: 3,
      rollover: false,
      unpublished: true,
    },
    tenClassMonthly: {
      eur: 95,
      minCommit: 3,
      rollover: false,
      unpublished: true,
    },
  },

  // One-time purchase options
  class: {
    single: {
      eur: 20,
      calculate: true,
    },
    tenPack: {
      eur: 180,
      calculate: true,
      validity: 18, // months
    },
    // Mindbody-only (not displayed on website)
    unlimitedMonth: {
      eur: 150,
      unpublished: true,
    },
  },

  // Private yoga classes (one-to-one, duet, and small-group)
  private: [
    { duration: 60, eur: 70, calculate: true },
    { duration: 75, eur: 85, calculate: true },
    { duration: 90, eur: 100, calculate: true },
    { duration: 120, eur: 130, calculate: true },
  ],
  duet: [
    { duration: 60, eur: 100, calculate: true },
    { duration: 75, eur: 120, calculate: true },
    { duration: 90, eur: 140, calculate: true },
    { duration: 120, eur: 180, calculate: true },
  ],
  group: [
    { duration: 60, eur: 140, calculate: true },
    { duration: 75, eur: 165, calculate: true },
    { duration: 90, eur: 190, calculate: true },
    { duration: 120, eur: 240, calculate: true },
  ],

  // Workshops
  workshop: [
    { duration: 2, eur: 55, calculate: true },
    { duration: 3, eur: 75, calculate: true },
    { duration: 4, eur: 95, calculate: true },
  ],

  // Retreats
  retreats: {
    retreats: [
      products.coreRetreat,
      {
        ...products.advancedImmersion,
        discountApply: 0,
      },
    ],
    discounts: {
      prepayment: 5,
      earlyBird: 5,
      journey: {
        [journeyLevel.JourneyMember]: 0,
        [journeyLevel.StayGuest]: 5,
        [journeyLevel.YogaMember]: 10,
        [journeyLevel.YogaAlumni]: 15,
        [journeyLevel.BlueHeronAlumni]: 20,
      },
    },
    upgrades: products,
  },
};
