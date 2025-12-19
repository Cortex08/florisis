export interface Category {
  id: string;
  name: string;
  createdAt: Date;
}

export interface Product {
  id: string;
  externalId?: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  stock: number;
  status: 'active' | 'inactive';
  categoryId: string;
  category?: Category;
  createdAt: Date;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: Date;
}
