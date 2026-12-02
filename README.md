# THE BEAUTIFUL GAME

An interactive 3D storytelling website built with HTML, CSS, JavaScript, local JSON data, and Google's `<model-viewer>`. Designed as a four-chapter digital exhibition tracing football through **Origins**, **Preparation**, **The Moment**, and **The Future**.

---

## Project Structure

```text
THE-BEAUTIFUL-GAME/
├── index.html                    # Main single-page 4-chapter 3D exhibition
├── css/
│   └── style.css                 # Design tokens, 12/8/4-col grid, chapter lighting & responsive UI
├── js/
│   ├── main.js                   # JSON content loader, nav, scroll progress, reveals & hotspots
│   └── model-viewer.js           # <model-viewer> progress, error fallbacks, reset & orbit helpers
├── data/
│   └── content.json              # Local JSON data for chapter text, Origins models, Boot hotspots & Feedback
├── assets/
│   ├── models/
│   │   ├── vintage-football.glb  # Ch. 01 generated leather ball (14.63 MB)
│   │   ├── antique_leather_footb.glb # Hero vintage leather ball
│   │   ├── scanned-football.glb  # Ch. 01 & Ch. 03 Scaniverse real football (0.52 MB)
│   │   ├── futuristic-boot.glb   # Ch. 02 futuristic boot with 3 hotspots (12.41 MB)
│   │   └── futuristic-trophy.glb # Ch. 04 metallic silver & gold trophy (11.51 MB)
│   └── images/
│       ├── vintage-ball-reference.png
│       └── trophy-stadium-reference.png
├── documentation/
│   ├── design-system.md
│   └── feedback.md
└── README.md
```

---

## How to Run Locally

> **Important:** Because browsers block `<model-viewer>` from loading `.glb` files directly via `file://`, you must open the site through a local HTTP server (or deploy it).

### Option 1 — VS Code Live Server (Easiest)
1. Open the `The Beautiful Game` folder in VS Code.
2. Install the **Live Server** extension (Ritwick Dey) if not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.

### Option 2 — Command Line (Any HTTP Server)
If you have Node.js or Python installed:
```bash
npx serve .
# or
python -m http.server 8000
```
Then visit `http://localhost:8000`.

---

## How to Edit Text

All editable copy, chapter text, hotspot descriptions, and feedback questions are centralized in **`data/content.json`** (and also marked with `<!-- EDITABLE SECTION: ... -->` comments inside `index.html`).

1. Open `data/content.json`.
2. Change any text under `"project"`, `"chapters"`, `"bootHotspots"`, or `"feedbackQuestions"`.
3. Save the file and reload your Live Server / browser tab.

---

## How to Replace or Add 3D Models with `<model-viewer>`

1. Place your `.glb` (or `.gltf`) file inside `assets/models/`.
2. Open [https://modelviewer.dev/editor/](https://modelviewer.dev/editor/), drag in your `.glb` file, adjust camera angle/lighting, and optionally click **Add Hotspot** to generate hotspot coordinates.
3. Update or add a `<model-viewer>` element in `index.html` (pointing `src` to `assets/models/your-model.glb`) or update `data/content.json` for the Origins switcher.
4. Adjust `camera-orbit`, `camera-target`, and `field-of-view` if the new model has a different size or orientation.

---

## How to Deploy (GitHub Pages or Netlify)

### Option A — Netlify Drop (Fastest)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
2. Drag and drop the entire `The Beautiful Game` folder onto the upload area.
3. Netlify publishes the site immediately and provides a live HTTPS URL.
4. Verify in your browser that all four 3D models load and hotspots/navigation work.

### Option B — GitHub Pages
1. Push the contents of `The Beautiful Game` to a GitHub repository (make sure `index.html` is at the repository root, and confirm `.gitattributes` / Git LFS isn't blocking `.glb` files—all `.glb` files are under 15 MB so standard Git handles them directly).
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
4. Wait 1–2 minutes for GitHub Pages to publish, then open the live URL and test all four chapters on desktop and mobile.
