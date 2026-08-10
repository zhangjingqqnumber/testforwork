export type Category = "single-origin" | "blend" | "espresso" | "decaf";
export type Weight = "250g" | "1kg";
export type Grind = "Whole bean" | "Filter" | "Espresso";

export const GRINDS: Grind[] = ["Whole bean", "Filter", "Espresso"];
export const WEIGHTS: Weight[] = ["250g", "1kg"];

export const HERO_IMAGE =
  "https://image.qwenlm.ai/generated-images/8ec4768f-7293-408e-bd62-cf1d6b890c3d/_result.png";

export const CATEGORY_LABELS: Record<Category, string> = {
  "single-origin": "Single Origin",
  blend: "Blends",
  espresso: "Espresso",
  decaf: "Decaf",
};

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  category: Category;
  roast: 1 | 2 | 3 | 4 | 5;
  roastLabel: string;
  process: string;
  altitude: string;
  varietal: string;
  producer: string;
  notes: string[];
  description: string;
  score: number;
  prices: Record<Weight, number>;
  image: string;
  accent: string;
  badge?: string;
}

export const products: Product[] = [
  {
    id: "ethiopia-chelbesa",
    name: "Ethiopia Chelbesa",
    subtitle: "Gedeb, Yirgacheffe",
    category: "single-origin",
    roast: 1,
    roastLabel: "Light roast",
    process: "Washed",
    altitude: "2,100 masl",
    varietal: "74158 heirloom",
    producer: "Chelbesa station, ~450 smallholders",
    notes: ["Jasmine", "Bergamot", "White peach"],
    description:
      "A luminous washed lot from the gardens around Chelbesa washing station. Floatation-sorted cherries and a slow 36-hour ferment give a tea-like body with florals that keep unfolding as the cup cools.",
    score: 88.5,
    prices: { "250g": 21, "1kg": 71 },
    image:
      "https://image.qwenlm.ai/generated-images/95d44f12-e6f7-4d11-9b59-8044e2e5024c/_result.png",
    accent: "#e5a06b",
    badge: "New crop",
  },
  {
    id: "colombia-elparaiso",
    name: "Colombia El Paraíso",
    subtitle: "Cauca, Piendamó",
    category: "single-origin",
    roast: 2,
    roastLabel: "Light-medium roast",
    process: "Thermal-shock washed",
    altitude: "1,950 masl",
    varietal: "Pink Bourbon",
    producer: "Diego Bermúdez, Finca El Paraíso",
    notes: ["Lychee", "Rose water", "Panela"],
    description:
      "Diego's controlled fermentations are precise to the degree and the hour. A 48-hour cherry fermentation, thermal shock and gentle drying build an astonishing lychee sweetness underpinned by soft rose perfume.",
    score: 89,
    prices: { "250g": 24, "1kg": 82 },
    image:
      "https://image.qwenlm.ai/generated-images/d2ccd26e-ba89-4204-b9d7-f5be3d4bac6f/_result.png",
    accent: "#d98a96",
    badge: "Staff pick",
  },
  {
    id: "guatemala-laceiba",
    name: "Guatemala La Ceiba",
    subtitle: "Huehuetenango",
    category: "single-origin",
    roast: 3,
    roastLabel: "Medium roast",
    process: "Washed, sun-dried",
    altitude: "1,800 masl",
    varietal: "Bourbon & Caturra",
    producer: "Familia Ramírez, 3rd generation",
    notes: ["Toffee", "Blood orange", "Cacao nib"],
    description:
      "From a limestone ridge above the town of La Libertad, this is comfort with complexity — a syrupy toffee sweetness, bright blood-orange acidity and a long, clean cacao finish. Our crowd-pleaser.",
    score: 86.5,
    prices: { "250g": 19, "1kg": 65 },
    image:
      "https://image.qwenlm.ai/generated-images/f954292a-7d56-4c87-854e-020e678c22ef/_result.png",
    accent: "#cf7f45",
  },
  {
    id: "nightshift-espresso",
    name: "Night Shift",
    subtitle: "Espresso blend · Brazil & Sumatra",
    category: "espresso",
    roast: 5,
    roastLabel: "Dark roast",
    process: "Natural & wet-hulled",
    altitude: "1,150–1,500 masl",
    varietal: "Mundo Novo, Ateng",
    producer: "Sitio Boa Vista & Ketiara cooperative",
    notes: ["Dark chocolate", "Molasses", "Toasted hazelnut"],
    description:
      "Built for milk and built for the long haul. A heavy, syrupy shot that punches through a flat white — bittersweet chocolate up front, molasses depth behind, and zero ash. Pulls beautifully at 1:2.",
    score: 85,
    prices: { "250g": 18, "1kg": 61 },
    image:
      "https://image.qwenlm.ai/generated-images/96719e38-1fb3-4f24-bf99-c3890ea36ae0/_result.png",
    accent: "#b98a5e",
    badge: "Best seller",
  },
  {
    id: "hearthside-blend",
    name: "Hearthside",
    subtitle: "House filter blend · Colombia & Brazil",
    category: "blend",
    roast: 3,
    roastLabel: "Medium roast",
    process: "Washed & natural",
    altitude: "1,400–1,750 masl",
    varietal: "Castillo, Yellow Icatu",
    producer: "El Vergel & Fazenda Rainha",
    notes: ["Caramel", "Almond", "Demerara"],
    description:
      "Our house cup — the one we brew for friends. A washed Colombian core keeps it bright and juicy while a natural Brazilian component rounds everything into warm caramel and toasted almond.",
    score: 85.5,
    prices: { "250g": 17, "1kg": 58 },
    image:
      "https://image.qwenlm.ai/generated-images/ba2276d3-10bd-4e57-9e27-61196b2755fb/_result.png",
    accent: "#e0a94f",
  },
  {
    id: "moonlit-decaf",
    name: "Moonlit Decaf",
    subtitle: "Planadas, Tolima · Sugarcane E.A.",
    category: "decaf",
    roast: 4,
    roastLabel: "Medium-dark roast",
    process: "Sugarcane decaffeination",
    altitude: "1,700 masl",
    varietal: "Caturra & Colombia",
    producer: "ASPROCAFE Ingrumá cooperative",
    notes: ["Milk chocolate", "Medjool date", "Walnut"],
    description:
      "Decaffeinated at source with sugarcane ethanol, so the sugar stays in the seed. Decaf that nobody clocks as decaf — round, sweet and dessert-like, made for the 10pm cup you refuse to skip.",
    score: 84.5,
    prices: { "250g": 20, "1kg": 68 },
    image:
      "https://image.qwenlm.ai/generated-images/878a88a1-27e3-415a-b81b-75c977838a88/_result.png",
    accent: "#8fa3b8",
  },
];

export const money = (n: number) =>
  n.toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2 });

export interface CartItem {
  key: string;
  productId: string;
  weight: Weight;
  grind: Grind;
  qty: number;
  unitPrice: number;
}

export const cartKey = (productId: string, weight: Weight, grind: Grind) =>
  `${productId}__${weight}__${grind}`;
