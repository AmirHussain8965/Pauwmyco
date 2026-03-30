







/* ==================== CLIP-PATH SECTION REVEAL ==================== */
(function initClipReveal() {
    const revealEls = document.querySelectorAll(
        ".why_card, .company_card, .sustain_card, .newsroom_card, .patent_item, .board_card, .report_card, .news_card, .esg_card, .contact_card"
    );

    revealEls.forEach(function (el) {
        el.style.clipPath  = "inset(0 0 100% 0)";
        el.style.transition = "clip-path 0.7s cubic-bezier(0.77, 0, 0.175, 1), transform 0.35s ease, box-shadow 0.35s ease, border-color 0.35s ease";
    });

    const clipObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.clipPath = "inset(0 0 0% 0)";
                clipObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    revealEls.forEach(function (el) { clipObserver.observe(el); });
})();

/* ==================== FLOATING ORBS BACKGROUND ==================== */
(function initFloatingOrbs() {
    const darkSections = document.querySelectorAll(".companies_section, .sustainability_section, .esg_section, .contact_section");

    darkSections.forEach(function (section) {
        section.style.position = "relative";
        section.style.overflow = "hidden";

        for (let i = 0; i < 5; i++) {
            const orb = document.createElement("div");
            const size = Math.random() * 300 + 150;
            const left = Math.random() * 100;
            const top  = Math.random() * 100;
            const dur  = Math.random() * 14 + 14;
            const del  = Math.random() * 6;

            orb.style.cssText =
                "position:absolute;" +
                "width:" + size + "px;" +
                "height:" + size + "px;" +
                "left:" + left + "%;" +
                "top:" + top + "%;" +
                "border-radius:50%;" +
                "background:radial-gradient(circle, rgba(201,82,42,0.07) 0%, transparent 70%);" +
                "pointer-events:none;" +
                "animation:orbFloat " + dur + "s ease-in-out " + del + "s infinite alternate;" +
                "z-index:0;";
            section.appendChild(orb);
        }
    });

    /* Inject keyframes once */
    if (!document.getElementById("orb_keyframes")) {
        const style = document.createElement("style");
        style.id    = "orb_keyframes";
        style.textContent =
            "@keyframes orbFloat {" +
            "  0%   { transform: translate(0, 0) scale(1); }" +
            "  50%  { transform: translate(30px, -40px) scale(1.15); }" +
            "  100% { transform: translate(-20px, 20px) scale(0.9); }" +
            "}";
        document.head.appendChild(style);
    }
})();



/* ==================== PARALLAX HERO BG ==================== */
(function initParallax() {
    const heroOverlay = document.querySelector(".hero_bg_overlay");
    if (!heroOverlay) return;

    window.addEventListener("scroll", function () {
        const scrolled = window.pageYOffset;
        heroOverlay.style.transform = "translateY(" + (scrolled * 0.25) + "px)";
    }, { passive: true });
})();


/* ==================== NOISE GRAIN OVERLAY ==================== */
(function initGrainOverlay() {
    const canvas  = document.createElement("canvas");
    canvas.width  = 200;
    canvas.height = 200;
    const ctx     = canvas.getContext("2d");
    const imgData = ctx.createImageData(200, 200);

    for (let i = 0; i < imgData.data.length; i += 4) {
        const v = Math.random() * 255;
        imgData.data[i]     = v;
        imgData.data[i + 1] = v;
        imgData.data[i + 2] = v;
        imgData.data[i + 3] = 18;
    }
    ctx.putImageData(imgData, 0, 0);

    const grain = document.createElement("div");
    grain.style.cssText =
        "position:fixed;inset:0;pointer-events:none;z-index:9997;" +
        "background-image:url(" + canvas.toDataURL() + ");" +
        "background-repeat:repeat;" +
        "opacity:0.03;" +
        "animation:grainShift 0.12s steps(1) infinite;";
    document.body.appendChild(grain);

    if (!document.getElementById("grain_keyframes")) {
        const style = document.createElement("style");
        style.id    = "grain_keyframes";
        style.textContent =
            "@keyframes grainShift {" +
            "  0%   { background-position: 0 0; }" +
            "  20%  { background-position: -40px 20px; }" +
            "  40%  { background-position: 30px -30px; }" +
            "  60%  { background-position: -20px 40px; }" +
            "  80%  { background-position: 50px -10px; }" +
            "  100% { background-position: -10px 50px; }" +
            "}";
        document.head.appendChild(style);
    }
})();