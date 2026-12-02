/**
 * main.js
 * Loads local JSON content (data/content.json), keeps index.html in sync
 * with editable JSON text, and handles navigation, scroll progress, reveals,
 * Origins switcher, Boot hotspots, and the subtle match-clock atmosphere.
 */

(function () {
    "use strict";

    // Built-in fallback matching data/content.json in case local file:// blocks fetch
    const FALLBACK_CONTENT = {
        originsModels: {
            vintage: {
                id: "vintage",
                tag: "GENERATED 3D MODEL · CHAPTER 01",
                src: "assets/models/vintage-football.glb",
                alt: "Interactive 3D model of a hand-stitched vintage brown leather football",
                orbit: "35deg 75deg 3.05m",
                target: "0m 0.95m 0m",
                fov: "35deg",
                exposure: "1.28",
                title: "The Heritage Sphere",
                description:
                    "Before synthetic aerodynamics, the game was shaped by heavy stitched leather, patina, and hand-laced seams. Warm directional light brings forward the grain and stitching that define football's earliest identity."
            },
            scanned: {
                id: "scanned",
                tag: "3D PHOTOGRAMMETRY SCAN · CHAPTER 01",
                src: "assets/models/scanned-football.glb",
                alt: "Interactive 3D photogrammetry scan of Christopher's real match football",
                orbit: "20deg 72deg 2.95m",
                target: "0m 0.88m 0m",
                fov: "35deg",
                exposure: "1.18",
                title: "From Room to Pitch",
                description:
                    "Captured directly through 3D photogrammetry from a real football in my room, this scan bridges everyday memory with modern panel geometry—preserving real scuffs, seams, and lived-in texture."
            }
        },
        bootHotspots: [
            {
                id: "materials",
                orbit: "24deg 76deg 2.15m",
                target: "0.20m 0.34m 0.05m",
                disclaimer: "Fictional Creative Concept",
                title: "Adaptive Composite Upper",
                description:
                    "A conceptual multi-layer white synthetic shell paired with matte carbon-weave zones. Designed imaginatively to balance lightweight touch with sculpted structural ribs along the forefoot."
            },
            {
                id: "soleplate",
                orbit: "32deg 98deg 2.25m",
                target: "0.10m 0.15m 0.00m",
                disclaimer: "Fictional Creative Concept",
                title: "Split-Traction Chassis",
                description:
                    "A sculpted dark-alloy soleplate concept featuring angled directional studs. Imagined to illustrate explosive acceleration, sharp lateral cuts, and stability on night-match turf."
            },
            {
                id: "innovation",
                orbit: "-28deg 74deg 2.20m",
                target: "-0.45m 0.38m 0.00m",
                disclaimer: "Fictional Creative Concept",
                title: "Hex-Cell Energy Collar",
                description:
                    "Notice the glowing teal hexagonal lattice along the heel—a fictional futuristic dampening concept envisioning reactive impact dispersion and locked-in ankle ergonomics."
            }
        ]
    };

    let appContent = FALLBACK_CONTENT;
    let loadedFromJson = false;

    /**
     * Escape plain text safely before building HTML strings.
     */
    function escapeHtml(text) {
        return String(text || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    /**
     * Set textContent on an element if both element and string exist.
     */
    function setText(id, value) {
        const el = document.getElementById(id);
        if (el && typeof value === "string") {
            el.textContent = value;
        }
    }

    /**
     * Fetch local JSON file for editable copy, hotspots, and feedback.
     */
    async function loadContentData() {
        try {
            const response = await fetch("data/content.json");
            if (response.ok) {
                appContent = await response.json();
                loadedFromJson = true;
            }
        } catch (err) {
            // Fallback remains active if opened directly over file://
        }
    }

    /**
     * Sync editable text on index.html whenever data/content.json loads.
     */
    function applyJsonContentToPage() {
        if (!loadedFromJson) return;

        if (appContent.project) {
            setText("hero-eyebrow", appContent.project.heroEyebrow);
            setText("hero-title", appContent.project.title);
            setText("hero-subtitle", appContent.project.subtitle);
            setText("hero-lead", appContent.project.heroLead);
            setText("closing-statement", appContent.project.closingStatement);
            setText("footer-credit", appContent.project.footerCredit);
        }

        if (appContent.chapters) {
            const c = appContent.chapters;
            if (c.origins) {
                setText("origins-eyebrow", c.origins.eyebrow);
                setText("origins-title", c.origins.title);
                setText("origins-body", c.origins.body);
            }
            if (c.preparation) {
                setText("prep-eyebrow", c.preparation.eyebrow);
                setText("prep-title", c.preparation.title);
                setText("prep-body", c.preparation.body);
            }
            if (c.moment) {
                setText("moment-eyebrow", c.moment.eyebrow);
                setText("moment-title", c.moment.title);
                setText("moment-quote", c.moment.quote);
                setText("moment-body", c.moment.body);
                setText("moment-note", c.moment.note);
            }
            if (c.future) {
                setText("future-eyebrow", c.future.eyebrow);
                setText("future-title", c.future.title);
                setText("future-body", c.future.body);
            }
        }

        if (Array.isArray(appContent.feedbackQuestions)) {
            const feedbackHtml = appContent.feedbackQuestions
                .map(function (item) {
                    return (
                        '<li class="feedback-item">' +
                        '<span class="feedback-item__num">' + escapeHtml(item.number) + "</span>" +
                        '<p class="feedback-item__text">' + escapeHtml(item.question) + "</p>" +
                        "</li>"
                    );
                })
                .join("");

            const indexList = document.getElementById("feedback-list");
            if (indexList) indexList.innerHTML = feedbackHtml;
        }
    }

    /**
     * Mobile navigation drawer toggle and automatic closing on link click.
     */
    function initMobileNav() {
        const toggle = document.getElementById("nav-toggle");
        const nav = document.getElementById("primary-nav");
        if (!toggle || !nav) return;

        function closeMenu() {
            nav.classList.remove("is-open");
            toggle.setAttribute("aria-expanded", "false");
        }

        toggle.addEventListener("click", function () {
            const isOpen = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(isOpen));
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape") closeMenu();
        });
    }

    /**
     * Top scroll progress indicator and active navigation highlight.
     */
    function initScrollTracking() {
        const progressBar = document.getElementById("scroll-progress-bar");
        const navLinks = document.querySelectorAll(".nav-link[data-section]");
        const chapters = document.querySelectorAll("[data-chapter]");

        function updateScrollBar() {
            if (!progressBar) return;
            const scrollTop = window.scrollY || document.documentElement.scrollTop;
            const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
            const pct = maxScroll > 0 ? Math.min(100, (scrollTop / maxScroll) * 100) : 0;
            progressBar.style.width = pct.toFixed(2) + "%";
        }

        window.addEventListener("scroll", updateScrollBar, { passive: true });
        updateScrollBar();

        if ("IntersectionObserver" in window && chapters.length && navLinks.length) {
            const observer = new IntersectionObserver(
                function (entries) {
                    entries.forEach(function (entry) {
                        if (!entry.isIntersecting) return;
                        const id = entry.target.getAttribute("data-chapter");
                        navLinks.forEach(function (link) {
                            const matches = link.getAttribute("data-section") === id;
                            link.classList.toggle("is-active", matches);
                        });
                    });
                },
                { rootMargin: "-40% 0px -45% 0px", threshold: 0.01 }
            );

            chapters.forEach(function (section) {
                observer.observe(section);
            });
        }
    }

    /**
     * Subtle fade-in reveal for editorial text and viewer frames.
     */
    function initRevealAnimations() {
        const elements = document.querySelectorAll(".reveal");
        if (!elements.length) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion || !("IntersectionObserver" in window)) {
            elements.forEach(function (el) {
                el.classList.add("is-visible");
            });
            return;
        }

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12 }
        );

        elements.forEach(function (el) {
            revealObserver.observe(el);
        });
    }

    /**
     * Chapter 01 — Origins: Switch between Vintage Leather and Scanned Real Ball.
     */
    function initOriginsSwitcher() {
        const buttons = document.querySelectorAll("[data-origins-model]");
        const tagEl = document.getElementById("origins-model-tag");
        const titleEl = document.getElementById("origins-model-title");
        const descEl = document.getElementById("origins-model-desc");

        if (!buttons.length) return;

        buttons.forEach(function (button) {
            button.addEventListener("click", function () {
                const key = button.getAttribute("data-origins-model");
                const modelData = appContent.originsModels && appContent.originsModels[key];
                if (!modelData) return;

                buttons.forEach(function (btn) {
                    const active = btn === button;
                    btn.classList.toggle("is-active", active);
                    btn.setAttribute("aria-selected", String(active));
                });

                if (tagEl) tagEl.textContent = modelData.tag;
                if (titleEl) titleEl.textContent = modelData.title;
                if (descEl) descEl.textContent = modelData.description;

                if (window.Exhibition3D) {
                    window.Exhibition3D.switchOriginsModel(modelData);
                }
            });
        });
    }

    /**
     * Chapter 02 — Preparation: Sync 3D hotspots on the boot with detail tabs.
     */
    function initBootHotspots() {
        const hotspotTriggers = document.querySelectorAll("[data-hotspot-id]");
        const disclaimerEl = document.getElementById("hotspot-disclaimer");
        const titleEl = document.getElementById("hotspot-title");
        const descEl = document.getElementById("hotspot-desc");

        if (!hotspotTriggers.length) return;

        function selectHotspot(hotspotId) {
            const list = appContent.bootHotspots || [];
            const hotspotData = list.find(function (item) {
                return item.id === hotspotId;
            });
            if (!hotspotData) return;

            hotspotTriggers.forEach(function (trigger) {
                const isMatch = trigger.getAttribute("data-hotspot-id") === hotspotId;
                trigger.classList.toggle("is-active", isMatch);
                if (trigger.hasAttribute("aria-selected")) {
                    trigger.setAttribute("aria-selected", String(isMatch));
                }
            });

            if (disclaimerEl) disclaimerEl.textContent = hotspotData.disclaimer.toUpperCase();
            if (titleEl) titleEl.textContent = hotspotData.title;
            if (descEl) descEl.textContent = hotspotData.description;

            if (window.Exhibition3D) {
                window.Exhibition3D.focusBootHotspot(hotspotData);
            }
        }

        hotspotTriggers.forEach(function (trigger) {
            trigger.addEventListener("click", function () {
                selectHotspot(trigger.getAttribute("data-hotspot-id"));
            });
        });
    }

    /**
     * Chapter 03 — The Moment: Subtle atmospheric match-clock animation (00:00 -> 90:00).
     */
    function initMatchClock() {
        const digitsEl = document.getElementById("match-clock-digits");
        const momentSection = document.getElementById("the-moment");
        if (!digitsEl || !momentSection) return;

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion) {
            digitsEl.textContent = "90:00";
            return;
        }

        let started = false;
        const observer = new IntersectionObserver(
            function (entries) {
                if (!entries[0].isIntersecting || started) return;
                started = true;
                observer.disconnect();

                let minute = 0;
                const timer = window.setInterval(function () {
                    minute += 2;
                    if (minute >= 90) {
                        minute = 90;
                        window.clearInterval(timer);
                    }
                    const formatted = String(minute).padStart(2, "0") + ":00";
                    digitsEl.textContent = formatted;
                }, 45);
            },
            { threshold: 0.25 }
        );

        observer.observe(momentSection);
    }

    document.addEventListener("DOMContentLoaded", async function () {
        initMobileNav();
        initScrollTracking();
        initRevealAnimations();
        await loadContentData();
        applyJsonContentToPage();
        initOriginsSwitcher();
        initBootHotspots();
        initMatchClock();
    });
})();
