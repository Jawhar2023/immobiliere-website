/** Translate shop category labels FR/EN/AR from a slug or French label. */

export type CategoryLabelTriplet = {
  labelFr: string;
  labelEn: string;
  labelAr: string;
};

const KNOWN: Record<string, CategoryLabelTriplet> = {
  promo: { labelFr: "Promo", labelEn: "Sale", labelAr: "عروض" },
  promotion: { labelFr: "Promotion", labelEn: "Promotion", labelAr: "تخفيضات" },
  nouveautes: { labelFr: "Nouveautés", labelEn: "New arrivals", labelAr: "جديد" },
  "new-arrivals": { labelFr: "Nouveautés", labelEn: "New arrivals", labelAr: "جديد" },
  outdoor: { labelFr: "Extérieur", labelEn: "Outdoor", labelAr: "خارجي" },
  exterieur: { labelFr: "Extérieur", labelEn: "Outdoor", labelAr: "خارجي" },
  bureau: { labelFr: "Bureau", labelEn: "Office", labelAr: "مكتب" },
  office: { labelFr: "Bureau", labelEn: "Office", labelAr: "مكتب" },
  enfant: { labelFr: "Enfant", labelEn: "Kids", labelAr: "أطفال" },
  kids: { labelFr: "Enfant", labelEn: "Kids", labelAr: "أطفال" },
  luxe: { labelFr: "Luxe", labelEn: "Luxury", labelAr: "فاخر" },
  luxury: { labelFr: "Luxe", labelEn: "Luxury", labelAr: "فاخر" },
  accessoires: { labelFr: "Accessoires", labelEn: "Accessories", labelAr: "إكسسوارات" },
  accessories: { labelFr: "Accessoires", labelEn: "Accessories", labelAr: "إكسسوارات" },
  canapes: { labelFr: "Canapés", labelEn: "Sofas", labelAr: "أرائك" },
  sofas: { labelFr: "Canapés", labelEn: "Sofas", labelAr: "أرائك" },
  tables: { labelFr: "Tables", labelEn: "Tables", labelAr: "طاولات" },
  chaises: { labelFr: "Chaises", labelEn: "Chairs", labelAr: "كراسي" },
  chairs: { labelFr: "Chaises", labelEn: "Chairs", labelAr: "كراسي" },
  horloges: { labelFr: "Horloges murales", labelEn: "Wall clocks", labelAr: "ساعات حائط" },
  lustres: { labelFr: "Lustres", labelEn: "Chandeliers", labelAr: "ثريات" },
  lighting: { labelFr: "Lustres", labelEn: "Chandeliers", labelAr: "ثريات" },
  rangement: { labelFr: "Rangement", labelEn: "Storage", labelAr: "تخزين" },
  storage: { labelFr: "Rangement", labelEn: "Storage", labelAr: "تخزين" },
};

function slugToPhrase(slug: string): string {
  return slug
    .trim()
    .toLowerCase()
    .replace(/[_-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

async function translateWithMyMemory(text: string, from: string, to: string): Promise<string | null> {
  try {
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${to}`;
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      responseData?: { translatedText?: string };
      responseStatus?: number | string;
    };
    const translated = data.responseData?.translatedText?.trim();
    if (!translated || Number(data.responseStatus) !== 200) return null;
    // MyMemory sometimes returns "INVALID..." or echoes QUOTA messages
    if (/MYMEMORY WARNING|INVALID|QUERY LENGTH/i.test(translated)) return null;
    return translated;
  } catch {
    return null;
  }
}

/**
 * Fill FR / EN / AR labels from a category slug (and optional French label).
 * Uses a small dictionary first, then free MyMemory translation.
 */
export async function translateShopCategoryLabelsFromSlug(
  slug: string,
  labelFrHint?: string,
): Promise<CategoryLabelTriplet> {
  const key = slug
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  if (KNOWN[key]) {
    const known = KNOWN[key];
    if (labelFrHint?.trim()) {
      return { ...known, labelFr: labelFrHint.trim() };
    }
    return { ...known };
  }

  const labelFr = labelFrHint?.trim() || slugToPhrase(key || slug);
  const source = labelFr;

  const [en, ar] = await Promise.all([
    translateWithMyMemory(source, "fr", "en"),
    translateWithMyMemory(source, "fr", "ar"),
  ]);

  // If FR hint missing and slug looked English, also try en→ar / en→fr
  let labelEn = en || slugToPhrase(key || slug);
  let labelAr = ar || labelFr;

  if (!en || !ar) {
    const fromEn = await Promise.all([
      !en ? translateWithMyMemory(source, "en", "en") : Promise.resolve(en),
      !ar ? translateWithMyMemory(source, "en", "ar") : Promise.resolve(ar),
    ]);
    if (fromEn[0]) labelEn = fromEn[0];
    if (fromEn[1]) labelAr = fromEn[1];
  }

  return {
    labelFr,
    labelEn: labelEn.trim(),
    labelAr: labelAr.trim(),
  };
}
