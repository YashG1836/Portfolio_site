/* Site behaviour: theme toggle, mobile nav, scroll reveal, active section,
   copy-to-clipboard. Deliberately small — no framework, no dependencies. */

(function () {
  "use strict";

  var root = document.documentElement;

  /* --- theme ------------------------------------------------------------ */

  var toggle = document.querySelector("[data-theme-toggle]");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem("yg-theme", next); } catch (e) {}
      toggle.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    });
  }

  /* --- mobile nav ------------------------------------------------------- */

  var navToggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-nav]");
  if (navToggle && nav) {
    var setNav = function (open) {
      nav.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
    };
    navToggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setNav(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setNav(false);
    });
  }

  /* --- sticky header hairline ------------------------------------------- */

  var head = document.querySelector(".site-head");
  if (head) {
    var onScroll = function () { head.classList.toggle("is-stuck", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* --- scroll reveal ----------------------------------------------------- */

  var targets = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    targets.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var reveal = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        reveal.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    targets.forEach(function (el) { reveal.observe(el); });
  }

  /* --- active nav section ------------------------------------------------ */

  /* Only links that point at this page: /#open-source on /projects/ should
     take you home, not light up because this page also has that id. */
  var page = function (path) { return path.replace(/index\.html$/, ""); };
  var here = page(window.location.pathname);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav] a[href*='#']"));
  var sections = navLinks
    .map(function (link) {
      if (page(link.pathname) !== here) return null;
      var id = link.getAttribute("href").split("#")[1];
      var el = id && document.getElementById(id);
      return el ? { link: link, el: el } : null;
    })
    .filter(Boolean);

  if (sections.length) {
    sections.sort(function (a, b) { return a.el.offsetTop - b.el.offsetTop; });

    /* Active = the last section whose top has passed just under the header.
       Comparing against one line avoids the off-by-one that happens when two
       adjacent sections both overlap a band. */
    var ticking = false;
    var syncNav = function () {
      ticking = false;
      var line = 96;
      var current = null;
      sections.forEach(function (s) {
        if (s.el.getBoundingClientRect().top <= line) current = s;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = sections[sections.length - 1];
      }
      sections.forEach(function (s) { s.link.classList.toggle("is-active", s === current); });
    };

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(syncNav);
    }, { passive: true });
    window.addEventListener("resize", syncNav, { passive: true });
    syncNav();
  }

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- hero: sketch | photo seam ----------------------------------------- */

  /* The seam follows the pointer anywhere over the hero and eases back to the
     middle when it leaves. On first paint it sweeps in from the right. */
  var stage = document.querySelector("[data-split]");
  if (stage) {
    var seam = 50, seamTarget = 50, seamRaf = null;
    var setSeam = function (v) { stage.style.setProperty("--split", v.toFixed(2) + "%"); };
    var seamTick = function () {
      seam += (seamTarget - seam) * 0.14;
      if (Math.abs(seamTarget - seam) < 0.05) { seam = seamTarget; seamRaf = null; }
      else seamRaf = requestAnimationFrame(seamTick);
      setSeam(seam);
    };
    var seamTo = function (v) {
      seamTarget = Math.max(4, Math.min(96, v));
      if (!seamRaf) seamRaf = requestAnimationFrame(seamTick);
    };
    var heroEl = stage.closest(".hero") || stage;
    heroEl.addEventListener("pointermove", function (e) {
      var r = stage.getBoundingClientRect();
      seamTo(((e.clientX - r.left) / r.width) * 100);
    });
    heroEl.addEventListener("pointerleave", function () { seamTo(50); });
    if (!reduced) {
      seam = 100; setSeam(100);
      setTimeout(function () { seamTo(50); }, 450);
    }
  }

  /* --- logo: portrait in monospace --------------------------------------- */

  /* The mark is a small photo. The same photo is drawn in characters on the
     canvas: it decodes into place on the first page of a visit, then hands
     over to the photo, and comes back (shimmering) while the name is hovered. */
  var mark = document.querySelector("[data-mark]");
  var markCanvas = mark && mark.querySelector("canvas");
  if (markCanvas && markCanvas.getContext) {
    var markImg = mark.querySelector("img");
    var RAMP = " .:-=+*#%@";
    var NOISE = "<>/\\{}[]=+*#%@";
    var cells = null, cols = 0, rows = 0, cw = 0, ch = 0, mw = 0, mh = 0;
    var mctx = markCanvas.getContext("2d");

    var buildMark = function () {
      mw = mark.clientWidth; mh = mark.clientHeight;
      var dpr = Math.min(window.devicePixelRatio || 1, 3);
      markCanvas.width = Math.round(mw * dpr);
      markCanvas.height = Math.round(mh * dpr);
      mctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ch = 2.9; cw = ch * 0.6;
      cols = Math.ceil(mw / cw); rows = Math.ceil(mh / ch);
      var off = document.createElement("canvas");
      off.width = cols; off.height = rows;
      var o = off.getContext("2d");
      o.drawImage(markImg, 0, 0, cols, rows);
      var d;
      try { d = o.getImageData(0, 0, cols, rows).data; } catch (e) { return false; }
      cells = [];
      var tones = [];
      for (var i = 0; i < cols * rows; i++) {
        var v = d[i * 4 + 3] < 77 ? -1 : d[i * 4] / 255;
        cells.push(v);
        if (v >= 0) tones.push(v);
      }
      /* stretch the 5th-95th percentile to the full ramp: a photo this small
         is mostly mid-greys, and a few stray highlights shouldn't set the range */
      tones.sort(function (a, b) { return a - b; });
      var lo = tones[Math.floor(tones.length * 0.05)] || 0;
      var hi = tones[Math.floor(tones.length * 0.95)] || 1;
      for (var j = 0; j < cells.length; j++) {
        if (cells[j] >= 0) cells[j] = Math.max(0, Math.min(1, (cells[j] - lo) / Math.max(hi - lo, 0.01)));
      }
      return true;
    };

    /* noise: share of cells drawn as a random glyph instead of their tone */
    var drawMark = function (noise) {
      if (!cells) return;
      var dark = root.getAttribute("data-theme") === "dark";
      var n = RAMP.length - 1;
      mctx.clearRect(0, 0, mw, mh);
      mctx.fillStyle = getComputedStyle(root).getPropertyValue("--ink");
      mctx.font = "500 " + (ch * 1.06).toFixed(2) + "px 'JetBrains Mono', ui-monospace, monospace";
      mctx.textBaseline = "top";
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var l = cells[y * cols + x];
          if (l < 0) continue;
          var k = Math.round((dark ? l : 1 - l) * n);
          var glyph = RAMP[k];
          if (noise && Math.random() < noise) glyph = NOISE[(Math.random() * NOISE.length) | 0];
          if (glyph !== " ") mctx.fillText(glyph, x * cw, y * ch);
        }
      }
    };

    var markTimer = null;
    var stopMark = function () { if (markTimer) { clearInterval(markTimer); markTimer = null; } };
    /* run `noise(t)` every 70ms until it returns null */
    var animateMark = function (noise) {
      stopMark();
      var t0 = Date.now();
      var step = function () {
        var v = noise(Date.now() - t0);
        if (v === null) { stopMark(); return; }
        drawMark(v);
      };
      step();
      markTimer = setInterval(step, 70);
    };

    var showAscii = function () {
      mark.classList.add("is-ascii");
      if (reduced) { stopMark(); drawMark(0); return; }
      animateMark(function (t) { return t < 280 ? 0.6 * (1 - t / 280) : 0.035; });  // settle, then shimmer
    };
    var showPhoto = function () {
      mark.classList.remove("is-ascii");
      setTimeout(function () { if (!mark.classList.contains("is-ascii")) stopMark(); }, 400);
    };

    var startMark = function () {
      if (!buildMark()) return;
      drawMark(0);
      var link = mark.closest("a") || mark;
      link.addEventListener("pointerenter", showAscii);
      link.addEventListener("pointerleave", showPhoto);
      link.addEventListener("focus", showAscii);
      link.addEventListener("blur", showPhoto);
      new MutationObserver(function () { drawMark(0); })
        .observe(root, { attributes: true, attributeFilter: ["data-theme"] });

      var seen = false;
      try { seen = sessionStorage.getItem("yg-mark") === "1"; sessionStorage.setItem("yg-mark", "1"); } catch (e) {}
      if (reduced || seen) return;
      mark.classList.add("is-ascii");
      animateMark(function (t) {
        if (t < 750) return 1 - t / 750;                       // decode
        if (t < 1150) return 0;                                // hold
        if (!(mark.closest("a") || mark).matches(":hover")) showPhoto();   // hand over to the photo
        return null;
      });
    };

    var fontReady = document.fonts && document.fonts.load
      ? document.fonts.load("500 12px 'JetBrains Mono'").catch(function () {})
      : Promise.resolve();
    var imgReady = new Promise(function (res) {
      if (markImg.complete && markImg.naturalWidth) res();
      else { markImg.addEventListener("load", res); markImg.addEventListener("error", function () {}); }
    });
    Promise.all([fontReady, imgReady]).then(startMark);
  }

  /* --- copy to clipboard ------------------------------------------------- */

  document.querySelectorAll("[data-copy]").forEach(function (btn) {
    var original = btn.textContent;
    btn.addEventListener("click", function () {
      var text = btn.getAttribute("data-copy");
      var done = function () {
        btn.textContent = "Copied";
        btn.classList.add("is-done");
        setTimeout(function () {
          btn.textContent = original;
          btn.classList.remove("is-done");
        }, 1600);
      };
      var fallback = function () {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else {
        fallback();
      }
    });
  });

  /* --- current year ------------------------------------------------------ */

  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
