import product1 from "@/assets/product-1.jpg";
import product2 from "@/assets/product-2.jpg";
import product3 from "@/assets/product-3.jpg";
import product4 from "@/assets/product-4.jpg";
import product5 from "@/assets/product-5.jpg";
import product6 from "@/assets/product-6.jpg";
import product7 from "@/assets/product-7.jpg";
import product8 from "@/assets/product-8.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: "men" | "women" | "kids" | "accessories";
  sizes: string[];
  description: string;
  featured?: boolean;
  onSale?: boolean;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Tailored Black Blazer",
    price: 289,
    image: product1,
    category: "men",
    sizes: ["S", "M", "L", "XL"],
    description: "A meticulously crafted black blazer with a modern slim fit. Perfect for both formal occasions and elevated casual looks. Features premium wool blend fabric with satin-lined interior.",
    featured: true,
  },
  {
    id: 2,
    name: "Silk Ivory Blouse",
    price: 195,
    image: product2,
    category: "women",
    sizes: ["XS", "S", "M", "L"],
    description: "Luxurious silk blouse with delicate balloon sleeves and mother-of-pearl buttons. A timeless piece that transitions effortlessly from office to evening.",
    featured: true,
  },
  {
    id: 3,
    name: "Navy Tailored Trousers",
    price: 175,
    originalPrice: 220,
    image: product3,
    category: "men",
    sizes: ["28", "30", "32", "34", "36"],
    description: "Impeccably tailored navy trousers in a premium wool-cotton blend. Slim fit with a tapered leg and pressed crease detail.",
    featured: true,
    onSale: true,
  },
  {
    id: 4,
    name: "Noir Evening Gown",
    price: 450,
    image: product4,
    category: "women",
    sizes: ["XS", "S", "M", "L"],
    description: "A stunning floor-length evening gown with a plunging V-neckline and flowing silhouette. Crafted from lightweight chiffon with a silk lining.",
    featured: true,
  },
  {
    id: 5,
    name: "Cashmere Crewneck",
    price: 165,
    originalPrice: 210,
    image: product5,
    category: "women",
    sizes: ["XS", "S", "M", "L", "XL"],
    description: "Pure cashmere crewneck sweater in a warm beige tone. Soft, lightweight, and perfect for layering during transitional seasons.",
    onSale: true,
  },
  {
    id: 6,
    name: "Kids Denim Jacket",
    price: 89,
    image: product6,
    category: "kids",
    sizes: ["4Y", "6Y", "8Y", "10Y", "12Y"],
    description: "Classic denim jacket designed for little trendsetters. Features gold-tone buttons and a relaxed fit for comfortable everyday wear.",
  },
  {
    id: 7,
    name: "Artisan Leather Belt",
    price: 120,
    image: product7,
    category: "accessories",
    sizes: ["S", "M", "L"],
    description: "Hand-crafted Italian leather belt with a brushed gold buckle. Each piece develops a unique patina over time.",
  },
  {
    id: 8,
    name: "Essential Cotton Tee",
    price: 65,
    image: product8,
    category: "men",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    description: "The perfect white t-shirt. Made from premium Pima cotton with a relaxed fit and reinforced neckline that holds its shape wash after wash.",
  },
];
