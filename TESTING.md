# Testing notes
Automated checks run on 24 December 2026 against a local server.

| Check | Result |
|---|---|
| Horizontal overflow at 360, 768 and 1280 px, 5 pages | None found |
| Chrome: menu, Escape to close, filters, search, empty state, reset, theme, hero search | Pass |
| Firefox 155: page load, retrieval filter, script errors | Pass, no errors |
| Contact form: empty, invalid email, valid | Field errors shown, text kept, never claims a message was sent |
| Case study with an unknown id | Shows a helpful not-found message |
| axe-core on home, case study and credits, light and dark, 1280 and 360 px | 0 violations |
| Internal links and in-page anchors on the home page | None broken |
| Data transferred on first load | About 162 kB, uncompressed |
| Opened directly from disk (`file://`) | Works |

## Not tested yet
- Safari, and real phones or tablets
- A screen reader (axe finds only part of accessibility problems)
- Lighthouse on the published URL
- External links, which were not checked automatically
- The connected form mode, since no endpoint is set
