export interface signUp {
  username: string;
  password: string;
  email: string;
}

export interface login {
  password: string;
  email: string;
}
export interface Product {
  productId: string;
  name: string;
  price: number;
  color: string;
  category: string;
  description: string;
  image: string;
  quantity?: number;
}

export interface getProduct {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  color?: string;
  image: string;
  imagePublicId: string;
  sellerId: string;
  imageVector_resnet?: number[];
  imageVector_mobilenet?: number[];
  textVector?: number[];
  finalVector: number[];
  interactionCount?: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductForm {
  name: string;
  price: number;
  color: string;
  category: string;
  description: string;
}
export interface cart {
  _id?: string;
  userId: string;
  productId: string;
  name: string;
  price: number;
  image?: string;
  color?: string;
  category?: string;
  description?: string;
  quantity: number;
}

export interface OrderItem {
  productId: string;   
  name: string;
  price: number;
  quantity: number;
  image?: string;
}
export interface Order {
  _id?: string;
  userId: string;
  orderItems: OrderItem[];
  totalAmount: number;
  address: string;
  phone: string;
  delivery: 'standard' | 'express';
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';
  createdAt?: string;
  updatedAt?: string;
}

export interface RecommendedProductUI {
  _id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  score: number;
}
