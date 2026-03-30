/* ==================== SCROLL PROGRESS BAR ==================== */
const progressBar = document.createElement("div");
progressBar.id = "scroll_progress_bar";
document.body.prepend(progressBar);

window.addEventListener("scroll", function () {
    const scrollTop  = window.pageYOffset || document.documentElement.scrollTop;
    const docHeight  = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPct  = (scrollTop / docHeight) * 100;
    progressBar.style.width = scrollPct + "%";
});

/* ==================== NAVBAR SCROLL ==================== */
const header = document.querySelector(".header_section");

window.addEventListener("scroll", function () {
    if (window.scrollY > 60) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

/* ==================== ACTIVE NAV LINK ON SCROLL ==================== */
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".header_section .nav-link");

window.addEventListener("scroll", function () {
    let current = "";
    sections.forEach(function (section) {
        const sectionTop    = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;
        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute("id");
        }
    });
    navLinks.forEach(function (link) {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

/* ==================== BACK TO TOP ==================== */
const backToTopBtn = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTopBtn.classList.add("show");
    } else {
        backToTopBtn.classList.remove("show");
    }
});

backToTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
});

/* ==================== TOAST ==================== */
function showToast(msg) {
    const toast    = document.getElementById("toast_box");
    const toastMsg = document.getElementById("toast_msg");
    toastMsg.textContent = msg;
    toast.classList.add("show");
    setTimeout(function () {
        toast.classList.remove("show");
    }, 3500);
}

/* ==================== HERO TABS ==================== */
const heroTabs = document.querySelectorAll(".hero_tab");

heroTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
        heroTabs.forEach(function (t) { t.classList.remove("active"); });
        tab.classList.add("active");
    });
});

/* ==================== SECTION TITLE UNDERLINE DRAW ==================== */
(function initTitleUnderline() {
    const dividers = document.querySelectorAll(".section_divider");

    const dividerObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.style.transform  = "scaleX(1)";
                dividerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.8 });

    dividers.forEach(function (d) {
        d.style.transform        = "scaleX(0)";
        d.style.transformOrigin  = "left";
        d.style.transition       = "transform 0.7s cubic-bezier(0.77, 0, 0.175, 1) 0.2s";
        dividerObserver.observe(d);
    });
})();

/* ==================== ANIMATED COUNTER ==================== */
function animateCounter(el, target, duration) {
    let start    = 0;
    const step   = Math.ceil(target / (duration / 16));
    const timer  = setInterval(function () {
        start += step;
        if (start >= target) {
            start = target;
            clearInterval(timer);
        }
        el.textContent = start;
    }, 16);
}

const counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            const el     = entry.target;
            const target = parseInt(el.getAttribute("data-count"), 10);
            animateCounter(el, target, 1200);
            counterObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll(".stat_num[data-count]").forEach(function (el) {
    counterObserver.observe(el);
});

/* ==================== SMOOTH SCROLL FOR NAV LINKS ==================== */
document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) {
            e.preventDefault();
            const offset = 80;
            const top    = target.getBoundingClientRect().top + window.pageYOffset - offset;
            window.scrollTo({ top: top, behavior: "smooth" });

            /* Close mobile nav if open */
            const navCollapse = document.getElementById("navbarSupportedContent");
            if (navCollapse && navCollapse.classList.contains("show")) {
                const toggler = document.querySelector(".navbar-toggler");
                if (toggler) toggler.click();
            }
        }
    });
});

/* ==================== CARD TILT ON HOVER ==================== */
(function initTilt() {
    const tiltCards = document.querySelectorAll(".why_card, .company_card, .stat_card, .report_card, .esg_card, .contact_card");

    tiltCards.forEach(function (card) {
        card.addEventListener("mousemove", function (e) {
            const rect   = card.getBoundingClientRect();
            const x      = e.clientX - rect.left;
            const y      = e.clientY - rect.top;
            const cx     = rect.width  / 2;
            const cy     = rect.height / 2;
            const rotX   = ((y - cy) / cy) * -5;
            const rotY   = ((x - cx) / cx) *  5;
            card.style.transform = "perspective(600px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg) translateY(-4px)";
        });
        card.addEventListener("mouseleave", function () {
            card.style.transform = "";
        });
    });
})();
/* ==================== STAT CARD PULSE ON ENTER ==================== */
(function initStatPulse() {
    const statCards = document.querySelectorAll(".stat_card");

    const pulseObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry, i) {
            if (entry.isIntersecting) {
                setTimeout(function () {
                    entry.target.classList.add("stat_pulse");
                }, i * 120);
                pulseObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statCards.forEach(function (card) { pulseObserver.observe(card); });

    /* Inject pulse keyframe */
    if (!document.getElementById("pulse_keyframes")) {
        const style = document.createElement("style");
        style.id    = "pulse_keyframes";
        style.textContent =
            "@keyframes statPop {" +
            "  0%   { transform: scale(1); }" +
            "  40%  { transform: scale(1.06); box-shadow: 0 0 0 6px rgba(201,82,42,0.12); }" +
            "  100% { transform: scale(1); }" +
            "}" +
            ".stat_pulse { animation: statPop 0.55s cubic-bezier(0.36, 0.07, 0.19, 0.97); }";
        document.head.appendChild(style);
    }
})();

/* ==================== HORIZONTAL MARQUEE — TICKER BAR ==================== */
(function initTickerBar() {
    const ticker = document.getElementById("ticker_bar");
    if (!ticker) return;

    const inner = ticker.querySelector(".ticker_inner");
    /* Clone content for seamless loop */
    inner.innerHTML += inner.innerHTML;
})();

/* ==================== RIPPLE EFFECT ON BUTTONS ==================== */
(function initRipple() {
    const rippleBtns = document.querySelectorAll(".nav_btns button, .hero_cta_btn, .newsroom_link");

    rippleBtns.forEach(function (btn) {
        btn.style.position = "relative";
        btn.style.overflow = "hidden";

        btn.addEventListener("click", function (e) {
            const rect   = btn.getBoundingClientRect();
            const size   = Math.max(rect.width, rect.height) * 2;
            const x      = e.clientX - rect.left - size / 2;
            const y      = e.clientY - rect.top  - size / 2;

            const ripple = document.createElement("span");
            ripple.style.cssText =
                "position:absolute;" +
                "width:" + size + "px;" +
                "height:" + size + "px;" +
                "left:" + x + "px;" +
                "top:" + y + "px;" +
                "border-radius:50%;" +
                "background:rgba(255,255,255,0.25);" +
                "transform:scale(0);" +
                "animation:rippleAnim 0.6s linear forwards;" +
                "pointer-events:none;";
            btn.appendChild(ripple);
            setTimeout(function () { ripple.remove(); }, 700);
        });
    });

    if (!document.getElementById("ripple_keyframes")) {
        const style = document.createElement("style");
        style.id    = "ripple_keyframes";
        style.textContent =
            "@keyframes rippleAnim {" +
            "  to { transform: scale(1); opacity: 0; }" +
            "}";
        document.head.appendChild(style);
    }
})();

/* ==================== TYPEWRITER EFFECT (Hero Title) ==================== */
(function initTypewriter() {
    const titleEl = document.querySelector(".hero_title");
    if (!titleEl) return;

    const lines   = [
        "Investing in Next-Generation",
        "Substrates & Mycelium Technology"
    ];
    const fullHTML = lines.join("<br>");

    /* Run after AOS fade-up has started */
    setTimeout(function () {
        titleEl.innerHTML = "";

        let i = 0;
        function typeNext() {
            if (i < fullHTML.length) {
                /* Detect & insert <br> as a unit */
                if (fullHTML.substring(i, i + 4) === "<br>") {
                    titleEl.innerHTML += "<br>";
                    i += 4;
                } else {
                    titleEl.innerHTML += fullHTML[i];
                    i++;
                }
                /* Speed: faster at the start for snap feel */
                setTimeout(typeNext, i < 30 ? 36 : 26);
            }
        }
        typeNext();
    }, 800);
})();

/* ==================== MAGNETIC BUTTON EFFECT ==================== */
(function initMagneticBtns() {
    const magnets = document.querySelectorAll(".nav_btns button, .hero_cta_btn");

    magnets.forEach(function (btn) {
        btn.addEventListener("mousemove", function (e) {
            const rect  = btn.getBoundingClientRect();
            const x     = e.clientX - rect.left - rect.width  / 2;
            const y     = e.clientY - rect.top  - rect.height / 2;
            btn.style.transform = "translate(" + (x * 0.22) + "px, " + (y * 0.22) + "px)";
        });
        btn.addEventListener("mouseleave", function () {
            btn.style.transform = "translate(0, 0)";
            btn.style.transition = "transform 0.45s cubic-bezier(0.25, 0.46, 0.45, 0.94)";
        });
        btn.addEventListener("mouseenter", function () {
            btn.style.transition = "transform 0.1s ease";
        });
    });
})();

/* ==================== STAGGERED REVEAL ANIMATION ==================== */
(function initStaggerReveal() {
    const rows = document.querySelectorAll(".why_cards_row, .companies_row, .reports_row, .news_row, .news_cards_row, .sustain_row, .esg_cards_row, .contact_cards_row");

    rows.forEach(function (row) {
        const children = row.querySelectorAll(".col-lg-6, .col-lg-4, .col-lg-3, .col-md-6, .col-md-4");
        children.forEach(function (child, i) {
            child.style.transitionDelay = (i * 0.08) + "s";
        });
    });
})();

/* ==================== HERO FLOATING PARTICLES ==================== */
(function spawnParticles() {
    const container = document.getElementById("hero_particles");
    if (!container) return;

    for (let i = 0; i < 28; i++) {
        const p    = document.createElement("div");
        p.className = "particle";
        const size  = Math.random() * 8 + 3;
        const left  = Math.random() * 100;
        const delay = Math.random() * 12;
        const dur   = Math.random() * 10 + 10;

        p.style.cssText =
            "width:" + size + "px;" +
            "height:" + size + "px;" +
            "left:" + left + "%;" +
            "bottom:-20px;" +
            "animation-duration:" + dur + "s;" +
            "animation-delay:" + delay + "s;" +
            "opacity:" + (Math.random() * 0.4 + 0.1);
        container.appendChild(p);
    }
})();


/* ==================== CURSOR GLOW ==================== */
(function initCursorGlow() {
    const glow = document.createElement("div");
    glow.className = "cursor_glow";
    document.body.appendChild(glow);

    document.addEventListener("mousemove", function (e) {
        glow.style.left = e.clientX + "px";
        glow.style.top  = e.clientY + "px";
    });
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