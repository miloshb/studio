// src/data/products.ts
import { journeyLevel } from "./types.ts"
import { products } from "./products.ts";
import type { DiscountInfo, ProductPrice, ClassPrice } from "./types.ts";
import type { ProductKey } from "./products.ts";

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
