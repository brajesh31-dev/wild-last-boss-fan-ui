# Librarian Roll — Failure isolation

Toggle imaginary librarians through present/late/absent states and compute separate counts.

**Unexpected result**: Aster is Present, Mira Late; exported second record reflects Late. is the concrete reproduction target. Start from a fresh standalone document and repeat: Activate Aster once, Mira twice; export the roll.

If the result differs, compare the DOM selectors and initial choices in [the contract](../component.json) with the actual document; verify the event reached the proper input. A third activation would cycle Late back to Absent.

Check rejected operations separately from successful edits. A model that remains unchanged after intentional rejection is expected, not a failure. If images are missing, check relative asset paths and whether the edition is illustrated WebP or historical neutral SVG. If styles do not load, keep the CSS adjacent to index.html. Supply viewport, exact steps and sample-only feedback when filing a report; avoid real personal information.

See [usage](../USAGE.md), [API](../API.md), and [standalone demo](../index.html).

### Additional state diagnosis

Five fixed fictional named records cycle Absent→Present→Late→Absent. Reset sets all Absent; explicit local JSON export handler includes records and state, not executed. Held source-only due fixed named franchise runtime. No actual attendance, student/personal records or communication. Generated buttons name state, redraw restores focus by index; fixture uses positional selector, text counts only. [Edge fixture](../tests/edge-state.json). Held source-only in new strict v0.2.0 due named franchise runtime and/or fixed CSS illustration coupling. Historical -code v0.1.0 archive/package remains preserved, no new coordinate or public npm submission.
