# Star Memory — State model and invariants

Match four decorative motif pairs using native buttons and a move counter. Wrong pair remains until the next selection.

Eight motifs, open indices, matched Set and move counter form the state.

The invariant relevant to this panel is: Wrong pairs remain displayed until next click; matched cards are disabled.

Begin with a fresh document. Reveal first and sixth cards; reset.

Inspect the affected output: One correct pair and one move, then zero. Compare the state after each step to isolate whether the issue is a rejected transition, wrong event, or a rendering defect. The source model lives in `star-memory.js`; source code is a local browser module, not a server/database. Use the visible controls; do not require network traffic. If a local export exists, confirm its content corresponds to the model, not a currently filtered list unless documented.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).


## Native state boundaries

Eight fixed motifs, open indices, matched Set, and moves count. Moves increments only upon second distinct revealed card. Mismatch remains shown until next unmatched activation; matched cards disabled, currently open cards are not. Clicking same first card ignores it; after mismatch new click clears previous open pair then starts another. Reset clears all state without shuffle.

The [pinned native edge fixture](../tests/fixtures/edge-state.json) captures additional source-derived expected states without actual external actions or downloads; browser execution remains separate.
