import React from 'react';
import { useAgents } from '@/context/AgentContext';
import { useKitchen } from '@/context/KitchenContext';
import { AgentType } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ChefAvatar } from './ChefAvatar';

const chefProfiles: Record<AgentType, {
  title: string;
  role: string;
  gradientClass: string;
}> = {
  chef: {
    title: 'Head Chef',
    role: 'Plans the dish and runs the cooking steps.',
    gradientClass: 'agent-gradient-alchemist',
  },
  sous: {
    title: 'Sous Chef',
    role: 'Prepares ingredients and handles each cooking method.',
    gradientClass: 'agent-gradient-transmuter',
  },
  expeditor: {
    title: 'Pass Chef',
    role: 'Checks the finished dish before it is served.',
    gradientClass: 'agent-gradient-oracle',
  },
};

const agentOrder: AgentType[] = ['chef', 'sous', 'expeditor'];

export const ChefsSection: React.FC = () => {
  const { agents } = useAgents();
  const { cookingState } = useKitchen();
  const isSummoning = cookingState.isActive;

  return (
    <div className="border border-border rounded-2xl p-4 bg-card card-elevated h-full flex flex-col">
      <h2 className="mb-3 font-bold text-lg">Chefs on Duty</h2>
      <div className="flex-1 flex flex-col gap-2">
        {agentOrder.map(type => {
          const agent = agents[type];
          const profile = chefProfiles[type];
          const isActive = agent.status === 'thinking' || agent.status === 'acting';

          return (
            <div
              key={type}
              className={cn(
                "flex items-center gap-3 p-2 rounded-xl border transition-all",
                profile.gradientClass,
                isSummoning && "shadow-processing/20",
                isActive && "ring-2 ring-processing/40"
              )}
            >
              <div className="relative flex-shrink-0">
                <ChefAvatar agentType={type} isActive={isActive} isSummoning={isSummoning} className="w-10 h-10" />
                {isActive && (
                  <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-processing rounded-full animate-pulse border-2 border-background" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium">{profile.title}</span>
                {isActive && agent.currentThinking ? (
                  <p className="text-[10px] text-processing truncate">{agent.currentThinking}</p>
                ) : (
                  <p className="text-[10px] text-muted-foreground">{profile.role}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
