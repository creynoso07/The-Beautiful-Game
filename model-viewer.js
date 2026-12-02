/**
 * model-viewer.js
 * Handles <model-viewer> loading progress, error fallbacks, camera reset,
 * auto-rotation controls, Origins model switching, and Boot hotspot camera focus.
 */

(function () {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /**
     * Initialize loading bars, error fallbacks, and reduced-motion behavior
     * for every <model-viewer> on the page.
     */
    function initModelViewers() {
        const viewers = document.querySelectorAll("model-viewer.exhibition-viewer");

        viewers.forEach(function (viewer) {
            const loader = viewer.querySelector(".viewer-loader");
            const loaderFill = viewer.querySelector(".viewer-loader__fill");
            const errorBox = document.querySelector('[data-error-for="' + viewer.id + '"]');

            // Respect user preference for reduced motion
            if (prefersReducedMotion) {
                viewer.removeAttribute("auto-rotate");
                const rotateBtn = document.querySelector('[data-action="toggle-rotate"][data-target="' + viewer.id + '"]');
                if (rotateBtn) {
                    rotateBtn.setAttribute("aria-pressed", "false");
                    rotateBtn.textContent = "RESUME ROTATION";
                }
            }

            // Update progress bar width as the GLB file downloads
            viewer.addEventListener("progress", function (event) {
                if (!loader || !loaderFill) return;
                const progress = Math.max(0.1, event.detail.totalProgress || 0);
                loaderFill.style.width = Math.round(progress * 100) + "%";
                if (progress >= 1) {
                    loader.classList.add("is-hidden");
                }
            });

            // Hide loader and ensure error message stays hidden once model is ready
            viewer.addEventListener("load", function () {
                if (loader) loader.classList.add("is-hidden");
                if (errorBox) errorBox.hidden = true;
            });

            // Show a clear fallback message if a 3D file cannot be loaded
            viewer.addEventListener("error", function () {
                if (loader) loader.classList.add("is-hidden");
                if (errorBox) errorBox.hidden = false;
            });
        });
    }

    /**
     * Wire up "Reset View" and "Pause / Resume Rotation" toolbar buttons.
     */
    function initViewerToolbarButtons() {
        const controlButtons = document.querySelectorAll("[data-action][data-target]");

        controlButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                const action = button.getAttribute("data-action");
                const targetId = button.getAttribute("data-target");
                const viewer = document.getElementById(targetId);
                if (!viewer) return;

                if (action === "reset-camera") {
                    viewer.cameraOrbit = viewer.getAttribute("data-default-orbit") || "auto auto auto";
                    viewer.cameraTarget = viewer.getAttribute("data-default-target") || "auto auto auto";
                    viewer.fieldOfView = viewer.getAttribute("data-default-fov") || "auto";
                    if (typeof viewer.jumpCameraToGoal === "function") {
                        viewer.jumpCameraToGoal();
                    }
                }

                if (action === "toggle-rotate") {
                    const isRotating = viewer.hasAttribute("auto-rotate");
                    if (isRotating) {
                        viewer.removeAttribute("auto-rotate");
                        button.setAttribute("aria-pressed", "false");
                        button.textContent = "RESUME ROTATION";
                    } else {
                        viewer.setAttribute("auto-rotate", "");
                        button.setAttribute("aria-pressed", "true");
                        button.textContent = "PAUSE ROTATION";
                    }
                }
            });
        });
    }

    /**
     * Swap the 3D football inside Chapter 01 (Origins) between the generated
     * vintage leather ball and the real photogrammetry-scanned ball.
     */
    function switchOriginsModel(modelConfig) {
        const viewer = document.getElementById("viewer-origins");
        if (!viewer || !modelConfig) return;

        const loader = viewer.querySelector(".viewer-loader");
        const loaderFill = viewer.querySelector(".viewer-loader__fill");
        const errorBox = document.querySelector('[data-error-for="viewer-origins"]');

        if (loader) loader.classList.remove("is-hidden");
        if (loaderFill) loaderFill.style.width = "15%";
        if (errorBox) errorBox.hidden = true;

        viewer.setAttribute("src", modelConfig.src);
        viewer.setAttribute("alt", modelConfig.alt);
        viewer.setAttribute("exposure", modelConfig.exposure || "1.2");
        viewer.setAttribute("data-default-orbit", modelConfig.orbit);
        viewer.setAttribute("data-default-target", modelConfig.target);
        viewer.setAttribute("data-default-fov", modelConfig.fov);

        viewer.cameraOrbit = modelConfig.orbit;
        viewer.cameraTarget = modelConfig.target;
        viewer.fieldOfView = modelConfig.fov;
    }

    /**
     * Smoothly move the Chapter 02 boot camera to frame a selected hotspot.
     */
    function focusBootHotspot(hotspotConfig) {
        const viewer = document.getElementById("viewer-boot");
        if (!viewer || !hotspotConfig) return;

        viewer.cameraOrbit = hotspotConfig.orbit;
        viewer.cameraTarget = hotspotConfig.target;
    }

    document.addEventListener("DOMContentLoaded", function () {
        initModelViewers();
        initViewerToolbarButtons();
    });

    // Expose small helper methods for main.js
    window.Exhibition3D = {
        switchOriginsModel: switchOriginsModel,
        focusBootHotspot: focusBootHotspot
    };
})();
