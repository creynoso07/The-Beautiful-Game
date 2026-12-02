# Process Documentation — THE BEAUTIFUL GAME

**Author:** Christopher Reynoso Navarro  
**Course:** MMDD 226 — Advanced Multimedia Technology (Assignment 2, Stage 2)  
**Interactive Docs Page:** `documentation.html`

---

## 1. Concept Overview
**The Beautiful Game** is an interactive 3D storytelling exhibition exploring why football is more than a sport—it is history, preparation, shared emotion, and future ambition. Inspired by **Bill Buxton's** interaction design principles, the site places the visitor in control of four chronological chapters where 3D objects carry the narrative rather than serving as passive decoration:

1. **Chapter 01 — Origins:** Warm bronze/gold museum atmosphere featuring both the generated vintage leather football and the real photogrammetry-scanned football.
2. **Chapter 02 — Preparation:** Cool metallic navy atmosphere presenting the futuristic boot with three surface hotspots (`MATERIALS`, `SOLEPLATE`, `INNOVATION`) framed clearly as creative concepts.
3. **Chapter 03 — The Moment:** Emotional match-night stadium lighting with CSS floodlight beams, an atmospheric match-clock (`00:00`–`90:00`), and the scanned real football.
4. **Chapter 04 — The Future:** High-contrast spotlight presentation of the metallic silver and gold futuristic trophy, ending with *"THE GAME NEVER STOPS EVOLVING."*

---

## 2. 3D Asset Pipeline & Optimization
All four models remain faithful to the original geometry and textures created in Stage 1:

| Website File | Original Source | Preparation & Optimization |
|---|---|---|
| `assets/models/vintage-football.glb` | `antique_leather_footb.glb` (44.74 MB) | Preserved full geometry and all 3 PBR maps (`baseColor`, `metallicRoughness`, `normal`); resized embedded JPEG textures to reduce file size to **14.63 MB**. |
| `assets/models/scanned-football.glb` | `Scaniverse_2026_11_20_215525.obj` + 8K `.jpg` | Converted `.obj` to `.glb`, computed smooth area-weighted normals, grounded `Y=0`, scaled to match exhibition framing, and downscaled 8192×8192 texture to 2048×2048 (**0.52 MB**). |
| `assets/models/futuristic-boot.glb` | `football-boot/mesh.obj` + `BakedTexture.png` | Converted `.obj` to `.glb`, computed smooth normals, tuned semi-metallic sheen, and measured real surface vertex positions for the 3 hotspots (**12.41 MB**). |
| `assets/models/futuristic-trophy.glb` | `Futuristic-trophy/mesh.obj` + `BakedTexture.png` | Converted `.obj` to `.glb`, computed smooth normals, and tuned metallic silver/gold response (`metallic: 0.72`, `roughness: 0.28`, **11.51 MB**). |

---

## 3. Art-Direction Refinements Applied
- **Original Boot Table Photograph (`2-Camera.png`):** Kept strictly out of hero/chapter displays; cropped tightly around the boot into `assets/images/boot-process-photo.jpg` and placed inside behind-the-scenes documentation.
- **Vintage Football Render (`1-Camera.png`):** Preserved warm spotlight mood while enlarging the 3D ball's presence (~35% larger stage framing) and lifting exposure so stitching and leather grain stay visible.
- **Futuristic Trophy Render (`3-Camera.png`):** Preserved silver/gold stadium spotlight aesthetic while enlarging the interactive 3D trophy so it dominates Chapter 04 without background clutter.

---

## 4. Sketches, Wireframes & Process Evidence (To Be Supplied)
Dedicated visual slots exist inside `documentation.html` for:
- Hero Sketch
- Origins Layout
- Preparation Layout
- The Moment Layout
- Future Layout
- Mobile Layout
- Interaction States & Hotspots
- 3D Scanning / Generation Process Screenshots (Scaniverse, Meshy, Autodesk, Blender/Stager)
