// src/data/types.ts
/**
 * Common data type definitions: Products, Journey Program, Discounts, etc.
 */
import type { PriceData } from "./currency.ts";
import type { LocalizedString, LocalizedList } from "./i18n.ts";

/**
 * Product categories.
 *
 * | Category | Offering | Scheduling |
 * | --- | --- | --- |
 * | class | Regular yoga, barre, meditation, etc. | Published schedule |
 * | private | Individual or group instruction | On demand |
 * | workshop | Focused, extended learning experience | Scheduled or on demand |
 * | retreat | Multiday immersive experience | Planned in advance |
 * | stay | Accommodation | Availability based |
 * | resource | Something with limited availability (e.g. bicycle, parking, room, etc.) | Allocable for a defined period |
 */
export type Category =
  | "class"
  | "private"
  | "workshop"
  | "retreat"
  | "stay"
  | "resource";

  /**
 * Product interface defines the structure of the products offered (studio classes, workshops, memberships, yoga retreats, retreat upgrade options, etc.).
 *
 * A Product is fully rendered as:
 * 0. image
 * 1. tagline
 * 2. summary
 * 3. description
 * 4. detail
 *
 * Upgrades can be used to offer additional nights or special packages for guests who want to continue or enhance their experience.
 */
export interface Product {
  id: string; // Unique identifier for the product
  name?: string; // Product Name (always English: "Single Class", "Unlimited Month", "Yoga Retreat", "Integration Stay", etc.)
  label?: LocalizedString; // Product Label or Marketing title for listing pages
  category?: Category; // Product Category
  tagline?: LocalizedString; // Product Tagline
  summary?: LocalizedString; // Product Summary for listing pages (optional, default: none)
  description?: LocalizedString; // Product Description
  detail?: LocalizedList; // Product Detail Information
  note?: string; // Product Note - internal use (e.g. availability, restrictions, clarifications)
  inventory?: number; // Optional Inventory count (actual number of units available for sale)
  capacity?: number; // Target capacity (people) for this class option (+2 for hard limit) (optional, default: unlimited)
  unpublished?: boolean; // Whether this product is unpublished (not displayed on website) (optional, default: false)
  image?: StudioImage; // Product Image (optional, default: none)
};

/**
 * Inherits from currency/PriceData:
 *   billingUnit: "per person" | "per unit" | "per booking" | "per day" Billing unit for the product (optional, default: none)
 */
export interface ProductPrice extends Product, PriceData {
  standalone?: boolean; // Whether this product can be purchased as a standalone product (optional, default: false)
  upgrade?: boolean; // Whether this product is an upgrade option for a retreat (optional, default: false)
};

/**
 * Combines Product metadata with pricing and purchase-mode flags.
 */
export interface ClassPrice extends Product, PriceData {
  category?: "class";
  validity?: number; // Validity in months (optional, default: 18)
  minCommit?: number; // Minimum commitment in months (optional, default: 1)
  rollover?: boolean; // Whether unused classes roll over to the next month (optional, default: false)
  recurring?: boolean; // Whether this class option is recurring (optional, default: false)
};

// Types of private services offered (1-on-1, pair, small group)
export const SessionKeys = ["single", "duet", "group", "private_workshop"] as const;
export type SessionKey = typeof SessionKeys[number];

/**
 * Private sessions and workshops. For discounting and scheduling, workshops and private sessions are treated as 'mini-retreats'.
 */
export interface SessionPrice extends Product {
  category: "private" | "workshop";
  prices: PriceData[];
  billingUnit: LocalizedString; // Billing unit for prices
  private: boolean; // Whether this session is private or open
};


/**
 * Discounting rules structure for Studio Sun & Sea.
 */
interface DiscountTypes {
  prepayment: number; // Prepayment discount percentage (5%)
  earlyBird: number; // Early bird discount percentage (5% - 6 months in advance)
  journey?: JourneyDiscounts; // Sun & Sea Journey member discounts
  retreat?: number; // Package discount for booking with Retreat (default: none; implemented using discountApply in PriceData)
};
export type DiscountKey = keyof DiscountTypes;
export interface DiscountInfo extends DiscountTypes {
  maxDiscount?: number; // Maximum stacked discount percentage
  weekly?: number; // Weekly discount percentage (0%)
  monthly?: number; // Monthly discount percentage (stays limited to 21 nights - therefore no discount)
  nonstackable?: boolean; // Whether discounts can be stacked (default: false == can be stacked)
};


/**
 * This interface defines the structure of the Journey member information for guests who are part of the Sun & Sea Journey program.
 * It includes the date when the guest became a Journey member, the total number of bookings and retreats attended, and the Journey level of the guest.
 * The Journey level can be one of the following:
 * "Journey Member" = Known Potential Customer
 * "Stay Member" = Stay Member (Guest who has booked a stay or regular yoga class)
 * "Yoga Member" = Active Yoga Studio Recurring Membership
 * "Yoga Alumni" = Yoga Retreat or Advanced Immersion Alumni
 * "Blue Heron Alumni" = Blue Heron Retreat Alumni
 */
export interface JourneyInfo {
  memberId: number; // Unique identifier for the Journey member
  memberSince: Date; // Date when the guest became a Journey member
  totalBookings: number; // Total number of bookings made by the Journey member
  totalRetreats: number; // Total number of retreats attended by the Journey member
  journeyLevel: JourneyLevel; // Journey level of the guest
};

export const journeyLevel = {
  JourneyMember: "Journey Member",
  StayMember: "Stay Member",
  YogaMember: "Yoga Member",
  YogaAlumni: "Yoga Alumni",
  BlueHeronAlumni: "Blue Heron Alumni",
} as const;

export type JourneyLevel = typeof journeyLevel[keyof typeof journeyLevel];

export type JourneyDiscounts = Record<JourneyLevel, number>;

const staysLoyaltyDiscounts: JourneyDiscounts = {
  [journeyLevel.JourneyMember]: 5,
  [journeyLevel.StayMember]: 10,
  [journeyLevel.YogaMember]: 15,
  [journeyLevel.YogaAlumni]: 20,
  [journeyLevel.BlueHeronAlumni]: 25,
} as const;

const yogaLoyaltyDiscounts: JourneyDiscounts = {
  [journeyLevel.JourneyMember]: 0,
  [journeyLevel.StayMember]: 5,
  [journeyLevel.YogaMember]: 10,
  [journeyLevel.YogaAlumni]: 15,
  [journeyLevel.BlueHeronAlumni]: 20,
} as const;

/**
 * Applicable discounts by product category.
 */
export const categoryDiscount: Record<Category, DiscountInfo> = {
  // Discounted (monthly/weekly/intro) class options are separate products.
  // Studio and Private classes are not eligible for prepayment or early bird discounts.
  class: {
    prepayment: 0,
    earlyBird: 0,
    journey: yogaLoyaltyDiscounts,
  },
  // Private
  private: {
    prepayment: 0,
    earlyBird: 0,
    journey: yogaLoyaltyDiscounts,
  },
  // Workshops
  workshop: {
    prepayment: 5,
    earlyBird: 5,
    journey: yogaLoyaltyDiscounts,
  },
  // Retreats
  retreat: {
    prepayment: 5,
    earlyBird: 5,
    journey: yogaLoyaltyDiscounts,
  },
  // Accommodations and upgrades
  stay: {
    prepayment: 5,
    earlyBird: 5,
    journey: staysLoyaltyDiscounts,
  },
  // Resources (reservation products) are not eligible for discounts.
  resource: {
    prepayment: 0,
    earlyBird: 0,
  },
} as const;

export type SizeKey = "sm" | "md" | "lg" | "xl";

export interface StudioImage {
  src: string; // Image source URL or path
  alt: string; // Alternative text for the image
  thumbnail?: SizeKey; // Optional thumbnail size
  class?: string; // Optional CSS class for the image
  caption?: LocalizedString; // Optional localized caption for the image
  credit?: LocalizedString; // Optional localized credit for the image
};
