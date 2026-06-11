/* The Formation Imperative — reader script.
   Two reading modes:
   - BOOK MODE (default on screens >= 768px): horizontal page-flipping,
     one section per "page", with arrows, keyboard, swipe, and TOC support.
   - SCROLL MODE: classic long-page reading with progress bar.
   Printing always uses linear flow (handled in CSS + beforeprint below).
   The booklet remains fully readable with JavaScript disabled. */

(function () {
  "use strict";

  var body = document.body;
  var main = document.querySelector("main");
  var progress = document.getElementById("progress");
  var toTop = document.getElementById("to-top");
  var prevBtn = document.getElementById("pager-prev");
  var nextBtn = document.getElementById("pager-next");
  var indicator = document.getElementById("page-indicator");
  var modeToggle = document.getElementById("mode-toggle");
  var navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".site-nav .nav-links a")
  );

  if (!main) return;

  var slides = Array.prototype.slice.call(main.children);
  var current = 0;
  var wideEnough = function () { return window.innerWidth >= 768; };

  /* ---------------- mode handling ---------------- */

  function inBookMode() { return body.classList.contains("book-mode"); }

  function setMode(book, remember) {
    if (book && !wideEnough()) book = false;
    body.classList.toggle("book-mode", book);
    if (modeToggle) modeToggle.textContent = book ? "Scroll view" : "Book view";
    if (remember) {
      try { localStorage.setItem("fi-reader-mode", book ? "book" : "scroll"); } catch (e) {}
    }
    if (book) {
      goTo(current, true);
    } else {
      main.style.transform = "";
      onScroll();
    }
  }

  /* ---------------- book navigation ---------------- */

  function goTo(i, instant) {
    current = Math.max(0, Math.min(slides.length - 1, i));
    if (instant) {
      main.style.transition = "none";
      main.style.transform = "translateX(-" + current * 100 + "%)";
      void main.offsetWidth; /* flush */
      main.style.transition = "";
    } else {
      main.style.transform = "translateX(-" + current * 100 + "%)";
    }
    slides[current].scrollTop = slides[current].scrollTop; /* keep position */
    updateUI();
  }

  function flip(delta) { goTo(current + delta); }

  function slideIndexFor(el) {
    for (var i = 0; i < slides.length; i++) {
      if (slides[i] === el || slides[i].contains(el)) return i;
    }
    return -1;
  }

  function updateUI() {
    if (indicator) {
      indicator.textContent = (current + 1) + " / " + slides.length;
    }
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === slides.length - 1;
    if (progress && inBookMode()) {
      progress.style.width = (100 * (current + 1) / slides.length).toFixed(2) + "%";
    }
    var id = slides[current].id;
    navLinks.forEach(function (a) {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  /* ---------------- scroll mode behaviour ---------------- */

  function onScroll() {
    if (inBookMode()) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop;
    if (progress && max > 0) {
      progress.style.width = (100 * y / max).toFixed(2) + "%";
    }
    if (toTop) toTop.classList.toggle("show", y > 900);
    var cur = null;
    for (var i = 0; i < slides.length; i++) {
      if (slides[i].getBoundingClientRect().top <= 120) cur = slides[i];
    }
    navLinks.forEach(function (a) {
      a.classList.toggle("active", cur && a.getAttribute("href") === "#" + cur.id);
    });
  }

  /* ---------------- events ---------------- */

  window.addEventListener("scroll", onScroll, { passive: true });

  if (prevBtn) prevBtn.addEventListener("click", function () { flip(-1); });
  if (nextBtn) nextBtn.addEventListener("click", function () { flip(1); });
  if (toTop) toTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  if (modeToggle) modeToggle.addEventListener("click", function () {
    setMode(!inBookMode(), true);
  });

  document.addEventListener("keydown", function (e) {
    if (!inBookMode()) return;
    if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); flip(1); }
    if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); flip(-1); }
    if (e.key === "Home") { e.preventDefault(); goTo(0); }
    if (e.key === "End") { e.preventDefault(); goTo(slides.length - 1); }
  });

  /* Swipe to flip (book mode) */
  var touchX = null, touchY = null;
  document.addEventListener("touchstart", function (e) {
    touchX = e.touches[0].clientX; touchY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", function (e) {
    if (!inBookMode() || touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    var dy = e.changedTouches[0].clientY - touchY;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) flip(dx < 0 ? 1 : -1);
    touchX = touchY = null;
  }, { passive: true });

  /* In-page anchors: in book mode, flip to the page containing the target */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || !inBookMode()) return;
    var target = document.getElementById(a.getAttribute("href").slice(1));
    if (!target) return;
    var idx = slideIndexFor(target);
    if (idx < 0) return;
    e.preventDefault();
    goTo(idx);
    setTimeout(function () {
      if (target !== slides[idx]) {
        target.scrollIntoView({ block: "start", behavior: "smooth" });
      } else {
        slides[idx].scrollTop = 0;
      }
      history.replaceState(null, "", "#" + target.id);
    }, 580);
  });

  /* Print: force linear flow, restore afterwards; open archive groups */
  var wasBook = false;
  var toggledDetails = [];
  window.addEventListener("beforeprint", function () {
    wasBook = inBookMode();
    if (wasBook) setMode(false, false);
    toggledDetails = [];
    document.querySelectorAll("details:not([open])").forEach(function (d) {
      d.setAttribute("open", "");
      toggledDetails.push(d);
    });
  });
  window.addEventListener("afterprint", function () {
    toggledDetails.forEach(function (d) { d.removeAttribute("open"); });
    toggledDetails = [];
    if (wasBook) setMode(true, false);
  });

  /* Resize: drop out of book mode on narrow screens, restore on wide */
  window.addEventListener("resize", function () {
    if (inBookMode() && !wideEnough()) setMode(false, false);
  });

  /* ---------------- init ---------------- */

  var saved = null;
  try { saved = localStorage.getItem("fi-reader-mode"); } catch (e) {}
  var startBook = saved ? saved === "book" : true; /* book mode is the default */

  /* If the URL has a hash, start on that page */
  if (location.hash) {
    var t = document.getElementById(location.hash.slice(1));
    var idx = t ? slideIndexFor(t) : -1;
    if (idx >= 0) current = idx;
  }

  setMode(startBook, false);
  onScroll();
})();
