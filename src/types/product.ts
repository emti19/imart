export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
  inStock: boolean;
  stockQuantity: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}
