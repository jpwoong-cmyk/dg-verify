# DG Verify v0.1
Prototype only. Never use as a substitute for trained DG acceptance or loading checks. No regulatory verification.

## GitHub Pages
Create a repository (public if using free Pages, subject to GitHub terms). Upload all files including hidden `.github/workflows/pages.yml` to the repository root on `main`. If browser upload omits hidden folders, create that workflow file manually using its contents. Settings > Pages > Build and deployment > Source > GitHub Actions. Actions > Deploy GitHub Pages > Run workflow. Open the resulting Pages URL. Do not upload shipment documents to GitHub.

## Local Ollama on Windows
Install from https://ollama.com/download/windows with device owner and employer permission. In PowerShell run `ollama pull qwen3-vl:8b` (candidate only; choose a smaller compatible vision model if memory is insufficient). Set the allowed origin to the exact Pages origin, not the repository path:

```powershell
[Environment]::SetEnvironmentVariable('OLLAMA_ORIGINS','https://YOUR-USERNAME.github.io','User')
```
Quit Ollama completely from the system tray and restart it. Keep the default loopback binding; never expose port 11434 to the network. Open Pages in a supported browser, allow local network access if prompted, and test connection. Browser or company policy may block it. Do not disable browser protections. Local fallback for development: `npm install`, `npm run dev` with Node 22; use the displayed localhost origin in Ollama configuration if needed.

## Usage and limitations
Select workbook, sheet and header row, map columns manually. Upload PDFs, extract, expand every page and review/edit JSON. Use null for unknowns. Check quantity scope, gross/net, separate overpacks, omissions and multi-page continuations. Confirm review and compare. Combined quantity/unit cells are not automatically split; map carefully and manually reconcile. Duplicate AWB/UN entries require manual reconciliation. No independent OCR engine in this version: rendered page images and PDF text are passed to the local vision model. No automatic regulatory lookup. No cloud fallback. No report is an approval. The application has no intentional document upload to external servers; review dependencies, hosting updates and browser network activity before using real data. Use synthetic fixtures first. Dependency installation and full browser/Ollama integration have not been tested in the authoring environment. Model download and initial website load require internet. Review GitHub Pages usage terms and obtain workplace approval. 
