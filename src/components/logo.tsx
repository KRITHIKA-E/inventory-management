import { Boxes } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Boxes className="h-7 w-7 text-primary" />
      <h1 className="text-xl font-headline font-bold text-foreground">
        E-Commerce Inventory Ace
      </h1>
    </div>
  );
}
