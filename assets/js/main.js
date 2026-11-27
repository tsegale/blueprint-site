/* Blueprint Technologies cc -- shared behaviour */
(function () {
  "use strict";

  /* Mobile navigation ----------------------------------------------------- */
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");

  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = document.body.classList.toggle("menu-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("menu-open")) {
        document.body.classList.remove("menu-open");
        burger.setAttribute("aria-expanded", "false");
        burger.focus();
      }
    });
  }

  /* Sticky header state --------------------------------------------------- */
  var header = document.querySelector(".header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-stuck", window.scrollY > 12);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* Scroll reveal --------------------------------------------------------- */
  var items = document.querySelectorAll(".reveal");
  if (items.length) {
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("in"); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
      items.forEach(function (el) { io.observe(el); });
    }
  }

  /* Count-up statistics --------------------------------------------------- */
  var nums = document.querySelectorAll("[data-count]");
  if (nums.length && "IntersectionObserver" in window) {
    var counter = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        counter.unobserve(entry.target);

        var el = entry.target;
        var target = parseInt(el.getAttribute("data-count"), 10);
        var started = null;
        el.textContent = "0";

        var step = function (now) {
          if (!started) started = now;
          var p = Math.min((now - started) / 1400, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(target * eased).toString();
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });
    nums.forEach(function (el) { counter.observe(el); });
  }

  /* Ticker: duplicate the track so the loop is seamless -------------------- */
  var track = document.querySelector(".ticker__track");
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  /* Contact form: compose a mail draft ------------------------------------ */
  var form = document.querySelector("[data-mailto]");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = [
        "Name: " + (data.get("name") || ""),
        "Company: " + (data.get("company") || ""),
        "Email: " + (data.get("email") || ""),
        "Phone: " + (data.get("phone") || ""),
        "Service: " + (data.get("service") || ""),
        "",
        data.get("message") || ""
      ];
      window.location.href =
        "mailto:" + form.getAttribute("data-mailto") +
        "?subject=" + encodeURIComponent("Quotation request: " + (data.get("service") || "General enquiry")) +
        "&body=" + encodeURIComponent(lines.join("\n"));
    });
  }

  /* Current year ---------------------------------------------------------- */
  var year = document.querySelectorAll("[data-year]");
  year.forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* Interactive depth: subtle 3D card tilt & hero parallax ---------------- */
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!reduceMotion && canHover) {
    var tiltCards = document.querySelectorAll(".svc, .card, .ind");
    tiltCards.forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var px = x / rect.width - 0.5;
        var py = y / rect.height - 0.5;
        var maxDeg = card.classList.contains("svc--wide") ? 1.8 : 2.8;
        card.style.setProperty("--rx", (-py * maxDeg).toFixed(2) + "deg");
        card.style.setProperty("--ry", (px * maxDeg).toFixed(2) + "deg");
        card.style.setProperty("--mx", Math.round(x) + "px");
        card.style.setProperty("--my", Math.round(y) + "px");
      });

      card.addEventListener("pointerleave", function () {
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  }

  if (!reduceMotion) {
    var bgLayer = document.querySelector(".hero__bg, .phead__bg");
    if (bgLayer) {
      var ticking = false;
      var updateParallax = function () {
        var y = window.scrollY;
        if (y < 900) {
          bgLayer.style.transform = "translate3d(0, " + (y * 0.22).toFixed(1) + "px, 0)";
        }
        ticking = false;
      };
      window.addEventListener("scroll", function () {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      }, { passive: true });
    }
  }
})();
