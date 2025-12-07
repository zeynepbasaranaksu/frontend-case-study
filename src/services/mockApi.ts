
import { Product, User, ProductFormData, UserFormData } from '../types';

// Mock data storage keys
const PRODUCTS_KEY = 'mock_products';
const USERS_KEY = 'mock_users';

// Initial mock data
const initialProducts: Product[] = [
  {
    id: '1',
    name: 'Laptop',
    price: 1299.99,
    description: 'İş ve oyun için yüksek performanslı laptop',
    category: 'Elektronik',
  },
  {
    id: '2',
    name: 'Akıllı Telefon',
    price: 799.99,
    description: 'Gelişmiş özelliklere sahip yeni nesil akıllı telefon',
    category: 'Elektronik',
  },
  {
    id: '3',
    name: 'Kulaklık',
    price: 199.99,
    description: 'Kablosuz gürültü önleyici kulaklık',
    category: 'Elektronik',
  },
  {
    id: '4',
    name: 'Ofis Koltuğu',
    price: 299.99,
    description: 'Uzun çalışma saatleri için ergonomik ofis koltuğu',
    category: 'Mobilya',
  },
  {
    id: '5',
    name: 'Kahve Makinesi',
    price: 149.99,
    description: 'Zamanlayıcılı programlanabilir kahve makinesi',
    category: 'Ev Aletleri',
  },
  {
    id: '6',
    name: 'Koşu Ayakkabısı',
    price: 89.99,
    description: 'Günlük egzersiz için rahat koşu ayakkabısı',
    category: 'Spor',
  },
];

const initialUsers: User[] = [
  {
    id: '1',
    name: 'Ahmet Yılmaz',
    email: 'ahmet.yilmaz@example.com',
    phone: '+90 532 123 4567',
    address: 'Atatürk Caddesi No: 123, Kadıköy, İstanbul',
  },
  {
    id: '2',
    name: 'Ayşe Demir',
    email: 'ayse.demir@example.com',
    phone: '+90 533 234 5678',
    address: 'Cumhuriyet Bulvarı No: 45, Çankaya, Ankara',
  },
  {
    id: '3',
    name: 'Mehmet Kaya',
    email: 'mehmet.kaya@example.com',
    phone: '+90 534 345 6789',
    address: 'Kordon Boyu No: 78, Konak, İzmir',
  },
];

/**
 * Initialize mock data in localStorage if not exists
 */
const initializeData = () => {
  if (!localStorage.getItem(PRODUCTS_KEY)) {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(initialProducts));
  }
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(initialUsers));
  }
};

// Initialize on module load
initializeData();

/**
 * Simulate API delay for more realistic behavior
 */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Get all products
 * GET /api/products
 */
export const getProducts = async (): Promise<Product[]> => {
  await delay(300);
  
  const data = localStorage.getItem(PRODUCTS_KEY);
  const products = data ? JSON.parse(data) : [];
  
  return products;
};

/**
 * Get product by ID
 * GET /api/products/:id
 */
export const getProductById = async (id: string): Promise<Product> => {
  await delay(200);
  
  const products = await getProducts();
  const product = products.find((p) => p.id === id);
  
  if (!product) {
    throw new Error('Product not found');
  }
  
  return product;
};

/**
 * Create a new product
 * POST /api/products
 */
export const createProduct = async (productData: ProductFormData): Promise<Product> => {
  await delay(400);
  
  const products = await getProducts();
  const newProduct: Product = {
    id: Date.now().toString(),
    ...productData,
  };
  products.push(newProduct);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  
  return newProduct;
};

/**
 * Update a product
 * PUT /api/products/:id
 */
export const updateProduct = async (id: string, productData: ProductFormData): Promise<Product> => {
  await delay(400);
  
  const products = await getProducts();
  const index = products.findIndex((p) => p.id === id);
  
  if (index === -1) {
    throw new Error('Product not found');
  }
  
  products[index] = { ...products[index], ...productData };
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  
  return products[index];
};

/**
 * Delete a product
 * DELETE /api/products/:id
 */
export const deleteProduct = async (id: string): Promise<void> => {
  await delay(300);
  
  const products = await getProducts();
  const filtered = products.filter((p) => p.id !== id);
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(filtered));
};

/**
 * Get all users
 * GET /api/users
 */
export const getUsers = async (): Promise<User[]> => {
  await delay(300);
  
  const data = localStorage.getItem(USERS_KEY);
  return data ? JSON.parse(data) : [];
};

/**
 * Get user by ID
 * GET /api/users/:id
 */
export const getUserById = async (id: string): Promise<User> => {
  await delay(200);
  
  const users = await getUsers();
  const user = users.find((u) => u.id === id);
  
  if (!user) {
    throw new Error('User not found');
  }
  
  return user;
};

/**
 * Create a new user
 * POST /api/users
 */
export const createUser = async (userData: UserFormData): Promise<User> => {
  await delay(400);
  
  const users = await getUsers();
  const newUser: User = {
    id: Date.now().toString(),
    ...userData,
  };
  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return newUser;
};

/**
 * Update a user
 * PUT /api/users/:id
 */
export const updateUser = async (id: string, userData: UserFormData): Promise<User> => {
  await delay(400);
  
  const users = await getUsers();
  const index = users.findIndex((u) => u.id === id);
  
  if (index === -1) {
    throw new Error('User not found');
  }
  
  users[index] = { ...users[index], ...userData };
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
  
  return users[index];
};

/**
 * Delete a user
 * DELETE /api/users/:id
 */
export const deleteUser = async (id: string): Promise<void> => {
  await delay(300);
  
  const users = await getUsers();
  const filtered = users.filter((u) => u.id !== id);
  localStorage.setItem(USERS_KEY, JSON.stringify(filtered));
};
