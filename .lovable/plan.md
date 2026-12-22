# Small dish-search improvement

Add one **Clear filters** button beneath “No dishes match those filters.” The current empty-result message offers no reset action.

## Scope
- Show the button only when dishes are available but the current search and level filter match none.
- Clicking it clears the search and restores **All levels**, bringing available dishes back into view.
- Keep the existing empty-catalog message unchanged.
- Leave cooking, progress, illustrations and all other controls unchanged. Add no AI calls or new dependencies.

## Technical details
- Update only the empty-result area in `src/components/kitchen/OrderQueue.tsx`, using the existing button style.
- Reset `searchQuery` to an empty string and `selectedDifficulty` to `all`.

## Verification
- Check an unmatched search shows the button and clicking it restores dishes and both filter values.
- Check matching results do not show the button.
- Check keyboard activation and phone layout.
- Confirm the latest app checks pass.

This deliberately limits the work to one small change; no specific credit saving is guaranteed.
