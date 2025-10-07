import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { DollarSign, Package, TriangleAlert, PackageX } from 'lucide-react';

type StatsCardsProps = {
  stats: {
    totalValue: number;
    totalProducts: number;
    lowStock: number;
    outOfStock: number;
  };
};

export function StatsCards({ stats }: StatsCardsProps) {
  const { totalValue, totalProducts, lowStock, outOfStock } = stats;

  const cardData = [
    {
      title: 'Total Inventory Value',
      value: new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(totalValue),
      icon: DollarSign,
      description: 'Estimated value of all products',
    },
    {
      title: 'Total Products',
      value: totalProducts,
      icon: Package,
      description: 'Total number of unique products',
    },
    {
      title: 'Low in Stock',
      value: lowStock,
      icon: TriangleAlert,
      description: 'Items with quantity below 10',
      className: 'text-yellow-600',
    },
    {
      title: 'Out of Stock',
      value: outOfStock,
      icon: PackageX,
      description: 'Items with zero quantity',
      className: 'text-red-600',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
      {cardData.map((card, index) => (
        <Card key={index} className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{card.title}</CardTitle>
            <card.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${card.className || ''}`}>{card.value}</div>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
