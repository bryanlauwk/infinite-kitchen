# Fix "AI Gateway error: 400" during cooking

## What is happening

Every dish fails right after its first cooking step. The Head Chef's first turn works, but the second turn is refused before any AI model is reached.

Confirmed from the cooking function's logs and code:

- The log shows the refusal reason: `The request body cannot be served for this model: message role: function` (`provider_called: false`).
- After each step, the app records the Sous Chef's result in the conversation as a message with the role `function` (`src/hooks/useCookingLoop.ts`, around line 383).
- The cooking function forwards that role unchanged to the AI service (`supabase/functions/cooking-agent/index.ts`, around line 520), which no longer accepts it.

This is not related to the interface clean-up from the previous change; that work did not touch the cooking logic.

## Fix

1. In the cooking function, normalise the conversation before it is sent:
   - Step results (role `function`) become ordinary `user` messages worded as `Result of <method>: <result text>`, so the Head Chef still sees what each step produced and the new ingredient ID.
   - Only `user` and `assistant` roles are accepted from the browser; anything else, including `system`, is treated as a step result or dropped, so a visitor cannot inject instructions as the system.
   - Neighbouring messages with the same role are merged, so the "result" message and the "Continue cooking" prompt arrive as one turn.
2. In the app's cooking loop, record step results with the `user` role in the same wording, and remove `function` from the allowed message roles, so the browser and the function agree.
3. Redeploy the cooking function.

The model, the prompts, the tools, the rate limits and the retry behaviour stay exactly as they are.

## Checks

- A small test for the normalising helper: a `function` result becomes a `user` message that keeps the method name and ingredient ID, a `system` message from the browser never reaches the AI as `system`, and same-role neighbours are merged.
- Call the deployed cooking function with a history that contains a step result and confirm it answers normally instead of 400.
- Run one real Beginner dish in the preview from start to "Dish served" and confirm it appears in Dish History. This uses one of the three cooking sessions allowed per hour.
- Read the cooking function's logs afterwards to confirm no new 400 entries.

## Technical details

- New pure helper `supabase/functions/cooking-agent/messages.ts` exporting `normalizeHistory(history)`; `index.ts` uses it when building `messages`. It has no Deno-specific imports, so the Vitest test in `src/test/` can import it directly.
- `src/lib/types.ts`: `ConversationMessage.role` becomes `'user' | 'assistant'`; the optional `name` field is no longer sent.
- `src/hooks/useCookingLoop.ts`: the two `role: 'function'` pushes change to `role: 'user'` with the `Result of <method>: ...` content.
- The existing direct call to the AI service is kept as is; only the message list changes.

## Optional ideas

- Move the three chef functions from direct calls to the AI Gateway library, which gives clearer error types than a bare status code.
- Show a calmer message than "AI Gateway error: 400" when the AI service refuses a request.
