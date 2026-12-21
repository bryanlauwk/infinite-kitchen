import React from 'react';
import { Order } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { DishIllustration } from './DishIllustration';
import { isFeaturedDish } from '@/data/featured';

interface OrderCardProps {
  order: Order;
  onStart: (orderId: string) => void;
  isDisabled?: boolean;
}

export const OrderCard: React.FC<OrderCardProps> = ({ order, onStart, isDisabled }) => {
  const isActive = order.status === 'active' || order.status === 'cooking';
  const isFeatured = isFeaturedDish(order.id);
  
  return (
    <div 
      className={cn(
        "relative flex flex-col rounded-2xl border border-border bg-card p-3 order-card",
        isActive && "ring-2 ring-processing/50"
      )}
      style={{ contain: 'layout style paint' }}
    >
      {/* Attempt indicator */}
      {order.recookCount && order.recookCount > 0 && (
        <div className="absolute top-2 right-2 z-10 text-[10px] text-muted-foreground bg-background/80 px-1.5 py-0.5 rounded">
          #{order.recookCount + 1}
        </div>
      )}

      {isFeatured && !order.recookCount && (
        <div className="absolute top-2 right-2 z-10 text-[9px] uppercase tracking-wide text-processing bg-background/90 border border-processing/40 px-1.5 py-0.5 rounded">
          this week
        </div>
      )}
      
      {/* Illustration Area */}
      <div className="mb-3">
        <DishIllustration 
          dishName={order.dishName} 
        />
      </div>
      
      {/* Dish Name */}
      <h3 className={cn("font-bold text-sm leading-tight text-center line-clamp-2", isActive ? "mb-1" : "mb-3")}>
        {order.dishName}
      </h3>
      
      {isActive && (
        <p className="mb-3 text-center text-[10px] font-medium text-processing">Cooking</p>
      )}
      
      {/* Action Button */}
      <div className="mt-auto">
        {isActive ? (
          <div className="h-8" /> 
        ) : (
          <Button
            className="w-full btn-summon text-xs h-9"
            onClick={() => onStart(order.id)}
            disabled={isDisabled}
          >
            Start cooking
          </Button>
        )}
      </div>
    </div>
  );
};
