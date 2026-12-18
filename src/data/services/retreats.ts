// src/data/services/retreats.ts
import type { ProductPrice } from "../types.ts";

type RawRetreat = Omit<ProductPrice, "id">;
/**
 * Product catalogue for Studio Sun & Sea. Excludes Studio Classes (see classes.ts) and Stays (see stays/rates.ts).
 */
const rawRetreats: Record<string, RawRetreat> = {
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

  // RETREAT add-ons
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
  "coreRetreat": {
    name: "7-Day Yoga Retreat",
    label: {
      en: "7-Day Yoga Retreat",
      hr: "Sedmodnevni Yoga Retreat (Brač)",
    },
    category: "retreat",
    tagline: {
      en: "A week of practice, reflection, community, and renewal on the Dalmatian island of Brač.",
      de: "Eine Woche Praxis, Reflexion, Gemeinschaft und Erneuerung auf der dalmatinischen Insel Brač.",
    },
    summary: {
      en: "The Studio Sun & Sea Yoga Retreat is designed to create space away from the pace and distractions of everyday life. Through daily yoga, guided practice, time for rest, community meals, and personal reflection, participants are invited to reconnect with themselves and deepen their relationship with practice.",
      de: "Der Yoga Retreat von Studio Sun & Sea ist darauf ausgelegt, Raum fernab des Alltags zu schaffen. Durch tägliche Yoga-Praxis, geführte Übungen, Zeit für Ruhe, gemeinschaftliche Mahlzeiten und persönliche Reflexion werden die Teilnehmer eingeladen, sich wieder mit sich selbst zu verbinden und ihre Beziehung zur Praxis zu vertiefen.",
    },
    description: {
      en: "The Studio Sun & Sea Yoga Retreat is designed to create space away from the pace and distractions of everyday life. Through daily yoga, guided practice, time for rest, community meals, and personal reflection, participants are invited to reconnect with themselves and deepen their relationship with practice.\n The retreat includes seven days of guided programming and an eight-night stay. Optional arrival begins on Saturday, allowing time for travel and a relaxed transition into the week. Formal retreat programming begins on Sunday and concludes the following Saturday. Departure is on Sunday.\n Shared stay and daily breakfast is included. Optional upgrades such as Wellness Suites and single-occupancy can be added based on availability.",
      de: "Das Studio Sun & Sea Yoga Retreat schafft Raum fernab vom Tempo und den Ablenkungen des Alltags. Durch tägliche Yogapraxis, angeleitete Einheiten, Zeit für Erholung, gemeinsame Mahlzeiten und persönliche Reflexion werden die Teilnehmenden eingeladen, wieder bei sich selbst anzukommen und ihre Beziehung zur eigenen Praxis zu vertiefen.\n Das Retreat umfasst sieben Tage Programm sowie einen achttägigen Aufenthalt. Die Anreise ist bereits am Samstag möglich und ermöglicht eine entspannte Ankunft auf der Insel. Das offizielle Retreat startet am Sonntag und endet am darauffolgenden Samstag. Die Abreise erfolgt am Sonntag.\n Ein gemeinsamer Aufenthalt sowie tägliches Frühstück sind inbegriffen. Wellness-Suiten und Einzelbelegung können je nach Verfügbarkeit hinzugebucht werden.",
    },
    detail: {
      text: "",
      listType: "br",
      children: [{
        en: "Programming: 7 Full Days",
        de: "Programm: 7 volle Tage",
      }, {
        en: "Stay: 8 Nights Included (double occupancy w/ breakfast)",
        de: "Aufenthalt: 8 Übernachtungen inklusive (Doppelzimmer mit Frühstück)",
      }, {
        en: "Schedule: Saturday Arrival · Sunday Opening · Saturday Closing · Sunday Departure",
        de: "Ablauf: Anreise Samstag · Eröffnung Sonntag · Abschluss Samstag · Abreise Sonntag",
      }, {
        en: "Group Size: 12–16 Participants",
        de: "Gruppengröße: 12–16 Teilnehmende",
      }, {
        en: "Experience Level: Open to All Levels",
        de: "Erfahrung: Für alle Levels geeignet",
      },],
    },
    image: {
      src: "/images/classes/yoga-virabhadrasana-II-400.webp",
      alt: "Vīrabhadrāsana II (Warrior II)",
      thumbnail: "lg",
      class: "thumbnail-right",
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
  "advancedImmersion": {
    name: "Advanced Immersion",
    label: {
      en: "Advanced Immersion",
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
      en: "Advanced Immersion focuses on sustained practice, individual attention, thoughtful discussion, and integration. Group size is intentionally limited (six to eight participants) to preserve an intimate learning environment.\n Including a six-night stay with arrival on Saturday, Advanced Immersion creates space for deeper exploration and reflection through five days of guided programming beginning on Sunday.\n Participation requires an application and may not be appropriate for every student or stage of practice.\n Advanced Immersion may be attended as a standalone offering or, when available, as a continuation of the Studio Sun & Sea 7-Day Yoga Retreat. Retreat participants receive priority consideration and are eligible for continuation pricing when extending directly into the Advanced Immersion.",
      de: "Die Advanced Immersion konzentriert sich auf nachhaltige Praxis, individuelle Begleitung, vertiefende Gespräche und Integration. Die Gruppengröße ist bewusst auf sechs bis acht Teilnehmende begrenzt, um einen persönlichen und konzentrierten Rahmen zu ermöglichen.\n Mit sechs Übernachtungen und Anreise am Samstag schafft die Advanced Immersion Raum für Vertiefung und Reflexion durch fünf Tage intensiver Begleitung, beginnend am Sonntag.\n Die Teilnahme erfolgt auf Bewerbung und ist nicht für jede Person oder jede Phase der Praxis geeignet.\n Die Advanced Immersion kann als eigenständiges Angebot besucht werden oder, sofern verfügbar, direkt an das Studio Sun & Sea 7-Day Yoga Retreat anschließen. Teilnehmende des Retreats werden bei der Platzvergabe bevorzugt und können bei direktem Übergang den Fortsetzungspreis in Anspruch nehmen.",
    },
    detail: {
      text: "",
      listType: "br",
      children: [{
        en: "Programming: 5 Full Days",
        de: "Programm: 5 volle Tage",
      }, {
        en: "Stay: 6 Nights Included (double occupancy w/ breakfast)",
        de: "Aufenthalt: 6 Übernachtungen inklusive (Doppelzimmer mit Frühstück)",
      }, {
        en: "Schedule: Saturday Arrival · Sunday Opening · Thursday Closing · Friday Departure",
        de: "Ablauf: Anreise Samstag · Eröffnung Sonntag · Abschluss Donnerstag · Abreise Freitag",
      }, {
        en: "Group Size: 6–8 Participants",
        de: "Gruppengröße: 6–8 Teilnehmende",
      }, {
        en: "Experience Level: Application Required",
        de: "Erfahrung: Bewerbung erforderlich",
      },],
    },
    image: {
      src: "/images/classes/yoga-janu-sirsasana-400.webp",
      alt: "Janu Śirsāsana",
      thumbnail: "lg",
      class: "thumbnail-right",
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

  // RESOURCE products
  "bicycle": {
    name: "Bicycle Reservation",
    category: "resource",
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
    category: "resource",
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
    category: "resource",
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
export const retreats: Record<string, ProductPrice> = Object.fromEntries(
  Object.entries(rawRetreats).map(([id, product]) => [
    id,
    { ...product, id },
  ])
);
export type RetreatKey = keyof typeof retreats;

export default retreats;
