// Mock Data source acting as our local database

export const MOCK_MENU = [
  { id: 1, category: "Appetizers", name: "Truffle Beef Tartare", description: "Hand-cut wagyu, black truffle, quail egg yolk, brioche crisps", price: "$32", image: "https://images.unsplash.com/photo-1608897013039-887f214b983c?w=800&q=80" },
  { id: 2, category: "Appetizers", name: "Pan-Seared Scallops", description: "Hokkaido scallops, cauliflower purée, caviar, brown butter", price: "$38", image: "https://images.unsplash.com/photo-1599596489370-13768fb308ba?w=800&q=80" },
  { id: 3, category: "Appetizers", name: "Oyster Crudo", description: "Fresh pearl oysters, yuzu mignonette, micro cilantro", price: "$28", image: "https://images.unsplash.com/photo-1594970425516-724e03fdb5bc?w=800&q=80" },
  
  { id: 4, category: "Mains", name: "Wagyu A5 Striploin", description: "Miyazaki wagyu, smoked potato, glazed asparagus, bone marrow jus", price: "$145", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=800&q=80" },
  { id: 5, category: "Mains", name: "Chilean Sea Bass", description: "Wild caught bass, squid ink risotto, saffron beurre blanc", price: "$65", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80" },
  { id: 6, category: "Mains", name: "Duck Magret", description: "Dry-aged duck breast, fig compote, parsnip, five-spice reduction", price: "$58", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=800&q=80" },
  
  { id: 7, category: "Desserts", name: "Dark Chocolate Sphere", description: "Valrhona 70%, hazelnut praline, gold leaf, espresso gelato", price: "$24", image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?w=800&q=80" },
  { id: 8, category: "Desserts", name: "Vanilla Bean Mille-Feuille", description: "Tahitian vanilla cream, caramelized puff pastry, raspberries", price: "$20", image: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=800&q=80" },
];

export const MOCK_TEAM = [
  { id: 1, name: "Julian Rossi", role: "Executive Chef", bio: "With three Michelin stars under his belt, Chef Rossi brings a modernist approach to classic European fine dining.", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&q=80" },
  { id: 2, name: "Elena Vargos", role: "Head Sommelier", bio: "Elena curates a cellar of over 2,000 vintages, specializing in rare Bordeaux and emerging natural wines.", image: "https://images.unsplash.com/photo-1595273670150-bd0c3c392e46?w=800&q=80" },
  { id: 3, name: "Marcus Chen", role: "Pastry Chef", bio: "An artist of sugar and chocolate, Marcus creates desserts that are as visually stunning as they are delicious.", image: "https://images.unsplash.com/photo-1581349485608-9469926a8e5e?w=800&q=80" },
];

export const MOCK_WINES = [
  { id: 1, type: "Red", name: "Château Margaux 2010", region: "Bordeaux, France", notes: "Full-bodied, notes of blackcurrant, violets, and subtle oak. Extraordinary length.", price: "$950" },
  { id: 2, type: "Red", name: "Opus One 2015", region: "Napa Valley, USA", notes: "Rich dark fruit, espresso, and crushed rock. Velvety tannins.", price: "$680" },
  { id: 3, type: "White", name: "Louis Jadot Blanc 2018", region: "Burgundy, France", notes: "Crisp minerality, notes of white peach, honey, and toasted almonds.", price: "$240" },
  { id: 4, type: "White", name: "Gaja Corton-Charlemagne", region: "Burgundy, France", notes: "Intense aromatics, hazelnut, bright citrus acidity, incredibly balanced.", price: "$320" },
  { id: 5, type: "Sparkling", name: "Dom Pérignon Rose 2008", region: "Champagne, France", notes: "Wild strawberries, hints of smoke and spice. Energetic and precise.", price: "$550" },
  { id: 6, type: "Sparkling", name: "Krug Grande Cuvée", region: "Champagne, France", notes: "Toasted brioche, marzipan, and lemon confit. An absolute classic.", price: "$420" },
];

export const MOCK_GALLERY = [
  "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=800&q=80",
  "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
  "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80",
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80",
  "https://images.unsplash.com/photo-1507652313653-64350c464522?w=800&q=80",
  "https://images.unsplash.com/photo-1560624052-449f5ddf0c31?w=800&q=80",
];
