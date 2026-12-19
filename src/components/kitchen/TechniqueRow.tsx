import React from 'react';
import { TechniqueIllustration } from './TechniqueIllustration';

interface Tool {
  id: string;
  emoji: string;
  name: string;
}

interface TechniqueRowProps {
  tool: Tool;
  isCurrentlyUsed?: boolean;
}

export const TechniqueRow: React.FC<TechniqueRowProps> = ({ 
  tool, 
  isCurrentlyUsed = false
}) => {
  return (
    <div 
      className={`flex items-center py-2 px-3 rounded-lg transition-all duration-300 ${
        isCurrentlyUsed 
          ? 'bg-gemini/20 ring-2 ring-gemini/50 scale-[1.02] shadow-md' 
          : ''
      }`}
    >
      <div className="flex items-center gap-2">
        <div className={`transition-transform duration-300 ${isCurrentlyUsed ? 'scale-110' : ''}`}>
          <TechniqueIllustration
            techniqueName={tool.name}
            techniqueId={tool.id}
          />
        </div>
        <span className={`text-xs capitalize transition-all duration-300 ${
          isCurrentlyUsed 
            ? 'text-gemini font-semibold' 
            : 'text-muted-foreground'
        }`}>
          {tool.name}
        </span>
        {isCurrentlyUsed && (
          <span className="inline-flex h-2 w-2 rounded-full bg-gemini animate-pulse" />
        )}
      </div>
    </div>
  );
};
