export interface ProductImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  name: string;
  price: number;
  stock: number;
  sku: string;
}

export type Condition = "Like New" | "Excellent" | "Good" | "Fair" | "Poor";

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  originalPrice?: number;
  categoryId: string;
  condition: Condition;
  images: ProductImage[];
  specs: ProductSpecification[];
  features: string[];
  stock: number;
  rating: number;
  reviewCount: number;
  tags: string[];
  warranty: string;
  createdAt: string;
}
