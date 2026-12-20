# DG Verify v0.3

Upload all files including `.github/workflows/pages.yml` to the repository root. Settings > Pages > GitHub Actions. Run the workflow. It compiles an unsigned Windows x64 EXE with the actual GitHub Pages URL embedded, then builds the site. No EXE is included in this source ZIP. Only standard HTTPS github.io deployments are supported.

On the portal click Install Local AI, open the downloaded EXE, approve setup and any official Ollama installer prompts. No manual commands or URL entry. The installer checks the official installer signature, configures user-level loopback and origin settings, restarts Ollama, creates a desktop shortcut and a per-user Startup shortcut. It replaces existing OLLAMA_HOST and OLLAMA_ORIGINS settings; do not use on a shared or separately configured Ollama installation without IT approval. GitHub Pages origins are shared across all repositories under the same account. Use a dedicated account/origin if needed. Do not expose port 11434 publicly.

On returning, allow local network access if the browser requests it. Choose a model and Set up selected model once. The portal remembers the selection and detects Ollama on load, focus and retries when unavailable. Startup helper attempts to start Ollama at Windows sign-in if not responding. Browser cannot start Windows processes directly. If blocked, rerun installer or contact IT. Installer is console-based and unsigned; do not bypass security policies. To remove startup helper delete DG Verify Local AI shortcut from user Startup and DGVerify folder in LocalAppData; restore prior Ollama settings manually if needed.

Validation: Windows x64 cross compilation and existing comparison unit tests only. Actual Windows installation, reboot, browser permission, dependency build and DG accuracy require testing. No operational approval. Use synthetic documents first.

## Earlier prototype notes
# DG Verify v0.2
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

## v0.2 guided setup
Extract the ZIP locally. On the target Windows PC, double-click windows-setup/Setup-DG-Verify.cmd with IT permission. Paste the deployed Pages URL and approve installation. The launcher checks the installer signature, sets the exact origin and loopback binding, restarts Ollama (interrupts existing Ollama jobs), and creates a desktop shortcut. It does not bypass script policy; if blocked, ask IT. The GitHub Pages origin is shared by all repositories under the same username, so use a dedicated trusted account. The launcher is unsigned and has not been tested on Windows. It is a guided script, not a compiled GUI installer. Persistence after reboot must be tested; rerun setup if needed. In the website choose a vision model and click Set up selected model. Download progress is per layer, not total. A synthetic image smoke test checks basic vision functionality, not DG accuracy. Models require internet for initial download. No cloud inference fallback.
