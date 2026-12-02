# Ènvoque Tenant Handbook: interactive microsite

An interactive digital version of the Ènvoque Tenant Handbook, "Your Leasing Journey Reimagined" (24 A4 portrait pages, printed as 11 spreads plus single cover and back). It follows the print layout exactly. Built on the shared Ènvoque brochure framework (same engine as `envoque-brochures` and `envoque-landlord-handbook`).

**Status: Stage 1 (faithful replica) for proofing. The full journey microsite is the next build.**

## How it works
- Each printed spread is a fixed-ratio stage (2 x 595.28 x 841.89 pt). Copy is real HTML (selectable, searchable, screen-reader friendly) positioned by percentage from measured PDF geometry (`data/layout_measured.json`, 484 lines).
- Artwork per spread is a text-free render of the original PDF (`assets/img/pNN.jpg`). Phones use per-page halves (`pNN_L.jpg`, `pNN_R.jpg`).
- The engine reads page size from `data/<slug>.meta.json`.
- Desktop shows two-page spreads. Phones show one A4 page per card, stacked (24 cards, matching the 24 printed pages).

## Fidelity (measured against the print PDF)
- Desktop: 426 text lines, mean ink-width error 0.26%, median 0.13%, no line more than 2.8% out, max x drift 1.7 pt.
- Letter-spacing is calibrated per line inside the browser (`tools/calibrate.py`), so shaped widths match the book rather than relying on font advance tables.

## Fonts
Web-format woff2 only (Ènvoque holds the web licences). Stand-ins, flagged:
- IvyPresto Headline Thin (upright) is not in the font library: Light is used.

## Local preview
`python3 -m http.server 8790` in this folder, then open http://localhost:8790/

## Rebuild
`tools/extract.py` (geometry), `tools/art.py` (text-free art), `tools/build_spreads.py`, `tools/calibrate.py`. Run from a folder containing `src/tenant.pdf`.

## Source
`The Tenant Handbook_Flipbook_Ènvoque.pdf`.
