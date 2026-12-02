# Stage 2 Feedback & Known Issues — THE BEAUTIFUL GAME

## Known Technical Notes (Stage 2)
- **Local HTTP Server Required for `.glb` Loading:** Browsers block `<model-viewer>` from loading local `.glb` files and `data/content.json` over `file://` due to CORS security rules. Always preview using VS Code **Live Server**, a local HTTP server, or a deployed GitHub Pages / Netlify link.
- **High-Poly Model File Sizes:** While all textures were compressed and the Scaniverse scan is `0.52 MB`, the three high-resolution Meshy/Blender meshes remain `11.5 MB – 14.6 MB` each to preserve original geometry without decimation artifacts. `loading="lazy"` is enabled on below-the-fold models so initial page load prioritizes the Hero section.
