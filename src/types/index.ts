/**
 * Type definitions for the application
 */

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

export interface ProductFormData {
  name: string;
  price: number;
  description: string;
  category: string;
}

export interface UserFormData {
  name: string;
  email: string;
  phone?: string;
  address?: string;
}

