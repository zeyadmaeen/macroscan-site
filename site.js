(function () {
  var root = document.documentElement;
  var navToggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var themeButton = document.querySelector(".theme-toggle");
  var themeMeta = document.querySelector('meta[name="theme-color"]');
  var navLabel = navToggle ? navToggle.querySelector(".sr-only") : null;

  function closeNav() {
    if (!navToggle || !nav) return;
    navToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("nav-open");
    if (navLabel) navLabel.textContent = "Open menu";
  }

  function openNav() {
    navToggle.setAttribute("aria-expanded", "true");
    nav.classList.add("is-open");
    document.body.classList.add("nav-open");
    if (navLabel) navLabel.textContent = "Close menu";
  }

  if (navToggle && nav) {
    navToggle.addEventListener("click", function () {
      if (navToggle.getAttribute("aria-expanded") === "true") closeNav();
      else openNav();
    });

    nav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 980) closeNav();
    });
  }

  function currentTheme() {
    var chosen = root.getAttribute("data-theme");
    if (chosen === "dark" || chosen === "light") return chosen;
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function syncThemeControls() {
    var dark = currentTheme() === "dark";
    if (themeButton) {
      themeButton.setAttribute("aria-pressed", dark ? "true" : "false");
      themeButton.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    }
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#101614" : "#f5f7f6");
  }

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("macroscan-theme", next);
      } catch (err) {
        /* Storage can be blocked. The choice still applies for this visit. */
      }
      syncThemeControls();
    });
  }

  var themeQuery = window.matchMedia("(prefers-color-scheme: dark)");
  if (themeQuery.addEventListener) {
    themeQuery.addEventListener("change", function () {
      if (!root.getAttribute("data-theme")) syncThemeControls();
    });
  }

  syncThemeControls();

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var nodes = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -8% 0px" }
    );
    nodes.forEach(function (node, index) {
      node.style.transitionDelay = (index % 3) * 70 + "ms";
      observer.observe(node);
    });
  } else {
    nodes.forEach(function (node) {
      node.classList.add("is-in");
    });
  }
})();
