// src/data/services/pricing.ts
import { journeyLevel } from "../types.ts"
import { retreats } from "./retreats.ts";
import type { DiscountInfo, ProductPrice, ClassPrice, SessionPrice, SessionKey } from "../types.ts";
import type { RetreatKey } from "./retreats.ts";

// Pricing data for service offerings
// Note: These do NOT display on the website unless you choose to surface them.
export const pricing: {
  intro: {
    trialClass: ClassPrice;
    trialWeek: ClassPrice;
    trialTwoWeek: ClassPrice;
  };
  membership: {
    monthlyUnlimited: ClassPrice;
    unlimited: ClassPrice;
    monthlyFive: ClassPrice;
    monthlyTen: ClassPrice;
  };
  class: {
    single: ClassPrice;
    tenPack: ClassPrice;
    unlimitedMonth: ClassPrice;
  };
  sessions: Record<SessionKey, SessionPrice>;
  retreats: {
    retreats: ProductPrice[];
    discounts: DiscountInfo;
    upgrades: Record<RetreatKey, ProductPrice>;
  }
} = {
  // Intro options (available for purchase once per person)
  intro: {
    trialClass: {
      id: "trialClass",
      name: "Trial Class",
      label: {
        en: "Trial Class",
        de: "Schnupperstunde",
        hr: "Probni sat",
      },
      billingUnit: {
        en: "one-time",
        de: "einmalig",
        hr: "jednokratno",
      },
      eur: 10,
    },
    trialWeek: {
      id: "trialWeek",
      name: "Trial Week",
      label: {
        en: "Unlimited Week",
        de: "Schnupperwoche – Unbegrenzte Woche",
        hr: "Probni tjedan",
      },
      billingUnit: {
        en: "one-time",
        de: "einmalig",
        hr: "jednokratno",
      },
      eur: 55,
    },
    trialTwoWeek: {
      id: "trialTwoWeek",
      name: "2-Week Trial",
      label: {
        en: "Unlimited 2-Week Pass",
        de: "2-Wochen-Pass – Unbegrenzt",
        hr: "Dvotjedni probni paket",
      },
      billingUnit: {
        en: "one-time",
        de: "einmalig",
        hr: "jednokratno",
      },
      eur: 95,
    },
  },

  // Recurring billing options
  membership: {
    monthlyUnlimited: {
      id: "monthlyUnlimited",
      name: "Unlimited Monthly",
      label: {
        en: "Unlimited Monthly Subscription",
        de: "Unbegrenzter Monatsabo",
        hr: "Mjesečna članarina - Neograničeno",
      },
      billingUnit: {
        en: "recurring",
        de: "Monatsabo",
      },
      eur: 120,
      minCommit: 3,
    },
    unlimited: {
      id: "unlimited",
      name: "One Year Unlimited",
      label: {
        en: "One Year Unlimited",
        de: "Unbegrenzter Jahr",
        hr: "Godišnja članarina - Neograničeno",
      },
      eur: 1200,
      unpublished: true,
    },
    // Mindbody-only memberships (not displayed on website)
    monthlyFive: {
      id: "monthlyFive",
      eur: 75,
      minCommit: 3,
      rollover: false,
      unpublished: true,
    },
    monthlyTen: {
      id: "monthlyTen",
      eur: 95,
      minCommit: 3,
      rollover: false,
      unpublished: true,
    },
  },

  // One-time purchase options
  class: {
    single: {
      id: "single",
      label: {
        en: "Single Class",
        de: "Einzelstunde",
        hr: "Jednokratni sat joge",
      },
      billingUnit: {
        en: "60-90 minutes",
        de: "60-90 Minuten",
        hr: "60-90 minuta",
      },
      duration: 60,
      eur: 20,
      calculate: true,
    },
    tenPack: {
      id: "tenPack",
      label: {
        en: "10-Class Pack",
        de: "10er-Karte",
        hr: "Paket 10 satova joge",
      },
      eur: 180,
      calculate: true,
      validity: 18, // months
    },
    // Mindbody-only (not displayed on website)
    unlimitedMonth: {
      id: "unlimitedMonth",
      label: {
        en: "Single-Month Unlimited Pass",
        de: "Einmonatiger Unbegrenzter Pass",
        hr: "Neograničeni mjesec",
      },
      eur: 150,
      unpublished: true,
    },
  },

  // Private yoga sessions (one-to-one, pair, and small-group)
  sessions: {
    private: {
      id: "private",
      category: "class",
      private: true,
      label: {
        en: "Personalized Yoga — One-to-One Practice",
        de: "Personalisierte Yogapraxis — Einzelunterricht",
        hr: "Privatni sat joge — Individualna praksa",
      },
      billingUnit: {
        en: "one student",
        de: "ein Teilnehmer",
        hr: "jedan sudionik",
      },
      prices: [
        { duration: 60, eur: 70, calculate: true },
        { duration: 75, eur: 85, calculate: true },
        { duration: 90, eur: 100, calculate: true },
        { duration: 120, eur: 130, calculate: true },
      ],
    },
    duet: {
      id: "duet",
      category: "class",
      private: true,
      name: "Duet Yoga",
      label: {
        en: "Duet Yoga — Paired Practice",
        de: "Duet Yoga — Partnerpraxis",
        hr: "Duet Yoga — Praksa u paru",
      },
      billingUnit: {
        en: "for 2 students",
        de: "für 2 Teilnehmer",
        hr: "za dva sudionika",
      },
      prices: [
        { duration: 60, eur: 100, calculate: true },
        { duration: 75, eur: 120, calculate: true },
        { duration: 90, eur: 140, calculate: true },
        { duration: 120, eur: 180, calculate: true },
      ],
    },
    group: {
      id: "group",
      category: "class",
      private: true,
      label: {
        en: "Small-Group Yoga — Up to 4 Students",
        de: "Kleingruppen-Yoga — Bis zu 4 Teilnehmer",
        hr: "Mala grupa joge — do 4 sudionika",
      },
      billingUnit: {
        en: "up to 4 students",
        de: "bis zu 4 Teilnehmer",
        hr: "do 4 sudionika",
      },
      prices: [
        { duration: 60, eur: 140, calculate: true },
        { duration: 75, eur: 165, calculate: true },
        { duration: 90, eur: 190, calculate: true },
        { duration: 120, eur: 240, calculate: true },
        { duration: 200, eur: 350, calculate: true },
      ],
    },

    // Workshops (treated similar to retreats for scheduling/booking)
    private_workshop: {
      id: "private_workshop",
      category: "retreat",
      private: true,
      label: {
        en: "Private Workshop",
        de: "Privat Workshop",
        hr: "Privatna Radionica (Workshop)",
      },
      billingUnit: {
        en: "per booking",
        de: "pro Buchung",
        hr: "po rezervaciji",
      },
      prices: [
        { duration: 3.5, eur: 400, calculate: true },
      ],
    },
    workshop: {
      id: "workshop",
      category: "retreat",
      private: false,
      label: {
        en: "Workshop",
        de: "Workshop",
        hr: "Radionica (Workshop)",
      },
      billingUnit: {
        en: "per student",
        de: "pro Teilnehmer",
        hr: "po sudioniku",
      },
      prices: [
        { duration: 2, eur: 55, calculate: true },
        { duration: 3, eur: 75, calculate: true },
        { duration: 4, eur: 95, calculate: true },
      ],
    },
  },

  // Retreats
  retreats: {
    retreats: [
      retreats.coreRetreat,
      {
        ...retreats.advancedImmersion,
        discountApply: 0,
      },
    ],
    discounts: {
      prepayment: 5,
      earlyBird: 5,
      journey: {
        [journeyLevel.JourneyMember]: 0,
        [journeyLevel.StayMember]: 5,
        [journeyLevel.YogaMember]: 10,
        [journeyLevel.YogaAlumni]: 15,
        [journeyLevel.BlueHeronAlumni]: 20,
      },
    },
    upgrades: retreats,
  },
};
