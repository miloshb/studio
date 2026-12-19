// src/data/routes.ts
/**
 * Multilingual site routing definitions.
 */
import { getSiteConfig, logInfo, logDebug } from "./config.ts";
import { DEFAULT_LANG, LANGS, toLocaleString } from "./i18n.ts";
import type { LangString, Language, PublicLanguage, SupportedLocale } from "./i18n.ts";

const site = getSiteConfig();
logInfo("site.mode =", site.mode);
logDebug("Site Config =", site);

export function getLocalizedPageInfo(
    key: RouteKey,
    locale: PublicLanguage | SupportedLocale = DEFAULT_LANG,
  ): PageInfo {
    const page = ROUTES[key];
    const localized = Object.fromEntries(
      (Object.keys(page) as RouteField[]).map((f) => [
        f,
        toLocaleString(page[f], locale),
      ]),
    ) as Record<RouteField, string>;

    return {
      ...localized,
      id: key,
    };
};

// NAV GROUPS (keys only)
// All routes on the site
export const ALL_ROUTE_KEYS = [
  "index",
  "classes",
  "schedule",
  "private",
  "privateBooking",
  "workshops",
  "workshopBooking",
  "workshopMindfulness",
  "retreats",
  "teach",
  "teachers",
  "account",
  "about",
  "thankYou",
  "register",
  "checkout",
  "scheduleOverview",
  "pricing",
  "payment",
  "journey",
  "kunga",
  "stays",
  "imprint",
  "privacy",
  "terms",
  "waiver",
  "contact",
] as const;
export type RouteKey = typeof ALL_ROUTE_KEYS[number];

// Header Navigation
export const HEADER_ROUTE_KEYS: { primary: RouteKey[]; secondary: RouteKey[] } = {
  brand: {
    primary: ["classes", "schedule", "private", "workshops", "retreats"] as RouteKey[], // always in header navigation
    secondary: ["teach", "about"] as RouteKey[], // 2nd set drops to footer navigation on mobile
  },
  corp: {
    primary: ["about", "teach", "contact"] as RouteKey[], // always in header navigation
    secondary: [] as RouteKey[], // 2nd set drops to footer navigation on mobile
  },
}[site.mode];
// Footer Navigation
export const FOOTER_ROUTE_KEYS: RouteKey[] = {
  brand: [
    "scheduleOverview",
    "pricing",
    "payment",
    "journey",
    "kunga",
    "imprint",
    "privacy",
    "terms",
    "waiver",
    "contact",
  ] as RouteKey[],
  corp: [
    "payment",
    "imprint",
    "privacy",
    "terms",
  ] as RouteKey[],
}[site.mode];
// Next Steps Navigation (used at bottom of select pages - see BaseLayout.astro)
export const NEXT_STEPS_ROUTE_KEYS: RouteKey[] = {
  brand: [
    "classes", "retreats", "private", "workshops", "scheduleOverview", "teach", "contact",
  ] as RouteKey[],
  corp: [
    "teach", "contact",
  ] as RouteKey[],
}[site.mode];


/**
 * Route information for each site page, with Language variants.
 * @href URL path
 * @nav Navigation text (header/footer)
 * @label Page label (short title)
 * @desc Page description (long title)
 * @see ROUTES
 * @see LangString
 */
export interface RouteInfo {
  href: LangString,
  nav: LangString,
  label: LangString,
  desc: LangString,
};
export type RouteField = keyof RouteInfo;
/**
 * Localized (string) information for a web page (route destination).
 * @id RouteKey for this page
 * @href URL path
 * @nav Navigation text (header/footer)
 * @label Page label (short title)
 * @desc Page description (long title)
 * @see RouteInfo
 * @see RouteKey
 */
export type PageInfo = Record<RouteField, string> & {
  id: RouteKey;
};
// Mapping EN ↔ DE ↔ HR equivalents
export const ROUTES: Record<RouteKey, RouteInfo> = {
  //////////////////////
  // HEADER NAV PAGES //
  //////////////////////
  index: {
    href: { en: "/en/", de: "/de/", hr: "/hr/" },
    nav: { en: "Home", de: "Start", hr: "Početna" },
    label: { en: "Home", de: "Startseite", hr: "Početna" },
    desc: {
      en: "Welcome to Studio Sun & Sea",
      de: "Willkommen bei Studio Sun & Sea",
      hr: "Dobrodošli u Studio Sun & Sea",
    }
  },
  classes: {
    href: { en: "/en/classes", de: "/de/classes" },
    nav: { en: "Classes", de: "Kurse" },
    label: { en: "Classes", de: "Kurse" },
    desc: {
      en: "Explore our drop-in group classes",
      de: "Entdecke unsere Gruppenstunden",
    }
  },
  schedule: {
    href: { en: "/en/schedule", de: "/de/schedule" },
    nav: { en: "Schedule", de: "Stundenplan" },
    label: { en: "Schedule", de: "Stundenplan" },
    desc: {
      en: "Weekly class schedule",
      de: "Wöchentlicher Stundenplan",
    }
  },
  private: {
    href: { en: "/en/private", de: "/de/private" },
    nav: { en: "Private", de: "Privat" },
    label: { en: "Private Yoga Sessions", de: "Privat Yogapraxis" },
    desc: {
      en: "One-to-one and small-group private sessions",
      de: "Einzelunterricht und Kleingruppen-Sessions",
    }
  },
  privateBooking: {
    href: { en: "/en/private-booking", de: "/de/private-booking" },
    nav: { en: "Book Private", de: "Privat Buchung" },
    label: {
      en: "Book a Private Yoga Session",
      de: "Private Yoga Buchung",
    },
    desc: {
      en: "Schedule a private yoga appointment through Mindbody",
      de: "Buche eine private Yoga-Session über Mindbody",
    }
  },
  workshops: {
    href: { en: "/en/workshops", de: "/de/workshops" },
    nav: { en: "Workshops", de: "Workshops" },
    label: { en: "Yoga Workshops", de: "Yoga Workshops" },
    desc: {
      en: "Deepening Your Practice",
      de: "Vertiefung deiner Praxis",
    }
  },
  workshopBooking: {
    href: { en: "/en/workshops/booking", de: "/de/workshops/booking" },
    nav: { en: "Book a Workshop", de: "Workshop Buchung" },
    label: {
      en: "Book a Yoga Workshop",
      de: "Yoga Workshop buchen",
    },
    desc: {
      en: "Book a yoga workshop through Mindbody",
      de: "Buche eine Yoga-Workshop über Mindbody",
    }
  },
  workshopMindfulness: {
    href: { en: "/en/workshops/mindfulness", de: "/de/workshops/mindfulness" },
    nav: { en: "Mindfulness Workshop", de: "Mindfulness Workshop" },
    label: { en: "Mindfulness Workshop", de: "Mindfulness Workshop" },
    desc: {
      en: "Mindfulness Through Breath, Movement, and Stillness",
      de: "Achtsamkeit durch Atmung, Bewegung und Stille",
    }
  },
  retreats: {
    href: { en: "/en/retreats", de: "/de/retreats" },
    nav: { en: "Retreats", de: "Retreats" },
    label: { en: "Yoga Retreats", de: "Yoga Retreats" },
    desc: {
      en: "Deepen your practice with our yoga retreats",
      de: "Vertiefen Sie Ihre Praxis mit unseren Yoga Retreats",
    }
  },
  teach: {
    href: { en: "/en/teach", de: "/de/teach" },
    nav: { en: "Teach", de: "Unterrichten" },
    label: { en: "Teach With Us", de: "Mit uns unterrichten" },
    desc: {
      en: "Opportunities to teach at Studio Sun & Sea",
      de: "Möglichkeiten, bei Studio Sun & Sea zu unterrichten",
    }
  },
  about: {
    href: { en: "/en/about", de: "/de/about" },
    nav: { en: "About", de: "Über uns" },
    label: { en: "About Us", de: "Über uns" },
    desc: {
      en: "Learn more about Studio Sun & Sea",
      de: "Erfahren Sie mehr über Studio Sun & Sea",
    }
  },
  teachers: {
    href: { en: "/en/teachers", de: "/de/teachers" },
    nav: { en: "Teachers", de: "Lehrer:innen" },
    label: { en: "About the Teachers", de: "Über den Lehrer:innen" },
    desc: {
      en: "Learn about our teachers",
      de: "Lernen Sie unsere Lehrer:innen kennen",
    }
  },
  account: {
    href: { en: "/en/account", de: "/de/account" },
    nav: { en: "Account", de: "Konto" },
    label: { en: "My Account", de: "Mein Konto" },
    desc: {
      en: "Manage your account",
      de: "Verwalten Sie Ihr Konto",
    }
  },

  //////////////////////
  // SYSTEM PAGES     //
  //////////////////////
  thankYou: {
    href: { en: "/en/thankyou", de: "/de/danke" },
    nav: { en: "Thank You", de: "Danke" },
    label: { en: "Thank You", de: "Danke" },
    desc: {
      en: "Confirmation page for bookings, messages, and submissions",
      de: "Bestätigungsseite für Buchungen, Nachrichten und Anfragen",
    }
  },
  register: {
    href: { en: "/en/register", de: "/de/registrieren" },
    nav: { en: "Register", de: "Registrieren" },
    label: { en: "Register", de: "Registrieren" },
    desc: {
      en: "Create your account",
      de: "Erstellen Sie Ihr Konto",
    }
  },
  checkout: {
    href: { en: "/en/checkout", de: "/de/kasse" },
    nav: { en: "Checkout", de: "Kasse" },
    label: { en: "Checkout", de: "Kasse" },
    desc: {
      en: "Complete your purchase",
      de: "Schließen Sie Ihren Kauf ab",
    }
  },

  //////////////////////
  // FOOTER PAGES     //
  //////////////////////
  scheduleOverview: {
    href: { en: "/en/schedule-overview", de: "/de/schedule-overview" },
    nav: { en: "Weekly Rhythm", de: "Wochenrhythmus" },
    label: { en: "Weekly Rhythm", de: "Wochenrhythmus" },
    desc: {
      en: "Overview of the weekly practice rhythm",
      de: "Überblick über den Wochenrhythmus",
    }
  },
  pricing: {
    href: { en: "/en/pricing", de: "/de/preise" },
    nav: { en: "Pricing", de: "Preise" },
    label: { en: "Pricing", de: "Preise" },
    desc: {
      en: "Class and session pricing",
      de: "Preise für Kurse und Sessions",
    }
  },
  payment: {
    href: { en: "/en/payment", de: "/de/zahlung" },
    nav: { en: "Payment", de: "Zahlung" },
    label: { en: "Payment Options", de: "Zahlungsoptionen" },
    desc: {
      en: "How to pay for classes and sessions",
      de: "Zahlungsmöglichkeiten für Kurse und Sessions",
    }
  },
  journey: {
    href: { en: "/en/journey", de: "/de/journey" },
    nav: { en: "Journey", de: "Journey" },
    label: { en: "Sun & Sea Journey", de: "Sun & Sea Journey" },
    desc: {
      en: "Learn about the Sun & Sea Journey",
      de: "Erfahre mehr über die Sun & Sea Journey",
    }
  },
  kunga: {
    href: { en: "/en/kunga", de: "/de/kunga" },
    nav: { en: "Kunga Yoga", de: "Kunga Yoga" },
    label: { en: "Kunga Yoga – Service & Community", de: "Kunga Yoga – Dienst & Gemeinschaft" },
    desc: {
      en: "Learn about the service-based Kunga Yoga tradition and our support for charitable initiatives",
      de: "Erfahre mehr über die dienstorientierte Kunga-Yoga-Tradition und wie wir gemeinnützige Projekte unterstützen",
    }
  },
  stays: {
    href: { en: "/en/stays", de: "/de/stays" },
    nav: { en: "Stays", de: "Stays" },
    label: { en: "Stays", de: "Stays" },
    desc: {
      en: "Discover our selection of overnight experiences",
      de: "Entdecke unsere Auswahl an Übernachtungserlebnissen",
    }
  },
  imprint: {
    href: { en: "/en/imprint", de: "/de/impressum" },
    nav: { en: "Imprint", de: "Impressum" },
    label: { en: "Imprint", de: "Impressum" },
    desc: {
      en: "Legal information",
      de: "Gesetzliche Informationen",
    }
  },
  privacy: {
    href: { en: "/en/privacy", de: "/de/datenschutz" },
    nav: { en: "Privacy", de: "Datenschutz" },
    label: { en: "Privacy Policy", de: "Datenschutz" },
    desc: {
      en: "How we handle your data",
      de: "Wie wir Ihre Daten verarbeiten",
    }
  },
  terms: {
    href: { en: "/en/terms", de: "/de/agb" },
    nav: { en: "Terms", de: "AGB" },
    label: { en: "Terms of Service", de: "AGB" },
    desc: {
      en: "Terms and conditions",
      de: "Allgemeine Geschäftsbedingungen",
    }
  },
  waiver: {
    href: { en: "/en/waiver", de: "/de/haftungsausschluss" },
    nav: { en: "Waiver", de: "Haftungsausschluss" },
    label: { en: "Waiver", de: "Haftungsausschluss" },
    desc: {
      en: "Liability waiver",
      de: "Haftungsausschluss",
    }
  },
  contact: {
    href: { en: "/en/contact", de: "/de/kontakt" },
    nav: { en: "Contact", de: "Kontakt" },
    label: { en: "Contact", de: "Kontakt" },
    desc: {
      en: "Get in touch with us",
      de: "Kontaktieren Sie uns",
    }
  }
} as const;

// HREFLANG MAP
export const HREFLANG = Object.fromEntries(
  Object.entries(ROUTES).map(([key, value]) => [
    key,
    Object.fromEntries(
      LANGS.map(lang => [lang, value.href[lang] || `/${lang}/`])
    )
  ])
);

export function getLangRoot(lang: Language): string {
  const safeLang = (LANGS as readonly Language[]).includes(lang) ? lang : DEFAULT_LANG;
  return `/${safeLang}/`;
};

// Language switcher URL helper
export function getLangUrl(pageKey: RouteKey, targetLang: Language): string {
  const route = ROUTES[pageKey];

  // If the page doesn't exist in ROUTES, fall back to language root
  if (!route) return `/${targetLang}/`;

  // If the target language doesn't exist for this page, fall back to root
  if (!route.href[targetLang]) return `/${targetLang}/`;

  return route.href[targetLang];
};
