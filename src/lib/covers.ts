import type { Category } from "./types";

/**
 * Venue plates after the Annual Report DNA (design/dna/annual-reports.json):
 * cut-paper collages in the manner of Paul Rand's 1954 cover — real
 * photographed objects pasted on flat gouache. They stand for a category,
 * never for a particular venue; a venue's own photo always wins.
 * Manifest: design/illustrations/plates-2026-11-12.json. `bg` is sampled
 * from each image for the box behind it while it loads.
 * `focus` is the object-position used when a 4:5 plate is cut square on
 * phones: centred, except the bar, whose glass stands on the bottom edge
 * (checked on all six, 12 Nov 2026).
 */
const PLATES: Record<Category, { file: string; bg: string; focus?: string }> = {
  restaurant: { file: "restaurant", bg: "#7f91d7" },
  cafe: { file: "cafe", bg: "#cd831b" },
  bar: { file: "bar", bg: "#1c2e53", focus: "50% 100%" },
  // 16 Nov 2026, phase 2: «кебабку, тонерку… чайхану».
  chaikhana: { file: "chaikhana", bg: "#007a83" },
  street: { file: "street", bg: "#cb3117" },
  beauty: { file: "beauty", bg: "#879ad9" },
  wellness: { file: "wellness", bg: "#bd8f37" },
  fitness: { file: "fitness", bg: "#871310" },
  other: { file: "restaurant", bg: "#7f91d7" },
};

export type Cover = { src: string; srcSet: string; bg: string; focus?: string };

function plate(file: string, bg: string, focus?: string): Cover {
  return {
    src: `/plates/${file}-900.webp`,
    srcSet: `/plates/${file}-480.webp 480w, /plates/${file}-900.webp 900w`,
    bg,
    focus,
  };
}

export function coverFor(category: Category): Cover {
  const p = PLATES[category] ?? PLATES.other;
  return plate(p.file, p.bg, p.focus);
}

/**
 * The club: Chick, the mascot, holds up the invitation — the envelope whose
 * flap is a snowy peak, kept from the earlier club plate on the same red.
 * Chick is a modern Almaty girl (bob, oversized blazer, white tee) with one
 * Kazakh detail only, a single gold koshkar-muiz earring: 14 Nov 2026,
 * «должен быть только subtle намек, только один элемент… очень модерно».
 * Manifest: design/mascot/chick/chick-modern-2026-11-14.json.
 */
export const CLUB_COVER = plate("chick-club", "#e52e01");

/**
 * 404: Chick, a little lost at a trolleybus stop in 1970s Alma-Ata — the
 * red-and-cream trolleybus, a pale-blue Volga, Hotel Kazakhstan's golden
 * crown before the mountains, faded Soviet colour print. The girl stays
 * modern, the city is retro: 14 Nov 2026, «вот элементы такого ретро вайба
 * казахстана тоже нужно добавить».
 */
export const NOT_FOUND_COVER = plate("chick-404", "#7ca5ac");

/**
 * The cover, 15 Nov 2026 (owner: «сделать фон actual for real и как-то это
 * совместить с такими characters… было бы вообще чик»): a collage — the
 * rooftop terrace over Almaty at golden hour, Kok-Tobe and the pink-gold
 * range stay a real photograph, and the three friends at the table are cut
 * paper, Chick in the middle with her one gold earring. 20 Nov 2026 (owner:
 * «здесь нарисуй коктейль в руке»): her water became a berry cocktail without
 * alcohol — highball, ice, mint, lime, a striped straw; no stemmed glass, so it
 * does not read as alcohol, which may not be advertised in Kazakhstan
 * (Higgsfield, GPT Image 2.6, design/plates/cover-mocktail-2026-11-20.json).
 * A tall cut for phones, a wide one for computers, each in two widths.
 */
export const COVER = {
  tall: { src: "/plates/cover-mocktail-tall-800.webp", srcSet: "/plates/cover-mocktail-tall-800.webp 800w, /plates/cover-mocktail-tall-1200.webp 1200w" },
  wide: { src: "/plates/cover-mocktail-wide-1600.webp", srcSet: "/plates/cover-mocktail-wide-1600.webp 1600w, /plates/cover-mocktail-wide-2400.webp 2400w" },
  bg: "#3a2618",
};


/**
 * Coca-Cola 1987: one documentary photograph of a market — and, since
 * 29 Nov 2026 («нужно как-то её combinate with our characters»), the three
 * painted friends of the cover walking down its aisle, the same mixed media
 * as the cover (design/plates/market-mix-2026-11-29.json).
 */
export const MARKET = {
  src: "/plates/market-mix-1400.webp",
  srcSet: "/plates/market-mix-800.webp 800w, /plates/market-mix-1400.webp 1400w, /plates/market-mix-2048.webp 2048w",
  bg: "#735b4a",
};

/**
 * Tonight: beside the nearest free times on wide screens, the heroine on an
 * evening Almaty street (pink tuff, an aryk, a street clock) looks at her
 * phone while her friends wave from the café door. Fills the half of the
 * row the list leaves empty (owner, 29 Nov 2026). Same mixed media.
 */
export const TONIGHT = {
  src: "/plates/tonight-1000.webp",
  srcSet: "/plates/tonight-640.webp 640w, /plates/tonight-1000.webp 1000w, /plates/tonight-1400.webp 1400w",
  bg: "#7c5a4c",
  focus: "62% 58%",
};
