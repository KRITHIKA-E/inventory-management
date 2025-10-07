import type { Product, Sale } from './types';
import { PlaceHolderImages } from './placeholder-images';

function determineStatus(quantity: number): 'In-stock' | 'Low-stock' | 'Out-of-stock' {
  if (quantity === 0) {
    return 'Out-of-stock';
  }
  if (quantity < 10) {
    return 'Low-stock';
  }
  return 'In-stock';
}

const productData = [
  { id: '1', name: 'Wireless Headphones', category: 'Electronics', price: 99.99, quantity: 25 },
  { id: '2', name: 'Smartwatch', category: 'Electronics', price: 199.99, quantity: 8 },
  { id: '3', name: 'Hiking Backpack', category: 'Sports', price: 79.99, quantity: 15 },
  { id: '4', name: 'Water Bottle', category: 'Kitchen', price: 24.99, quantity: 0 },
  { id: '5', name: 'Office Chair', category: 'Furniture', price: 149.99, quantity: 5 },
  { id: '6', name: 'Kitchen Knives Set', category: 'Kitchen', price: 89.99, quantity: 30 },
  { id: '7', name: 'Yoga Mat', category: 'Sports', price: 39.99, quantity: 50 },
  { id: '8', name: 'Bluetooth Speaker', category: 'Electronics', price: 59.99, quantity: 22 },
];

export const MOCK_PRODUCTS: Product[] = productData.map(p => {
  const placeholder = PlaceHolderImages.find(img => img.id === p.id);
  return {
    ...p,
    status: determineStatus(p.quantity),
    imageUrl: placeholder?.imageUrl || `https://picsum.photos/seed/${p.id}/400/400`,
    imageHint: placeholder?.imageHint || 'product photo',
  };
});

export const MOCK_SALES_DATA: Sale[] = [
  { date: 'Mon', sales: 4000 },
  { date: 'Tue', sales: 3000 },
  { date: 'Wed', sales: 2000 },
  { date: 'Thu', sales: 2780 },
  { date: 'Fri', sales: 1890 },
  { date: 'Sat', sales: 2390 },
  { date: 'Sun', sales: 3490 },
];
