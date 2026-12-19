import React, { useEffect, useRef } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { tools } from '@/data/tools';
import { TechniqueRow } from './TechniqueRow';
import { useKitchen } from '@/context/KitchenContext';

// Group tools by category for display
const categoryLabels: Record<string, string> = {
  heat: 'Heat',
  cut: 'Cut',
  mix: 'Mix',
  prepare: 'Prepare',
  temperature: 'Temperature',
  transform: 'Transform',
  finish: 'Finish',
};

export const TechniquesPanel: React.FC = () => {
  const { activeTechnique } = useKitchen();
  const techniqueRefs = useRef<Map<string, HTMLDivElement>>(new Map());
  
  // Scroll to active technique when it changes
  useEffect(() => {
    if (activeTechnique) {
      // Normalize the technique name for matching
      const normalizedTechnique = activeTechnique.toLowerCase().replace(/[-\s]/g, '_');
      const element = techniqueRefs.current.get(normalizedTechnique);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [activeTechnique]);
  
  // Get unique categories in order
  const categories = ['heat', 'cut', 'mix', 'prepare', 'temperature', 'transform', 'finish'];
  
  // Group tools by category
  const groupedTools = categories.reduce((acc, category) => {
    acc[category] = tools.filter(t => t.category === category);
    return acc;
  }, {} as Record<string, typeof tools>);
  
  return (
    <div className="border border-border rounded-2xl p-4 bg-card card-elevated h-full flex flex-col">
      <div className="mb-3 flex-shrink-0">
        <h2 className="font-bold text-lg">Cooking Methods</h2>
        <p className="text-xs text-muted-foreground">
          The chefs choose methods. Follow what they use here.
        </p>
      </div>
      
      <ScrollArea className="flex-1 min-h-0">
        <div className="space-y-4 pr-2">
          {categories.map(category => {
            const categoryTools = groupedTools[category];
            if (!categoryTools || categoryTools.length === 0) return null;
            
            return (
              <div key={category}>
                <h3 className="text-[10px] font-semibold uppercase tracking-widest mb-1 text-muted-foreground px-3">
                  {categoryLabels[category]}
                </h3>
                <div className="space-y-0.5">
                  {categoryTools.map(tool => {
                    const normalizedActive = activeTechnique?.toLowerCase().replace(/[-\s]/g, '_');
                    const isCurrentlyActive = normalizedActive === tool.id;
                    
                    return (
                      <div
                        key={tool.id}
                        ref={(el) => {
                          if (el) techniqueRefs.current.set(tool.id, el);
                        }}
                      >
                        <TechniqueRow
                          tool={tool}
                          isCurrentlyUsed={isCurrentlyActive}
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
};
