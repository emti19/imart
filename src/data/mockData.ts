import { Product, Category } from "@/types/product";

export const categories: Category[] = [
  { id: "1", name: "Electronics", slug: "electronics" },
  { id: "2", name: "Clothing", slug: "clothing" },
  { id: "3", name: "Home & Garden", slug: "home-garden" },
  { id: "4", name: "Sports", slug: "sports" },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 99.99,
    description:
      "Premium wireless headphones with noise cancellation and 24-hour battery life.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop",
    category: "electronics",
    inStock: true,
    stockQuantity: 15,
  },
  {
    id: "2",
    name: "Running Shoes",
    price: 129.99,
    description:
      "Lightweight running shoes with superior comfort and durability.",
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    category: "sports",
    inStock: true,
    stockQuantity: 23,
  },
  {
    id: "3",
    name: "Cotton T-Shirt",
    price: 24.99,
    description: "Comfortable 100% cotton t-shirt in various colors.",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop",
    category: "clothing",
    inStock: true,
    stockQuantity: 50,
  },
  {
    id: "4",
    name: "Smart Watch",
    price: 299.99,
    description:
      "Advanced smartwatch with fitness tracking and heart rate monitor.",
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    category: "electronics",
    inStock: false,
    stockQuantity: 0,
  },
  {
    id: "5",
    name: "Garden Planter",
    price: 45.99,
    description: "Decorative ceramic planter perfect for indoor plants.",
    image:
      "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop",
    category: "home-garden",
    inStock: true,
    stockQuantity: 8,
  },
  {
    id: "6",
    name: "Yoga Mat",
    price: 34.99,
    description: "Non-slip yoga mat with extra cushioning for comfort.",
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop",
    category: "sports",
    inStock: true,
    stockQuantity: 12,
  },
  {
    id: "7",
    name: "Olive Oil Premium",
    price: 18.99,
    description: "Extra virgin olive oil, cold-pressed for the finest taste and quality.",
    image: "/assets/olive.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 25,
  },
  {
    id: "8",
    name: "Nautela Chocolate Spread",
    price: 12.49,
    description: "Delicious chocolate hazelnut spread perfect for breakfast and snacks.",
    image: "/assets/nautela.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 40,
  },
  {
    id: "9",
    name: "Organic Olive Oil",
    price: 22.99,
    description: "Certified organic extra virgin olive oil from Mediterranean olives.",
    image: "/assets/olive.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 18,
  },
  {
    id: "10",
    name: "Nautela Dark Chocolate",
    price: 14.99,
    description: "Rich dark chocolate hazelnut spread with 70% cocoa content.",
    image: "/assets/nautela.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 30,
  },
  {
    id: "11",
    name: "Premium Olive Oil Gift Set",
    price: 35.99,
    description: "Gift set featuring premium olive oils from different regions.",
    image: "/assets/olive.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 12,
  },
  {
    id: "12",
    name: "Nautela Family Pack",
    price: 19.99,
    description: "Large family-size chocolate hazelnut spread for everyday enjoyment.",
    image: "/assets/nautela.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 22,
  },
  {
    id: "13",
    name: "Cold-Pressed Olive Oil",
    price: 16.49,
    description: "Traditional cold-pressed olive oil with authentic Mediterranean flavor.",
    image: "/assets/olive.jpg",
    category: "home-garden",
    inStock: false,
    stockQuantity: 0,
  },
  {
    id: "14",
    name: "Nautela Mini Jars",
    price: 8.99,
    description: "Perfect portion-sized mini jars of chocolate hazelnut spread.",
    image: "/assets/nautela.jpg",
    category: "home-garden",
    inStock: true,
    stockQuantity: 35,
  },
];

// Helper functions for data access
export const getProductById = (id: string): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};

export const getAllProducts = (): Product[] => {
  return products;
};

export const getAllCategories = (): Category[] => {
  return categories;
};
