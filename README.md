# DG Verify v0.9 · Visual Intelligence Workstation

Local-first DGD/AWB versus NOTOC review. No cloud inference. The source is authoritative; this is not regulatory approval or a substitute for human source review.

## Install and deploy
Replace the repository files with the contents of this ZIP (including `.github/workflows/pages.yml`). Commit to `main`. GitHub Actions runs npm install, tests, Vite build and Pages deployment. Confirm the workflow succeeds, then hard-refresh the live page. No document data is included in this source package.

Local development: Node 22, `npm install`, `npm test`, `npm run dev` or `npm run build`.

## Use
1. Upload the DGD/AWB PDFs and original XLS/XLSX NOTOC.
2. Click Check documents. The office displays real intake, extraction, OCR, interpretation, vision/recovery, mapping and comparison events. A courier replays actual handoffs, including returns to intake, without delaying document processing. The live status is separate from the visual replay. Pause motion or enable reduced-motion accessibility if desired.
3. Open visual verification results. The left pane is a read-only worksheet preview retaining original row/column numbers, merged-cell spans where available, and unmodified displayed cell values. Scroll horizontally/vertically; the row number and source-link column are sticky. Use issue filtering or the row-window controls for longer sheets. Select a row or specific cell to view the associated original PDF page, quoted evidence, and field comparison. Zoom or open the full page. Highlights use unique literal PDF text-layer matches only; scanned pages and ambiguous locations have no invented coordinates.
4. Check the unlinked source entries and empty pages below the worksheet, and the unlinked NOTOC rows in the sheet. Review technical details and source edits in the collapsed detailed comparison panel. The original workbook is never edited. A candidate association is not confirmation. Do not treat unresolved or unlinked entries as proof that a shipment is missing. Confirm every source page and resolve discrepancies before operational use.

## Local AI
Existing Ollama integration retained. Configure `OLLAMA_ORIGINS` for the GitHub Pages origin, `OLLAMA_NO_CLOUD=1`, restart Ollama and allow the browser's local-network permission. GLM-OCR and Gemma are supported as separate specialists; no additional model download is required if already installed. Installed compatible models are routed sequentially. No cloud fallback, automatic model downloads or manual retry button. AI-extracted values remain provisional. Recovery is bounded; scans can remain unresolved.

## v0.9 changes
- Actual workbook header aliases for multiline NOTOC fields (NBR of Packages, Net(or Gross) quantity Transp.Ind, ULD ID and POSITION, etc.).
- Separate unmapped-column from blank-cell results. Preserve quantity unit and gross/net designation; numeric class presentation such as 9.0 vs 9 is treated as formatting.
- Candidate mappings use explicit AWB first, then filename AWB as candidate evidence and unique group signatures. Unique stronger candidates outrank weaker candidates; conflicting equally strong candidates remain unresolved. No source AWB is fabricated.
- Visual row/cell overlays and unmatched-source panel. Source document page, evidence, zoom, and literal text-layer highlight.
- Lightweight SVG/CSS office with walking courier, paper handoff, active desk and live stage/file labels. No external visual assets or artificial delays to AI processing.
- AI recovery accepts structured arrays or single objects with entry evidence and normalizes combined quantity/unit strings. Bare UN digits recover only with an explicit matching prefix in extracted text; missing basis remains missing. Prefer valid attempts over incomplete ones, without suppressing group-count conflicts.

## Verification completed in development
27 Node unit tests pass; JavaScript syntax checks pass. Independent regression using cell values read from the supplied legacy XLS and coordinates extracted from four digital PDFs: 18 NOTOC DG rows detected, 16 native source groups extracted, 15 provisional links, one unlinked source group. Chromium fixture test exercised the actual UI modules with the extracted data and original page images: row 35 opens 12355.pdf, correct quantity evidence appears, unlinked entry is visible, filter and pause work. This is not a full Vite/SheetJS/PDF.js/Ollama integration test.

## Limitations
Npm access was unavailable in the development environment, so the production Vite build could not be run here. Actual live Ollama inference on the three scanned documents, handwriting extraction, browser PDF.js and SheetJS end-to-end upload, and runtime resource consumption remain unverified. Preview uses a read-only HTML reconstruction, not pixel-identical Excel rendering; complex formatting, charts, formulas and sheet objects are not reproduced. Exact field highlighting is only available when a unique literal text item is found. Automatic mappings remain candidates when shipment identity is not independently supported. Review the full originals before operational use.
