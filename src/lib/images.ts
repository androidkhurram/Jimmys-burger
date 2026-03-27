/**
 * Curated Unsplash URLs (verified HTTP 200). Centralized so broken IDs are easy to replace.
 * Params: auto=format&fit=crop helps Next/Image and CDN caching.
 */
const u = (id: string, w: number, q = 80) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=${q}`;

export const images = {
  hero: u("1550547660-d9450f859349", 1920, 85),

  burgerClassic: u("1568901346375-23c9450c58cd", 800),
  burgerJalapeno: u("1550317138-10000687a72b", 800),
  burgerMushroom: u("1594212699903-ec8a3eca50f5", 800),
  burgerBbq: u("1544025162-d76694265947", 800),

  wings: u("1527477396000-e27163b481c2", 800),

  fries: u("1586190848861-99aa4a171e90", 800),
  loadedFries: u("1630431341973-02e1b662ec35", 800),

  fountainDrink: u("1622483767028-3f66f32aef97", 800),
  mangoLassi: u("1522673607200-164d1b6ce486", 800),

  biryani: u("1589302168068-964664d93dc0", 900),
  karahi: u("1631452180519-c014fe946bc7", 900),
  haleem: u("1546833999-b9f581a1996d", 800),
  naan: u("1606491956689-2ea866880c84", 900),

  onionRings: u("1562967914-608f82629710", 800),

  cateringHero: u("1414235077428-338989a2e8c0", 1600),
  cateringWedding: u("1517248135467-4c7edcad34c4", 900),
  cateringCultural: u("1504674900247-0877df9cc836", 900),
  cateringBirthday: u("1530103862676-de8c9debad1d", 900),
  cateringCorporate: u("1545239351-1141bd82e8a6", 900),

  homeBuffet: u("1504674900247-0877df9cc836", 1200),
  homeEventSetup: u("1511578314322-379afb476865", 800),
  homeGuests: u("1528605248644-14dd04022da1", 800),

  aboutKitchen: u("1552332386-f8dd00dc2f85", 1000),

  /** Generic grill / indulgent plate — party wings tray */
  wingsParty: u("1555939594-58d7cb561ad1", 800),
} as const;
