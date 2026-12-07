/* ==========================================================================
   Creekside Haven — site interactions
   Vanilla JS, no build step, no dependencies.
   ========================================================================== */
(function () {
  "use strict";

  /* ------------------------- Mobile navigation ------------------------- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* --------------------------- Scroll reveal --------------------------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("in"); });
  }

  /* ---------------------------- Year stamp ----------------------------- */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ------------------- Filter chips (plans and gallery) ----------------- */
  document.querySelectorAll("[data-filter-target]").forEach(function (bar) {
    var items = document.querySelectorAll(bar.getAttribute("data-filter-target"));
    var emptySel = bar.getAttribute("data-filter-empty");
    var empty = emptySel ? document.querySelector(emptySel) : null;

    bar.addEventListener("click", function (ev) {
      var chip = ev.target.closest(".chip");
      if (!chip) return;
      var want = chip.getAttribute("data-filter");
      bar.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c === chip ? "true" : "false");
      });
      var shown = 0;
      items.forEach(function (item) {
        var cats = (item.getAttribute("data-cat") || "").split(" ");
        var match = want === "all" || cats.indexOf(want) !== -1;
        item.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.hidden = shown !== 0;
    });
  });

  /* ------------------------------ Lightbox ------------------------------ */
  var lightbox = document.getElementById("lightbox");
  if (lightbox) {
    var lbArt = lightbox.querySelector("[data-lightbox-art]");
    var lbCap = lightbox.querySelector("figcaption");
    var lastFocus = null;

    var openLightbox = function (shot) {
      var art = shot.querySelector("img, svg");
      var cap = shot.querySelector("figcaption");
      if (!art) return;
      lastFocus = shot;
      lbArt.innerHTML = art.outerHTML;
      lbCap.textContent = cap ? cap.textContent : "";
      lightbox.classList.add("open");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close").focus();
    };
    var closeLightbox = function () {
      lightbox.classList.remove("open");
      lbArt.innerHTML = "";
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };

    document.querySelectorAll(".shot").forEach(function (shot) {
      shot.addEventListener("click", function () { openLightbox(shot); });
    });
    lightbox.addEventListener("click", function (ev) {
      if (ev.target === lightbox || ev.target.closest(".lightbox-close")) closeLightbox();
    });
    document.addEventListener("keydown", function (ev) {
      if (ev.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
    });
  }

  /* ------------------- Forms: front-end confirmation -------------------- */
  /* The tour form only claims to have sent something when it actually has.
     Put a form service URL in data-endpoint and it POSTs there and reports
     what came back; leave it empty and it says it is not connected and sends
     the visitor to the phone, rather than inventing a confirmation nobody
     will act on. See creekside-haven/README.md. */
  /* Analytics events. Page views arrive on their own; these are the two things
     that actually count as a lead here, and neither is a page view: the tour
     form being accepted, and somebody tapping the phone number. Without the
     second, phone leads are invisible and a listing that only produces calls
     looks like a listing that produced nothing.

     Guarded, because gtag is absent if the tag is blocked or removed, and a
     missing analytics call must never break a form. */
  function track(name, params) {
    if (typeof window.gtag === "function") { window.gtag("event", name, params || {}); }
  }

  /* Listening on pointerdown rather than click, because tapping a tel: link
     hands the page to the dialer and an event fired on click can be lost in
     that handoff -- the one case where the tap matters most. pointerdown runs
     before any navigation starts. The dedupe stops the click that follows the
     same press from counting twice, and transport_type beacon asks the browser
     to deliver the request even if the page goes away mid-flight. */
  var lastTel = 0;
  function telDown(e) {
    var tel = e.target && e.target.closest && e.target.closest('a[href^="tel:"]');
    if (!tel) { return; }
    var now = Date.now();
    if (now - lastTel < 1000) { return; }
    lastTel = now;
    track("phone_click", {
      link_url: tel.getAttribute("href"),
      transport_type: "beacon"
    });
  }
  document.addEventListener("pointerdown", telDown);
  /* Fallback for anything without pointer events. */
  document.addEventListener("click", telDown);

  document.querySelectorAll("form[data-tour-form]").forEach(function (form) {
    var fail = form.querySelector(".form-error");
    var offline = form.querySelector(".form-offline");

    function show(el) {
      [fail, offline].forEach(function (n) { if (n) n.classList.remove("show"); });
      if (!el) return;
      el.classList.add("show");
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      if (!form.reportValidity()) return;

      var endpoint = form.getAttribute("data-endpoint");
      if (!endpoint) { show(offline); return; }

      var btn = form.querySelector("button[type='submit']");
      var label = btn ? btn.textContent : "";
      if (btn) { btn.disabled = true; btn.textContent = "Sending\u2026"; }

      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        /* A 200 is not the same as a send. Form services answer 200 with
           {"success": false} when an endpoint is not activated yet or the
           submission was rejected, so the body gets a look before anyone is
           told their request went through. */
        return res.text().then(function (raw) {
          var data = null;
          try { data = JSON.parse(raw); } catch (e) { data = null; }
          /* An unreadable body counts as a refusal, not a send. This endpoint
             answers with JSON under a text/html content-type, so an HTML error
             page arriving with a 200 is not a hypothetical: the old code read
             res.json(), fell back to null when parsing failed, found nothing
             that looked refused, and thanked the visitor for a message that
             never left. A lead lost in silence is worse than a lead that sees
             a red box and phones instead. */
          var refused = !data || data.success === false || data.success === "false" ||
                        data.ok === false || !!data.error;
          if (!res.ok || refused) {
            /* Left in deliberately: when this breaks again, the body is the
               only thing that says why, and it is gone once the tab closes. */
            if (window.console) { console.error("Tour form refused:", res.status, raw); }
            /* ...and the console is no use to somebody on a phone, or on a Mac
               where F12 is a system key. With ?debug=1 the same reason is
               printed under the error box, where anybody can read it off and
               send it on. Ordinary visitors never pass that parameter and so
               never see it. */
            if (/[?&]debug=1\b/.test(window.location.search) && fail) {
              var dbg = fail.querySelector(".form-debug") || document.createElement("p");
              dbg.className = "form-debug";
              dbg.textContent = "Endpoint said (" + res.status + "): " + String(raw).slice(0, 400);
              fail.appendChild(dbg);
            }
            throw new Error("rejected");
          }
          /* Only now, past the body check, is the request actually delivered.
             The confirmation lives on its own page so that every ad platform
             has a URL to count -- none of them can see an inline message. The
             tour_request event moved there with it, where arriving is the
             proof and nothing can be lost to this navigation. */
          form.reset();
          window.location.href = "thank-you.html";
          return;
        });
      }).catch(function () {
        show(fail);
      }).then(function () {
        if (btn) { btn.disabled = false; btn.textContent = label; }
      });
    });
  });

  /* --------------------------- Hero slideshow -------------------------- */
  /* Three photographs in a fixed box, crossfading. The rules it has to keep:
     the layout never moves, autoplay stops for anyone hovering, tabbing
     through it, or asking for reduced motion, and a visitor who presses pause
     stays paused -- leaving a hover is not consent to start moving again. */
  document.querySelectorAll("[data-slideshow]").forEach(function (root) {
    var slides = root.querySelectorAll(".slide");
    if (slides.length < 2) { return; }

    var live = root.querySelector("[data-slides]");
    var dots = root.parentNode.querySelectorAll(".slide-dot");
    var toggle = root.parentNode.querySelector("[data-toggle]");
    var caption = root.parentNode.querySelector("[data-caption]");
    var delay = parseInt(root.getAttribute("data-interval"), 10) || 7000;
    var reduced = window.matchMedia &&
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    var index = 0;
    var timer = null;
    var userPaused = reduced;   /* reduced motion starts paused, and stays paused */
    var held = false;           /* hover or focus: a temporary hold, not a choice */

    function show(next) {
      index = (next + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle("is-active", i === index); });
      dots.forEach(function (d, i) {
        d.classList.toggle("is-active", i === index);
        if (i === index) { d.setAttribute("aria-current", "true"); }
        else { d.removeAttribute("aria-current"); }
      });
      /* The disclosure belongs to the staged photographs only. It is hidden
         with visibility, not display, so the figure keeps its height. */
      if (caption) {
        caption.classList.toggle("is-hidden",
          slides[index].getAttribute("data-staged") !== "true");
      }
    }

    function tick() { show(index + 1); }

    /* Set the opening state from data-staged rather than trusting the markup.
       The first slide is not always a staged one, and when it is not, the
       disclosure must start hidden. */
    show(0);

    function run() {
      stop();
      if (userPaused || held) { return; }
      timer = window.setInterval(tick, delay);
      if (live) { live.setAttribute("aria-live", "off"); }
    }
    function stop() {
      if (timer) { window.clearInterval(timer); timer = null; }
      /* Announce changes only when nothing is moving on its own, which is the
         only time an announcement is useful rather than a stream of noise. */
      if (live) { live.setAttribute("aria-live", "polite"); }
    }

    function hold(on) { held = on; if (on) { stop(); } else { run(); } }

    root.addEventListener("mouseenter", function () { hold(true); });
    root.addEventListener("mouseleave", function () { hold(false); });
    /* focusin/focusout rather than focus: these bubble, so tabbing to an arrow
       or a dot inside the slideshow counts. */
    var bar = root.parentNode;
    bar.addEventListener("focusin", function () { hold(true); });
    bar.addEventListener("focusout", function (e) {
      if (!bar.contains(e.relatedTarget)) { hold(false); }
    });

    var prev = root.querySelector("[data-prev]");
    var next = root.querySelector("[data-next]");
    if (prev) { prev.addEventListener("click", function () { show(index - 1); run(); }); }
    if (next) { next.addEventListener("click", function () { show(index + 1); run(); }); }
    dots.forEach(function (d, i) {
      d.addEventListener("click", function () { show(i); run(); });
    });

    function paint() {
      root.parentNode.classList.toggle("slideshow-paused", userPaused);
      if (toggle) {
        toggle.setAttribute("aria-label",
          userPaused ? "Play photograph rotation" : "Pause photograph rotation");
      }
    }
    if (toggle) {
      toggle.addEventListener("click", function () {
        userPaused = !userPaused;
        paint();
        run();
      });
    }

    show(0);
    paint();
    run();
  });

  /* ----------------------- Welcome offer pop-up ------------------------ */
  /* A native <dialog> rather than a hand-rolled overlay, because showModal()
     already gives the three things a pop-up gets wrong: the rest of the page
     is made inert, focus is trapped inside and then returned to wherever it
     was, and Escape closes. What is left to add is the backdrop click, the
     once-per-session rule, and not firing at all where showModal is missing --
     an old browser then simply never sees the offer, which is better than a
     card it cannot dismiss. */
  var welcome = document.querySelector("dialog.welcome");
  if (welcome && typeof welcome.showModal === "function" &&
      !welcome.hasAttribute("data-welcome-off")) {
    var wKey = welcome.getAttribute("data-welcome-key") || "welcome";
    var wDelay = parseInt(welcome.getAttribute("data-welcome-delay"), 10);
    var wSeen = false;
    /* sessionStorage throws outright in some privacy modes, so a failure to
       read it counts as "not seen" and a failure to write it as "show again
       next page". Either beats a script error. */
    try { wSeen = sessionStorage.getItem(wKey) === "1"; } catch (err) { wSeen = false; }

    if (!wSeen) {
      window.setTimeout(function () {
        if (welcome.open) { return; }
        welcome.showModal();
        track("promo_view", { promo_name: wKey });
        try { sessionStorage.setItem(wKey, "1"); } catch (err) { /* nothing to do */ }
      }, isNaN(wDelay) ? 1400 : wDelay);
    }

    /* The close button is a plain button now, so closing is this handler's
       job. It used to submit a method="dialog" form, which GA4 counted as a
       form_submit on every dismissal. */
    var wClose = welcome.querySelector(".welcome-close");
    if (wClose) {
      wClose.addEventListener("click", function () { welcome.close(); });
    }

    /* The card is a child of the dialog and the dialog carries no padding of
       its own, so the only click that can land on the dialog itself is one on
       the backdrop. */
    welcome.addEventListener("click", function (ev) {
      if (ev.target === welcome) { welcome.close(); }
    });
  }

  /* ------------- Prefill the plan select from a ?plan= param ------------ */
  var planParam = new URLSearchParams(window.location.search).get("plan");
  if (planParam) {
    document.querySelectorAll("select[name='plan']").forEach(function (sel) {
      Array.prototype.forEach.call(sel.options, function (opt) {
        if (opt.value.toLowerCase() === planParam.toLowerCase()) sel.value = opt.value;
      });
    });
  }
})();
