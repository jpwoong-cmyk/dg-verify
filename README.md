# DG Verify v1.1 · The Document Office

Local-first DGD/AWB versus NOTOC review. No cloud inference. The source is authoritative; this is not regulatory approval or a substitute for human source review.

## Install and deploy
Replace the repository files with the contents of this ZIP (including `.github/workflows/pages.yml`). Commit to `main`. GitHub Actions runs npm install, tests, Vite build and Pages deployment. Confirm the workflow succeeds, then hard-refresh the live page. No document data is included in this source package.

Local development: Node 22, `npm install`, `npm test`, `npm run dev` or `npm run build`.

## Use
1. Upload the DGD/AWB PDFs and original XLS/XLSX NOTOC.
2. Click Check documents. The office displays real intake, extraction, OCR, interpretation, vision/recovery, mapping and comparison events. A courier replays actual handoffs, including returns to intake, without delaying document processing. The live status is separate from the visual replay. Pause motion or enable reduced-motion accessibility if desired.
3. Open visual verification results. The left pane is a read-only worksheet preview retaining original row/column numbers, merged-cell spans where available, and unmodified displayed cell values. Scroll horizontally/vertically; the row number and source-link column are sticky. Use issue filtering or the row-window controls for longer sheets. Select a row or specific cell to view the associated original PDF page, quoted evidence, and field comparison. Zoom or open the full page. Highlights use unique literal PDF text-layer matches only; scanned pages and ambiguous locations have no invented coordinates.
4. Start at the source-completeness panel above the worksheet. Inspect missing declared groups, then ambiguous and unresolved groups, package totals, and unsupported NOTOC rows. Click the original declaration for evidence. The unlinked panel below the worksheet retains all unlinked candidates. Review technical details and source edits in the collapsed detailed comparison panel. The original workbook is never edited. A candidate association is not confirmation. An extracted complete source group without a remaining plausible NOTOC counterpart is flagged as missing contents; confirm shipment identity before correcting. Unresolved extractions and ambiguous associations are not classified as omissions. Confirm every source page and resolve discrepancies before operational use.

## Local AI
Existing Ollama integration retained. Configure `OLLAMA_ORIGINS` for the GitHub Pages origin, `OLLAMA_NO_CLOUD=1`, restart Ollama and allow the browser's local-network permission. GLM-OCR and Gemma are supported as separate specialists; no additional model download is required if already installed. Installed compatible models are routed sequentially. No cloud fallback, automatic model downloads or manual retry button. AI-extracted values remain provisional. Recovery is bounded; scans can remain unresolved.

## Retained v0.9 capabilities
- Actual workbook header aliases for multiline NOTOC fields (NBR of Packages, Net(or Gross) quantity Transp.Ind, ULD ID and POSITION, etc.).
- Separate unmapped-column from blank-cell results. Preserve quantity unit and gross/net designation; numeric class presentation such as 9.0 vs 9 is treated as formatting.
- Candidate mappings use explicit AWB first, then filename AWB as candidate evidence and unique group signatures. Unique stronger candidates outrank weaker candidates; conflicting equally strong candidates remain unresolved. No source AWB is fabricated.
- Visual row/cell overlays and unmatched-source panel. Source document page, evidence, zoom, and literal text-layer highlight.
- Lightweight SVG/CSS office with walking courier, paper handoff, active desk and live stage/file labels. No external visual assets or artificial delays to AI processing.
- AI recovery accepts structured arrays or single objects with entry evidence and normalizes combined quantity/unit strings. Bare UN digits recover only with an explicit matching prefix in extracted text; missing basis remains missing. Prefer valid attempts over incomplete ones, without suppressing group-count conflicts.

## v1.0 changes
- Source-first inventory with one disposition per extracted package group: linked, missing counterpart, ambiguous, or unresolved. Reverse audit lists unsupported NOTOC rows separately. Unique high-strength proposals take priority; competing plausible rows stay ambiguous. Missing AWB is never invented.
- Prominent missing-NOTOC cards above the spreadsheet, with file, page, package count, quantity, unit/basis, overpack reference and stated total where available. Click to inspect the original. The report distinguishes absence of matching contents from confirmed shipment identity.
- Cell value comparison is independent from the association confidence and AI-source review status. Green cells mean extracted values agree conditional on the indicated source link, not operational approval. Overpack annotations are compared separately; UN1845 name variants and harmless numeric formatting are normalized.
- Calculated package/quantity totals grouped by UN/ID, unit and gross/net basis, not inferred AWB. Only numeric comparable entries are included, so partial extractions can make totals incomplete. Not a regulatory verification.
- Exact repeat AI candidates with identical evidence are shown once as unresolved, retaining original alternatives. Native identical groups are never silently deduplicated. Recovery sees the original page and an additional detail crop for scanned pages. A dash in a handwritten quantity is not automatically changed to a decimal.
- Archive robot gathers paper, moves its arms, packs the report and walks toward the results area when processing is complete. Results can be opened immediately; animation does not gate checking. Reduced-motion and pause supported.

## Verification completed in development
35 Node unit tests pass. Fresh extracted coordinates from four supplied digital PDFs and independently read cells from the actual legacy workbook were tested: 16 digital groups, 18 NOTOC rows, 15 content links, exactly one missing counterpart (12371.pdf page 1, 9 × 4.72 KgG, declared 42.48 KgG). Total ID8000 package counts 145 source vs 136 NOTOC; calculated gross difference 42.48 kg. Chromium fixture test exercised missing-card click, original page, totals, row selection, archive delivery, filtering and motion pause. These are parser and UI fixture tests, not live inference or a full application upload test.

## Limitations
Production Vite build requires npm dependencies; live Ollama, scanned handwriting extraction, browser PDF.js and SheetJS end-to-end upload, and runtime resource usage remain unverified. The source-review workflow remains necessary for unresolved pages and missing AWB links. No model downloads required for existing configurations. Worksheet is a read-only HTML reconstruction, not a pixel-identical Excel renderer. Exact highlighting only for unique text-layer matches. Do not treat zero missing entries as clearance when extraction is incomplete. No shipment documents or fixture data are included in the ZIP.

## v1.1 UI-only update
- The existing v1.0 source extraction, model routing, workbook mapping, verification, workstation rendering, and main processing logic are byte-for-byte unchanged.
- Enlarged articulated SVG robots have distinct coffee, phone and dozing idle poses; arrival triggers a one-time jump and surprised face, followed by focused reading, typing or comparison.
- Relaxed is the default pace, with Normal and Fast alternatives. Longer trips take more time. Idle and working poses run independently of inference. The live panel is authoritative; the animation panel replays recorded events and can lag. Adjacent events are combined, and large backlogs are condensed (with a visible count) so the animation does not replay indefinitely. Results are available immediately on completion. Pause motion settles the animation to the current state rather than holding queued events. Reduced-motion preference is respected.
- The archive scene shows sorting, packing, walking with the folder, delivery and a final gesture toward the results. The office scrolls horizontally on narrow screens to preserve character size. All art and motion use local SVG/CSS/JS, with no new models or dependencies.
- Retained 35/35 automated tests passed. Chromium fixture exercised idle props, alert and working expressions, relaxed handover, fast pacing, archive delivery, immediate result availability, missing-entry source click, 4.96 row selection, pause/reset, reduced motion, and narrow-screen horizontal scrolling without page errors. This is a browser fixture, not end-to-end live Ollama validation.
