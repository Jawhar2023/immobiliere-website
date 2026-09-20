import sofaBeige from "@/assets/products/sofa-beige.jpg";
import armchairCream from "@/assets/products/armchair-cream.jpg";
import diningTable from "@/assets/products/dining-table.jpg";
import bedGrey from "@/assets/products/bed-grey.jpg";
import lampTable from "@/assets/products/lamp-table.jpg";
import vasesDecor from "@/assets/products/vases-decor.jpg";
import consoleTable from "@/assets/products/console-table.jpg";
import mirrorGold from "@/assets/products/mirror-gold.jpg";
import coffeeTable from "@/assets/products/coffee-table.jpg";
import pillowsSet from "@/assets/products/pillows-set.jpg";

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  collection: string;
  description: string;
  features: string[];
  inStock: boolean;
  isNew?: boolean;
  isSale?: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: "Canapé Modulaire Milano",
    brand: "CASASHOP",
    price: 2450,
    image: sofaBeige,
    rating: 4.8,
    reviews: 24,
    category: "salon",
    collection: "Milano",
    description: "Un canapé modulaire élégant qui allie confort et design contemporain. Parfait pour les grands espaces de vie.",
    features: ["Tissu premium", "Structure en bois massif", "Coussins déhoussables", "Garantie 5 ans"],
    inStock: true,
    isNew: true,
  },
  {
    id: "2",
    name: "Fauteuil Accent Torino",
    brand: "CASASHOP",
    price: 890,
    originalPrice: 1100,
    image: armchairCream,
    rating: 4.7,
    reviews: 18,
    category: "salon",
    collection: "Torino",
    description: "Fauteuil accent avec design courbé moderne. Un ajout parfait pour tout intérieur élégant.",
    features: ["Velours doux", "Pieds en noyer", "Assise ergonomique", "Design scandinave"],
    inStock: true,
    isSale: true,
  },
  {
    id: "3",
    name: "Table à Manger Eleganza",
    brand: "CASASHOP",
    price: 1850,
    image: diningTable,
    rating: 4.9,
    reviews: 32,
    category: "salle-a-manger",
    collection: "Eleganza",
    description: "Table à manger en bois massif avec base sculptée. Un chef-d'œuvre artisanal pour vos repas en famille.",
    features: ["Bois de chêne massif", "Finition mate", "Capacité 8 personnes", "Livré avec chaises"],
    inStock: true,
    isNew: true,
  },
  {
    id: "4",
    name: "Lit Queen Salone",
    brand: "CASASHOP",
    price: 1650,
    image: bedGrey,
    rating: 4.6,
    reviews: 15,
    category: "chambre",
    collection: "Salone",
    description: "Lit queen avec tête de lit capitonnée. Confort ultime pour des nuits de sommeil parfaites.",
    features: ["Tête de lit capitonnée", "Cadre robuste", "Compatible sommier", "Design contemporain"],
    inStock: true,
  },
  {
    id: "5",
    name: "Lampe de Table Lumina",
    brand: "CASASHOP",
    price: 245,
    image: lampTable,
    rating: 4.5,
    reviews: 42,
    category: "eclairage",
    collection: "Lumina",
    description: "Lampe de table élégante avec base dorée et abat-jour en tissu crème.",
    features: ["Base en laiton", "Abat-jour en lin", "Variateur inclus", "LED compatible"],
    inStock: true,
  },
  {
    id: "6",
    name: "Set Vases Terracotta",
    brand: "CASASHOP",
    price: 185,
    originalPrice: 220,
    image: vasesDecor,
    rating: 4.8,
    reviews: 28,
    category: "decoration",
    collection: "Artisan",
    description: "Ensemble de vases en céramique faits main. Parfaits pour ajouter une touche naturelle à votre intérieur.",
    features: ["Céramique artisanale", "Set de 5 pièces", "Résistant à l'eau", "Design unique"],
    inStock: true,
    isSale: true,
  },
  {
    id: "7",
    name: "Console Nordique",
    brand: "CASASHOP",
    price: 780,
    image: consoleTable,
    rating: 4.7,
    reviews: 19,
    category: "salon",
    collection: "Nordic",
    description: "Console élégante en chêne avec tiroirs de rangement. Design scandinave épuré.",
    features: ["Chêne naturel", "4 tiroirs", "Finition huile naturelle", "Style minimaliste"],
    inStock: true,
  },
  {
    id: "8",
    name: "Miroir Doré Royal",
    brand: "CASASHOP",
    price: 420,
    image: mirrorGold,
    rating: 4.9,
    reviews: 36,
    category: "decoration",
    collection: "Royal",
    description: "Miroir mural rond avec cadre doré élégant. Un accent parfait pour tout espace.",
    features: ["Cadre en métal doré", "Verre haute qualité", "Fixations incluses", "Diamètre 80cm"],
    inStock: true,
    isNew: true,
  },
  {
    id: "9",
    name: "Table Basse Marbre",
    brand: "CASASHOP",
    price: 950,
    image: coffeeTable,
    rating: 4.8,
    reviews: 22,
    category: "salon",
    collection: "Luxe",
    description: "Table basse avec plateau en marbre blanc veiné et base en laiton brossé.",
    features: ["Marbre naturel", "Base en laiton", "Design contemporain", "Poids: 45kg"],
    inStock: true,
  },
  {
    id: "10",
    name: "Set Coussins Velours",
    brand: "CASASHOP",
    price: 145,
    image: pillowsSet,
    rating: 4.6,
    reviews: 48,
    category: "decoration",
    collection: "Comfort",
    description: "Ensemble de coussins décoratifs en velours dans des tons chauds de terracotta et beige.",
    features: ["Velours premium", "Set de 3 pièces", "Déhoussables", "Lavable en machine"],
    inStock: true,
  },
];

export const categories = [
  { id: "salon", name: "Salon", slug: "salon" },
  { id: "salle-a-manger", name: "Salle à Manger", slug: "salle-a-manger" },
  { id: "chambre", name: "Chambre", slug: "chambre" },
  { id: "eclairage", name: "Éclairage", slug: "eclairage" },
  { id: "decoration", name: "Décoration", slug: "decoration" },
];

export const collections = [
  { id: "milano", name: "Milano", description: "Design italien contemporain" },
  { id: "torino", name: "Torino", description: "Élégance classique" },
  { id: "eleganza", name: "Eleganza", description: "Luxe raffiné" },
  { id: "nordic", name: "Nordic", description: "Simplicité scandinave" },
  { id: "royal", name: "Royal", description: "Opulence dorée" },
  { id: "artisan", name: "Artisan", description: "Fait main avec amour" },
];

export const getProductById = (id: string): Product | undefined => {
  return products.find((p) => p.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((p) => p.category === category);
};

export const getProductsByCollection = (collection: string): Product[] => {
  return products.filter((p) => p.collection.toLowerCase() === collection.toLowerCase());
};
