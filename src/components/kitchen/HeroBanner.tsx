import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp } from 'lucide-react';

const TUTORIAL_KEY = 'infinite-kitchen-first-run-dismissed';

export const HeroBanner: React.FC = () => {
  const [showHint, setShowHint] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(TUTORIAL_KEY) !== 'true';
  });

  const toggleHint = () => {
    setShowHint(!showHint);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(TUTORIAL_KEY, String(showHint));
    }
  };

  return (
    <section aria-label="Kitchen introduction" className="mx-3 my-3 border-y border-border bg-hero px-4 py-3 sm:mx-6 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="text-lg font-bold text-hero-foreground">An AI kitchen you can watch.</h2>
          <p className="mt-1 text-xs text-hero-foreground/80">
            Choose a dish. Three AI chefs prepare it while you follow along—no cooking skills needed.
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 gap-2 text-xs text-hero-foreground"
          onClick={toggleHint}
          aria-expanded={showHint}
          aria-controls="kitchen-quick-guide"
        >
          {showHint ? 'Hide guide' : 'How it works'}
          {showHint ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </Button>
      </div>
      {showHint && (
        <ol id="kitchen-quick-guide" aria-label="How the kitchen works" className="mt-3 grid gap-3 border border-border bg-background/60 p-3 sm:grid-cols-3">
          <li className="flex gap-3">
            <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">01</span>
            <div>
              <h3 className="text-xs font-bold">Choose a dish</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">Pick a Beginner dish below and press Start cooking.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">02</span>
            <div>
              <h3 className="text-xs font-bold">Watch the chefs</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">The Head Chef plans; the Sous Chef cooks. Follow each step and the highlighted ingredients and methods.</p>
            </div>
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">03</span>
            <div>
              <h3 className="text-xs font-bold">See what’s served</h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">The Pass Chef checks the dish. Find the result in Dish History and discoveries in the Pantry.</p>
            </div>
          </li>
        </ol>
      )}
    </section>
  );
};
