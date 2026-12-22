import React, { useState } from 'react';
import { useKitchen } from '@/context/KitchenContext';
import { OrderCard } from './OrderCard';
import { ActiveOrderProgress } from './ActiveOrderProgress';
import { ScrollArea } from '@/components/ui/scroll-area';
import { OrderDifficulty } from '@/lib/types';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

interface OrderQueueProps {
  onStartOrder: (orderId: string) => void;
  isCooking: boolean;
}

const difficultyOrder: OrderDifficulty[] = ['beginner', 'easy', 'intermediate', 'hard', 'expert', 'legendary'];

const difficultyLabels: Record<OrderDifficulty, string> = {
  beginner: 'Beginner',
  easy: 'Easy',
  intermediate: 'Intermediate',
  hard: 'Hard',
  expert: 'Expert',
  legendary: 'Legendary',
};

export const OrderQueue: React.FC<OrderQueueProps> = ({ onStartOrder, isCooking }) => {
  const { orders, cookingState, cookingProgress } = useKitchen();
  const [selectedDifficulty, setSelectedDifficulty] = useState<OrderDifficulty | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter to show only active/pending orders
  const pendingOrders = orders.filter(o => 
    o.status === 'not_started' || o.status === 'active' || o.status === 'cooking'
  );
  
  // Apply filters
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredOrders = pendingOrders.filter(order => {
    const matchesDifficulty = selectedDifficulty === 'all' || order.difficulty === selectedDifficulty;
    const matchesSearch = !normalizedQuery ||
      order.dishName.toLowerCase().includes(normalizedQuery) ||
      order.id.toLowerCase().includes(normalizedQuery) ||
      order.difficulty.toLowerCase().includes(normalizedQuery);

    return matchesDifficulty && matchesSearch;
  });
  
  // Group filtered orders by difficulty (for 'all' view)
  const groupedOrders = difficultyOrder.reduce((acc, difficulty) => {
    acc[difficulty] = filteredOrders.filter(o => o.difficulty === difficulty);
    return acc;
  }, {} as Record<OrderDifficulty, typeof filteredOrders>);
  
  return (
    <div className="border border-border rounded-2xl p-4 bg-card card-elevated flex flex-col" style={{ height: '600px' }}>
      <div className="flex flex-col gap-3 mb-4 flex-shrink-0">
        <h2 className="font-bold text-lg">Dish Orders</h2>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_150px] gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search dishes"
              aria-label="Search dishes"
              className="h-8 rounded-xl pl-8 text-xs"
            />
          </div>
          <Select 
            value={selectedDifficulty} 
            onValueChange={(value) => setSelectedDifficulty(value as OrderDifficulty | 'all')}
          >
            <SelectTrigger className="h-8 text-xs rounded-xl" aria-label="Filter by level">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border z-50">
              <SelectItem value="all">All levels</SelectItem>
              {difficultyOrder.map(difficulty => (
                <SelectItem key={difficulty} value={difficulty}>
                  {difficultyLabels[difficulty]}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      {cookingState.isActive && cookingState.currentOrder && cookingProgress && (
        <ActiveOrderProgress order={cookingState.currentOrder} progress={cookingProgress} />
      )}

      <ScrollArea className="flex-1 min-h-0" style={{ contain: 'strict' }}>
        <div className="space-y-6 pr-2" style={{ contain: 'layout style' }}>
          {selectedDifficulty === 'all' ? (
            // Grouped view for "All Dishes"
            difficultyOrder.map(difficulty => {
              const difficultyOrders = groupedOrders[difficulty];
              if (!difficultyOrders || difficultyOrders.length === 0) return null;
              
              return (
                <div key={difficulty}>
                  <h3 className="text-[10px] font-semibold uppercase tracking-widest mb-3 text-muted-foreground flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{
                      backgroundColor: `hsl(var(--${difficulty}))`
                    }} />
                    {difficultyLabels[difficulty]}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {difficultyOrders.map(order => (
                      <OrderCard
                        key={order.id}
                        order={order}
                        onStart={onStartOrder}
                        isDisabled={isCooking}
                      />
                    ))}
                  </div>
                </div>
              );
            })
          ) : (
            // Flat grid view for specific difficulty filter
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {filteredOrders.map(order => (
                <OrderCard
                  key={order.id}
                  order={order}
                  onStart={onStartOrder}
                  isDisabled={isCooking}
                />
              ))}
            </div>
          )}
          
          {pendingOrders.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm italic">
              No dish orders available.
            </div>
          )}
          {pendingOrders.length > 0 && filteredOrders.length === 0 && (
            <div className="text-center py-8 text-muted-foreground text-sm">
              <p className="italic">No dishes match those filters.</p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="mt-3 text-xs"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedDifficulty('all');
                }}
              >
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  );
};
