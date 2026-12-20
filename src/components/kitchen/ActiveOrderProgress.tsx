import React from 'react';
import { CookingProgress, Order } from '@/lib/types';
import { cn } from '@/lib/utils';

const agentNames = { chef: 'Head Chef', sous: 'Sous Chef', expeditor: 'Pass Chef' };
const phases = ['planning', 'cooking', 'checking'] as const;
const phaseNames = { planning: 'Planning', cooking: 'Cooking', checking: 'Checking' };

export const ActiveOrderProgress: React.FC<{ order: Order; progress: CookingProgress }> = ({ order, progress }) => (
  <section aria-label="Active order progress" className="mb-4 flex-shrink-0 rounded-xl border border-processing/40 bg-processing/5 p-3">
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground">In the kitchen</p>
        <h3 className="mt-1 text-sm font-bold break-words">{order.dishName}</h3>
      </div>
      <span className="shrink-0 border border-processing/30 bg-background px-2 py-1 text-xs text-processing">Step {progress.step}</span>
    </div>
    <div role="status" aria-live="polite" aria-atomic="true" className="mt-3">
      <p className="flex items-center gap-2 text-xs font-bold text-processing">
        <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-processing animate-pulse motion-reduce:animate-none" />
        {agentNames[progress.agent]} · {phaseNames[progress.phase]}
      </p>
      <p className="mt-1 text-xs leading-relaxed break-words text-muted-foreground">{progress.detail}</p>
    </div>
    <ol aria-label="Cooking phases" className="mt-3 grid grid-cols-3 gap-2 text-[10px]">
      {phases.map(phase => (
        <li key={phase} aria-current={phase === progress.phase ? 'step' : undefined} className={cn('border-t-2 pt-1.5', phase === progress.phase ? 'border-processing text-processing font-bold' : 'border-border text-muted-foreground')}>
          {phaseNames[phase]}
        </li>
      ))}
    </ol>
  </section>
);