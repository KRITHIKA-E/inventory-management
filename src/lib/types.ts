export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  status: 'In-stock' | 'Low-stock' | 'Out-of-stock';
  imageUrl: string;
  imageHint: string;
};

export type Sale = {
  date: string;
  sales: number;
};
