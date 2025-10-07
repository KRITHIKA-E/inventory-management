import { StatsCards } from '@/components/dashboard/stats-cards';
import { SalesChart } from '@/components/dashboard/sales-chart';
import { ProductsTable } from '@/components/dashboard/products-table';
import { MOCK_PRODUCTS, MOCK_SALES_DATA } from '@/lib/mock-data';

export default function DashboardPage() {
  const totalValue = MOCK_PRODUCTS.reduce((sum, product) => sum + product.price * product.quantity, 0);
  const lowStockCount = MOCK_PRODUCTS.filter(p => p.status === 'Low-stock').length;
  const outOfStockCount = MOCK_PRODUCTS.filter(p => p.status === 'Out-of-stock').length;
  
  const stats = {
    totalValue,
    totalProducts: MOCK_PRODUCTS.length,
    lowStock: lowStockCount,
    outOfStock: outOfStockCount,
  };

  return (
    <div className="flex flex-col gap-4 md:gap-8">
      <StatsCards stats={stats} />
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <SalesChart data={MOCK_SALES_DATA} />
        <ProductsTable products={MOCK_PRODUCTS.slice(0, 5)} />
      </div>
    </div>
  );
}
