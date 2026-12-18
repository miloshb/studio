// src/pages/pricing.csv.ts
import type { APIRoute } from "astro";
import type { PriceData } from "../data/currency.ts";
import type { ClassPrice, DiscountKey, ProductPrice, SessionPrice } from "../data/types.ts";
import type { SupportedLocale } from "../data/i18n.ts";
import { DEFAULT_LANG, formatDuration, toLocaleString } from "../data/i18n.ts";
import { formatMultiCurrency, discountedPrice } from "../data/currency.ts";
import { company, logDebug } from "../data/config.ts";
import { pricing } from "../data/services/pricing.ts";

const locale: SupportedLocale = "hr-HR";
/**
 * Endpoint generating a machine-readable CSV price list compliant with
 * Croatian consumer price publication regulations (NN 101/2026 & NN 110/2026).
 *
 * Requirements:
 * - Semicolon (;) separated fields
 * - Format: naziv;maloprodajna_cijena_eur;posebni_oblik_prodaje;sidrena_cijena_eur
 * - European decimal formatting (e.g. 70,00): "hr-HR"
 * - UTF-8 encoding with BOM for MS Excel / Inspector compatibility
 */

// naziv;maloprodajna_cijena_eur;posebni_oblik_prodaje;sidrena_cijena_eur
// 7-Dnevni Yoga Retreat;2000,00;;
// 7-Dnevni Yoga Retreat (Rana prijava - 5%);1900,00;Rana prijava;2000,00
// 7-Dnevni Yoga Retreat (Plaćanje u cijelosti - 5%);1900,00;Popust na jednokratno plaćanje;2000,00
// 7-Dnevni Yoga Retreat (Članski popust - Stay Member 5%);1900,00;Članski popust;2000,00
// 7-Dnevni Yoga Retreat (Članski popust - Yoga Member 10%);1800,00;Članski popust;2000,00
// 7-Dnevni Yoga Retreat (Članski popust - Yoga Alumni 15%);1700,00;Članski popust;2000,00
// 7-Dnevni Yoga Retreat (Članski popust - Blue Heron Alumni 20%);1600,00;Članski popust;2000,00
// Intensiv-Immersion (Samostalno);2000,00;;
// Intensiv-Immersion (Uz 7-Dnevni Retreat);1500,00;Paket / Popust uz retreat;2000,00

const csvHeaders = [
  "naziv",
  "maloprodajna_cijena_eur",
  "posebni_oblik_prodaje",
  "sidrena_cijena_eur",
] as const;
type CsvRow = {
  [K in (typeof csvHeaders)[number]]: string;
};

// LABELS
const validityUnit = "mjeseci"; // Croatian for "months"
type DiscountLabel = {
  prefix: string;
  discount: string;
  posebni_oblik_prodaje: string;
};
const label: Record<DiscountKey, DiscountLabel> = {
  retreat: {
    prefix: "Retreat dodatak: ",
    discount: "Paket popust",
    posebni_oblik_prodaje: "Paket / Popust uz Retreat",
  },
  prepayment: {
    prefix: "",
    discount: "Plaćanje u cijelosti",
    posebni_oblik_prodaje: "Popust na jednokratno plaćanje",
  },
  earlyBird: {
    prefix: "",
    discount: "Rana prijava",
    posebni_oblik_prodaje: "Rana prijava",
  },
  journey: {
    prefix: "",
    discount: "Članski popust",
    posebni_oblik_prodaje: "Članski popust",
  },
};

function extractRows(): CsvRow[] {
  const rows: CsvRow[] = [];

  const addProduct = (
    title: string,
    eur: number,
    specialSale: string = "",
    anchorPriceEur?: number,
  ) => {
    logDebug("addProduct Title=", title);
    rows.push({
      naziv: title,
      maloprodajna_cijena_eur: formatMultiCurrency(eur, locale)[0],
      posebni_oblik_prodaje: specialSale,
      sidrena_cijena_eur: anchorPriceEur !== undefined ? formatMultiCurrency(anchorPriceEur, locale)[0] : "",
    });
  };

  const addPrice = (
    price: ClassPrice,
  ) => {
    const label = toLocaleString(price.label, locale);
    const sublabel = `${price.name || toLocaleString(price.label, DEFAULT_LANG)}`;
    const validityLabel = price.validity ? ` - ${price.validity} ${validityUnit}` : "";
    addProduct(
      `${label} (${sublabel}${validityLabel})`,
      price.eur);
  };

  const addSessionProduct = (
    session: SessionPrice,
  ) => {
    let label = toLocaleString(session.label, locale);
    session.category === "workshop" ? label += " — " + toLocaleString(session.billingUnit, locale) : null;
    session.prices.forEach((p: PriceData) => {
      addProduct(`${label}: ${formatDuration(p.duration, locale)}`, p.eur);
    });
  };


  // 1. Single & Pack Classes
  Object.values(pricing.class).filter((p) => p.unpublished !== true).forEach((p: ClassPrice) => {
    addPrice(p);
  });

  // 2. Memberships
  Object.values(pricing.membership).filter((p) => p.unpublished !== true).forEach((p: ClassPrice) => {
    addPrice(p);
  });

  // 3. Intro / Trial Passes
  Object.values(pricing.intro).filter((p) => p.unpublished !== true).forEach((p: ClassPrice) => {
    addPrice(p);
  });

  // 4-6. Sessions (Private, Duet, Group, etc.)
  Object.values(pricing.sessions).filter((p) => p.unpublished !== true).forEach((p: SessionPrice) => {
    addSessionProduct(p);
  });

  // 7. Workshops
  addSessionProduct(pricing.workshop);

  // 8. Retreats
  pricing.retreats.retreats.forEach((p: ProductPrice) => {
    addProduct(`${toLocaleString(p.label, locale)}: ${p.name}`, p.eur);
  });

  // 9. Retreat Add-ons
  const retreatUpgrades = pricing.retreats.upgrades;
  Object.values(retreatUpgrades).filter((product) => (product.upgrade)).forEach((p: ProductPrice) => {
    if (p.eur <= 0) return;
    const l = label.retreat;
    if(p.discountApply) {
      addProduct(`${l.prefix}${p.name} (${l.discount} - ${p.discountApply}%)`,
        discountedPrice(p).eur,
        l.posebni_oblik_prodaje,
        p.eur);
    } else {
      addProduct(`${l.prefix}${p.name} (${toLocaleString(p.billingUnit, locale)})`, p.eur);
    }
  });
  return rows;
};

export const GET: APIRoute = async () => {
  const rows = extractRows();

  const csvLines = [
    csvHeaders.join(";"),
    ...rows.map((r) =>
      [
        `"${r.naziv.replace(/"/g, '""')}"`,
        r.maloprodajna_cijena_eur,
        r.posebni_oblik_prodaje,
        r.sidrena_cijena_eur,
      ].join(";")
    ),
  ];

  // Include UTF-8 Byte Order Mark (\uFEFF) for seamless Croatian diacritics rendering in Excel
  const csvContent = "\uFEFF" + csvLines.join("\r\n");

  return new Response(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `inline; filename="cjenik-${company.kebabCase}.csv"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
};
