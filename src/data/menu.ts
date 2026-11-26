/**
 * HOUSE OF CRAVE - Menu Data & Gastronomic Sequences
 * 
 * Centralized data file for all restaurant menus.
 * Pricing is marked as indicative until final seasonal verification by restaurant owner.
 */

export interface MenuItem {
  id: string;
  name: string;
  sequenceTag?: string;
  indicativePrice: string;
  description: string;
  ingredients: string[];
  pairing?: string;
  dietary?: ("Vegetarian" | "Non-Vegetarian" | "Vegan" | "Contains Dairy" | "Gluten-Free" | "Contains Nuts")[];
  image?: string;
  imageAlt?: string;
  isSignature?: boolean;
}

export interface MenuCategory {
  id: string;
  title: string;
  subtitle: string;
  items: MenuItem[];
}

export const signatureDishes: MenuItem[] = [
  {
    id: "galouti-avadh",
    name: "Galouti d’Avadh à la Feuille d’Or",
    sequenceTag: "Centrepiece · Signature 01",
    indicativePrice: "₹2,850",
    description: "Melt-in-mouth smoked pasture lamb terrine perfumed with 32 botanicals, layered atop a crisp warqi saffron crisp, bone-marrow onion reduction, and pure 24k Varanasi beaten varq gold leaf foil.",
    ingredients: [
      "Kashmir Saffron",
      "Single-Estate Mustard",
      "24K Edible Gold Foil",
      "Aged Ghee",
    ],
    pairing: "Pairing: Chambolle-Musigny ’17 or Smoked Vetiver Cold Extraction",
    dietary: ["Non-Vegetarian", "Contains Dairy"],
    image: "/images/galouti-terrine.jpg",
    imageAlt: "Gourmet plated Lucknowi Galouti medallion on a crisp golden warqi paratha disc on a dark mottled ceramic designer plate, garnished with micro-herbs, edible pansy flowers, toasted almond slivers, and real 24k gold leaf foil.",
    isSignature: true,
  },
  {
    id: "malaiyo-nuage",
    name: "Malaiyo Nuage · Dew Cloud",
    sequenceTag: "Sequentia VII",
    indicativePrice: "₹1,650",
    description: "Winter morning river dew foam, wild organic raw milk, crushed green cardamom distillate, and toasted Iranian pistachio crumble with saffron mist.",
    ingredients: [
      "Ganga Dawn Dew Foam",
      "Green Cardamom Essence",
      "Iranian Pistachio",
      "Wild Raw Milk",
    ],
    pairing: "Pairing: Vintage Tokaji Aszú 5 Puttonyos or Rosewater Shrub",
    dietary: ["Vegetarian", "Contains Dairy", "Contains Nuts"],
    image: "/images/malaiyo-nuage.jpg",
    imageAlt: "Artfully presented French-Indian dessert of Malaiyo cloud foam in an artisanal textured brass bowl, garnished with pistachios and saffron threads.",
    isSignature: true,
  },
  {
    id: "confit-riviere",
    name: "Confit de Rivière au Tamarin",
    sequenceTag: "Sequentia IV",
    indicativePrice: "₹2,200",
    description: "Gentle poached cold-stream catch, cold-pressed black sesame oil infusion, aged fermented black tamarind glaze, and puffed makhana lotus seed crust.",
    ingredients: [
      "Cold-Stream Catch",
      "Aged Tamarind Glaze",
      "Black Sesame Oil",
      "Puffed Makhana",
    ],
    pairing: "Pairing: Meursault Domaine Roulot ’19 or Fermented Apple Elixir",
    dietary: ["Non-Vegetarian"],
    image: "/images/confit-riviere.jpg",
    imageAlt: "Charred river carp confit served with fermented tamarind jus and puffed wild lotus seeds arranged symmetrically on a fine white bone china plate.",
    isSignature: true,
  },
];

export const fullMenuCategories: MenuCategory[] = [
  {
    id: "prelude",
    title: "Prélude & Cold Stone Bites",
    subtitle: "Acoustic awakenings celebrating Purvanchal harvest and dawn flora",
    items: [
      {
        id: "p1",
        name: "Ganga Alluvial Consommé",
        sequenceTag: "Sequence 01",
        indicativePrice: "₹1,150",
        description: "Clarified wild river morel infusion steeped with roasted coriander root and smoked bamboo shoot drops.",
        ingredients: ["Wild Morel", "Coriander Root", "Bamboo Drops"],
        pairing: "House Wild Herb Infusion",
        dietary: ["Vegan", "Gluten-Free"],
      },
      {
        id: "p2",
        name: "Benaras Tamatar Chaat Royale",
        sequenceTag: "Sequence 02",
        indicativePrice: "₹1,450",
        description: "Wood-fired heritage baby plum tomatoes, hing essence caramel, ginger reduction, served in hand-thrown earthen sakora pottery.",
        ingredients: ["Heirloom Tomatoes", "Asafoetida Toffee", "Ginger Crisp"],
        pairing: "Sparkling Chenin Blanc 2021",
        dietary: ["Vegetarian", "Gluten-Free"],
      },
      {
        id: "p3",
        name: "Smoked Duck & Fig Tartlet",
        sequenceTag: "Sequence 03",
        indicativePrice: "₹1,750",
        description: "Slow-cured pasture duck breast, caramelized Mirzapur figs, crisp buckwheat shell, black mustard curd.",
        ingredients: ["Cured Duck", "Wild Figs", "Buckwheat Sable"],
        pairing: "Pinot Noir Premier Cru",
        dietary: ["Non-Vegetarian", "Contains Dairy"],
      },
    ],
  },
  {
    id: "principaux",
    title: "Plats Principaux · Riverine & Clay",
    subtitle: "Signature sequences celebrating slow fires, Chunar stone, and aged botanicals",
    items: [
      signatureDishes[0],
      signatureDishes[2],
      {
        id: "m1",
        name: "Paneer Pithivier au Safran de Jaunpur",
        sequenceTag: "Sequence 05 · Vegetarian Centrepiece",
        indicativePrice: "₹2,400",
        description: "Artisanal hand-stretched clotted buffalo cream cheese wrapped in golden puff pastry with Jaunpur saffron and wild morel ragout.",
        ingredients: ["Buffalo Cream Cheese", "Jaunpur Saffron", "Forest Morel"],
        pairing: "Chassagne-Montrachet ’18",
        dietary: ["Vegetarian", "Contains Dairy"],
      },
      {
        id: "m2",
        name: "Kakori Nocturne en Fumée",
        sequenceTag: "Sequence 06",
        indicativePrice: "₹2,750",
        description: "Silk-spun lamb kebab smoked over dried mango wood and sandalwood embers, served with rose petal sheermal and pickled shallots.",
        ingredients: ["Silken Lamb", "Sandalwood Smoke", "Rose Sheermal"],
        pairing: "Syrah Côte-Rôtie ’16",
        dietary: ["Non-Vegetarian", "Contains Dairy"],
      },
      {
        id: "m3",
        name: "Black Wheat Pulao & Fermented Black Garlic",
        sequenceTag: "Sequence 08",
        indicativePrice: "₹1,950",
        description: "Purvanchal indigenous purple-black wheat grains cooked in subterranean copper pot with wild morel stock and 60-day black garlic.",
        ingredients: ["Alluvial Black Wheat", "Black Garlic", "Charred Onion"],
        pairing: "Natural Orange Wine · Friuli",
        dietary: ["Vegan", "Gluten-Free"],
      },
    ],
  },
  {
    id: "cloture",
    title: "Douceurs & Clôture",
    subtitle: "Sacred sweet sequences inspired by Varanasi dawn traditions and Vedic botanicals",
    items: [
      signatureDishes[1],
      {
        id: "c1",
        name: "Paan d'Or · Betel Foliage Sphere",
        sequenceTag: "Sequence IX",
        indicativePrice: "₹1,450",
        description: "Cacao butter shell filled with chilled wild Maghai betel leaf liquid, gulkand essence, and spun gold amber crisp.",
        ingredients: ["Maghai Betel Leaf", "Damask Rose Gulkand", "Gold Amber"],
        pairing: "Aged Calvados or Cardamom Shrub",
        dietary: ["Vegetarian", "Contains Dairy"],
      },
      {
        id: "c2",
        name: "Sandalwood Infused Kulfi Parfait",
        sequenceTag: "Sequence X",
        indicativePrice: "₹1,550",
        description: "Slow-reduced A2 Jersey cow milk frozen in stone moulds, perfumed with consecrated white sandalwood and caramelized wild honey.",
        ingredients: ["A2 Milk", "Sandalwood Essence", "Forest Wild Honey"],
        pairing: "Château d'Yquem Sauternes",
        dietary: ["Vegetarian", "Contains Dairy", "Contains Nuts"],
      },
    ],
  },
  {
    id: "cellar",
    title: "Cellar & Non-Alcoholic Elixirs",
    subtitle: "Curated liquid journeys paired with each sequence",
    items: [
      {
        id: "b1",
        name: "Grand Terroir Wine Pairing (7 Glasses)",
        sequenceTag: "Cellar Flight I",
        indicativePrice: "₹9,500",
        description: "Exceptional biodynamic European vintages selected to balance ancient smokiness and spice layers.",
        ingredients: ["Burgundy", "Bordeaux", "Tokaji", "Loire Valley"],
        dietary: ["Vegan"],
      },
      {
        id: "b2",
        name: "Vedic Botanical & River Herb Pairing",
        sequenceTag: "Temperance Flight II",
        indicativePrice: "₹4,800",
        description: "House-distilled non-alcoholic botanicals: vetiver cold-drip, saffron kombucha, smoked wild betel tea, and sandalwood water.",
        ingredients: ["Wild Vetiver", "Saffron Kombucha", "White Sandalwood"],
        dietary: ["Vegan", "Gluten-Free"],
      },
    ],
  },
];
