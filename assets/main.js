/* Copyright (c) 2026 Abdul Aziz. All rights reserved. Not open source.
   No copying, reuse, or substantially similar derivation: see LICENSE. */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  var MAIL_TO = "info@zaymariconic.com";
  var WHATSAPP = "https://wa.me/966558046331";

  /* ---------- header state + scroll progress ---------- */

  var header = document.querySelector("[data-header]");
  var progress = document.querySelector("[data-progress]");
  var scrollFrame = 0;

  function onScrollFrame() {
    scrollFrame = 0;
    var y = window.scrollY || window.pageYOffset;
    if (header) {
      header.classList.toggle("is-scrolled", y > 12);
    }
    if (progress) {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(y / max, 1) : 0;
      progress.style.transform = "scaleX(" + ratio.toFixed(4) + ")";
    }
    updateParallax();
  }

  function requestScroll() {
    if (!scrollFrame) {
      scrollFrame = window.requestAnimationFrame(onScrollFrame);
    }
  }

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll);

  /* ---------- hero parallax ---------- */

  var parallaxItems = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));

  function updateParallax() {
    if (!parallaxItems.length || reduceMotion.matches || window.innerWidth < 900) {
      return;
    }
    var y = window.scrollY || window.pageYOffset;
    if (y > window.innerHeight * 1.2) {
      return;
    }
    parallaxItems.forEach(function (item) {
      item.style.transform = "translate3d(0," + (y * 0.16).toFixed(2) + "px,0)";
    });
  }

  /* ---------- reveal on scroll ---------- */

  var revealItems = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));

  if ("IntersectionObserver" in window && !reduceMotion.matches) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-in");
    });
  }

  /* ---------- fragment landings ---------- */

  /* A target that is still in its reveal pre-state moves by the pre-state
     offset while the browser is scrolling to it, so it ends up under the
     sticky header. Snap it into place, then re-seat if anything shifted. */
  var seatInterruptedAt = 0;

  function markSeatInterrupt() {
    seatInterruptedAt = Date.now();
  }

  window.addEventListener("wheel", markSeatInterrupt, { passive: true });
  window.addEventListener("touchstart", markSeatInterrupt, { passive: true });
  window.addEventListener("keydown", function (event) {
    if (/^(ArrowUp|ArrowDown|PageUp|PageDown|Home|End| |Spacebar)$/.test(event.key)) {
      markSeatInterrupt();
    }
  });

  function snapReveal(hash) {
    if (!hash || hash.length < 2) {
      return null;
    }
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) {
      return null;
    }
    [el].concat(Array.prototype.slice.call(el.querySelectorAll("[data-reveal]"))).forEach(function (node) {
      if (!node.hasAttribute("data-reveal") || node.classList.contains("is-in")) {
        return;
      }
      node.style.transition = "none";
      node.classList.add("is-in");
      window.requestAnimationFrame(function () {
        node.style.transition = "";
      });
    });
    return el;
  }

  function seatFragment(el) {
    if (!el) {
      return;
    }
    var header = document.querySelector("[data-header]");
    var pad = (header ? header.getBoundingClientRect().height : 0) + 14;
    var top = el.getBoundingClientRect().top;
    if (top >= pad - 1 || top < -320) {
      return;
    }
    var root = document.documentElement;
    var was = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    window.scrollTo(0, window.scrollY + top - pad);
    root.style.scrollBehavior = was;
  }

  var seatTimer = null;

  function seatAfterScrollSettles(hash) {
    var last = -1;
    var same = 0;
    var elapsed = 0;
    window.clearInterval(seatTimer);
    seatTimer = window.setInterval(function () {
      elapsed += 120;
      var y = Math.round(window.scrollY);
      if (y === last) {
        same += 1;
      } else {
        same = 0;
        last = y;
      }
      if (same < 2 && elapsed < 3000) {
        return;
      }
      window.clearInterval(seatTimer);
      if (seatInterruptedAt > 0) {
        return;
      }
      seatFragment(snapReveal(hash));
    }, 120);
  }

  document.addEventListener("click", function (event) {
    var link = event.target && event.target.closest ? event.target.closest('a[href^="#"]') : null;
    var hash = link ? link.getAttribute("href") : null;
    if (!hash || hash.length < 2) {
      return;
    }
    seatInterruptedAt = 0;
    snapReveal(hash);
    seatAfterScrollSettles(hash);
  });

  window.addEventListener("hashchange", function () {
    seatInterruptedAt = 0;
    snapReveal(window.location.hash);
    seatAfterScrollSettles(window.location.hash);
  });

  if (window.location.hash) {
    seatFragment(snapReveal(window.location.hash));
    window.addEventListener("load", function () {
      seatFragment(snapReveal(window.location.hash));
    });
  }

  /* ---------- animated counters ---------- */

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));

  function runCounter(el) {
    var target = parseInt(el.getAttribute("data-count"), 10) || 0;
    var suffix = el.getAttribute("data-suffix") || "";
    if (reduceMotion.matches) {
      el.textContent = target + suffix;
      return;
    }
    var start = null;
    var duration = 1100;

    function tick(timestamp) {
      if (start === null) {
        start = timestamp;
      }
      var p = Math.min((timestamp - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) {
        window.requestAnimationFrame(tick);
      }
    }
    window.requestAnimationFrame(tick);
  }

  if (counters.length) {
    if ("IntersectionObserver" in window) {
      var counterObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCounter(entry.target);
              counterObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.6 }
      );
      counters.forEach(function (item) {
        counterObserver.observe(item);
      });
    } else {
      counters.forEach(runCounter);
    }
  }

  /* ---------- mobile drawer ---------- */

  var drawer = document.querySelector("[data-drawer]");
  var openBtn = document.querySelector("[data-menu-open]");
  var closeBtns = Array.prototype.slice.call(document.querySelectorAll("[data-drawer-close]"));
  var lastFocused = null;

  function drawerFocusables() {
    if (!drawer) {
      return [];
    }
    return Array.prototype.slice
      .call(drawer.querySelectorAll("a[href], button:not([disabled])"))
      .filter(function (el) {
        return el.offsetParent !== null;
      });
  }

  function openDrawer() {
    if (!drawer) {
      return;
    }
    lastFocused = document.activeElement;
    drawer.hidden = false;
    document.body.classList.add("is-locked");
    if (openBtn) {
      openBtn.setAttribute("aria-expanded", "true");
    }
    window.requestAnimationFrame(function () {
      drawer.classList.add("is-open");
      var closeBtn = drawer.querySelector(".drawer__close");
      if (closeBtn) {
        closeBtn.focus();
      }
    });
  }

  function closeDrawer() {
    if (!drawer) {
      return;
    }
    drawer.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    if (openBtn) {
      openBtn.setAttribute("aria-expanded", "false");
    }
    window.setTimeout(function () {
      drawer.hidden = true;
      if (lastFocused && document.contains(lastFocused)) {
        lastFocused.focus();
      } else if (openBtn) {
        openBtn.focus();
      }
    }, reduceMotion.matches ? 0 : 320);
  }

  if (drawer && openBtn) {
    openBtn.addEventListener("click", openDrawer);
    closeBtns.forEach(function (btn) {
      btn.addEventListener("click", closeDrawer);
    });
    drawer.addEventListener("click", function (event) {
      var link = event.target.closest ? event.target.closest("a[href]") : null;
      if (link && drawer.contains(link)) {
        closeDrawer();
      }
    });
    document.addEventListener("keydown", function (event) {
      if (drawer.hidden) {
        return;
      }
      if (event.key === "Escape") {
        closeDrawer();
        return;
      }
      if (event.key === "Tab") {
        var items = drawerFocusables();
        if (!items.length) {
          return;
        }
        var first = items[0];
        var last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1080 && !drawer.hidden) {
        closeDrawer();
      }
    });
  }

  /* ---------- smooth anchor scrolling with sticky offset ---------- */

  document.addEventListener("click", function (event) {
    var link = event.target.closest ? event.target.closest('a[href^="#"]') : null;
    if (!link || link.classList.contains("skip-link")) {
      return;
    }
    var id = link.getAttribute("href");
    if (!id || id === "#") {
      return;
    }
    var target = document.querySelector(id);
    if (!target) {
      return;
    }
    event.preventDefault();
    var offset = header ? header.getBoundingClientRect().height + 12 : 0;
    var top = target.getBoundingClientRect().top + window.pageYOffset - offset;
    window.scrollTo({ top: top, behavior: reduceMotion.matches ? "auto" : "smooth" });
    if (history.replaceState) {
      history.replaceState(null, "", id);
    }
  });

  /* ---------- quote forms ---------- */

  var forms = Array.prototype.slice.call(document.querySelectorAll("[data-quote-form]"));

  function fieldWrap(input) {
    return input.closest(".field");
  }

  function errorNode(input) {
    var wrap = fieldWrap(input);
    return wrap ? wrap.querySelector("[data-error-for]") : null;
  }

  function setError(input, message) {
    var node = errorNode(input);
    input.setAttribute("aria-invalid", "true");
    if (node) {
      var copy = node.querySelector("span");
      if (copy && message) {
        copy.textContent = message;
      }
      node.classList.add("is-visible");
    }
  }

  function clearError(input) {
    var node = errorNode(input);
    input.removeAttribute("aria-invalid");
    if (node) {
      node.classList.remove("is-visible");
    }
  }

  function validateFile(input) {
    var files = input.files;
    var file = files && files.length ? files[0] : null;

    if (!file) {
      if (input.required) {
        setError(input, "Attach your CV as a PDF or Word document.");
        return false;
      }
      clearError(input);
      return true;
    }

    if (!/\.(pdf|doc|docx)$/i.test(file.name)) {
      setError(input, "Only PDF, DOC or DOCX files can be read — please export your CV and try again.");
      return false;
    }

    var maxMb = parseFloat(input.getAttribute("data-max-mb"), 10) || 5;
    if (file.size > maxMb * 1024 * 1024) {
      setError(input, "That file is " + (file.size / 1048576).toFixed(1) + " MB. Keep it under " + maxMb + " MB.");
      return false;
    }

    clearError(input);
    return true;
  }

  function validateInput(input) {
    if (input.type === "file") {
      return validateFile(input);
    }

    var value = (input.value || "").trim();
    var name = input.getAttribute("name");

    if (input.required && !value) {
      setError(input, name === "message" ? "Give us a short description of the work." : "This field is required.");
      return false;
    }
    if (!value) {
      clearError(input);
      return true;
    }
    if (input.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) {
      setError(input, "Enter a valid email address, for example name@company.com.");
      return false;
    }
    if (input.type === "tel" && value.replace(/[^0-9]/g, "").length < 7) {
      setError(input, "Enter a phone number with at least 7 digits.");
      return false;
    }
    if (name === "message" && value.length < 12) {
      setError(input, "Add a little more detail so we can assess the scope.");
      return false;
    }
    clearError(input);
    return true;
  }

  function labelOf(form, el) {
    var lab = el.id ? form.querySelector('label[for="' + el.id + '"]') : null;
    if (!lab) {
      var wrap = el.closest(".field");
      lab = wrap ? wrap.querySelector(".field__label") : null;
    }
    if (!lab) {
      return el.getAttribute("name").replace(/_/g, " ");
    }
    return lab.textContent.replace(/\*/g, "").trim();
  }

  function composeEnquiry(form) {
    var lines = [];
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.disabled || el.type === "submit" || el.type === "button") {
        return;
      }
      var value = "";
      if (el.type === "file") {
        var file = el.files && el.files[0];
        if (file) {
          value = file.name + " — attach it manually in your mail app";
        }
      } else if (el.type === "checkbox") {
        if (el.checked) {
          value = "Yes";
        }
      } else if (el.type === "radio") {
        if (el.checked) {
          value = el.value;
        }
      } else if (el.tagName === "SELECT") {
        var opt = el.options[el.selectedIndex];
        value = opt ? opt.textContent.trim() : "";
      } else {
        value = (el.value || "").trim();
      }
      if (value) {
        lines.push(labelOf(form, el) + ": " + value);
      }
    });
    return lines.join("\n");
  }

  function mailHref(subject, body) {
    var capped = body.length > 1600 ? body.slice(0, 1597) + "..." : body;
    return "mailto:" + MAIL_TO +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(capped + "\n\n— sent from zaymariconic.com");
  }

  function copyText(text, done) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(fallbackCopy(text)); });
      return;
    }
    done(fallbackCopy(text));
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    return ok;
  }

  forms.forEach(function (form) {
    var card = form.closest(".form-card");
    var success = card ? card.querySelector("[data-form-success]") : null;
    var successCopy = success ? success.querySelector("[data-success-copy]") : null;
    var resetBtn = success ? success.querySelector("[data-form-reset]") : null;
    var inputs = Array.prototype.slice.call(form.querySelectorAll(".control"));

    inputs.forEach(function (input) {
      input.addEventListener("blur", function () {
        if (input.value.trim() !== "" || input.required) {
          validateInput(input);
        }
      });
      input.addEventListener("input", function () {
        if (input.getAttribute("aria-invalid") === "true") {
          validateInput(input);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var firstInvalid = null;

      inputs.forEach(function (input) {
        var ok = validateInput(input);
        if (!ok && !firstInvalid) {
          firstInvalid = input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var submit = form.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = true;
        submit.setAttribute("aria-busy", "true");
      }

      var body = composeEnquiry(form);
      var nameInput = form.querySelector('[name="name"]');
      var fullName = nameInput ? nameInput.value.trim() : "";
      var firstName = fullName ? fullName.split(/\s+/)[0] : "";
      var prefix = form.getAttribute("data-mail-subject") || "Enquiry";
      var subject = fullName ? prefix + " — " + fullName : prefix;

      if (success) {
        success.setAttribute("data-enquiry-text", subject + "\n\n" + body);
        var wa = success.querySelector("[data-wa-handoff]");
        if (wa) {
          wa.href = WHATSAPP + "?text=" + encodeURIComponent(subject + "\n\n" + body);
        }
      }

      window.setTimeout(function () {
        if (submit) {
          submit.disabled = false;
          submit.removeAttribute("aria-busy");
        }
        form.hidden = true;
        if (success) {
          success.hidden = false;
          if (successCopy) {
            successCopy.textContent = firstName
              ? "Thank you, " + firstName + ". Your mail app should now be open with this enquiry written out — press send there and it reaches us directly."
              : "Your mail app should now be open with this enquiry written out — press send there and it reaches us directly.";
          }
          success.focus();
        }
        window.location.href = mailHref(subject, body);
      }, reduceMotion.matches ? 0 : 500);
    });

    if (success) {
      var againBtn = success.querySelector("[data-mail-again]");
      var copyBtn = success.querySelector("[data-copy-details]");
      var status = success.querySelector("[data-copy-status]");

      if (againBtn) {
        againBtn.addEventListener("click", function () {
          var name = form.querySelector('[name="name"]');
          var who = name ? name.value.trim() : "";
          var subjectText = (form.getAttribute("data-mail-subject") || "Enquiry") + (who ? " — " + who : "");
          window.location.href = mailHref(subjectText, composeEnquiry(form));
          if (status) {
            status.textContent = "Opened your mail app again.";
          }
        });
      }

      if (copyBtn) {
        copyBtn.addEventListener("click", function () {
          copyText(success.getAttribute("data-enquiry-text") || composeEnquiry(form), function (ok) {
            if (status) {
              status.textContent = ok
                ? "Details copied — paste them into an email or WhatsApp."
                : "Select the text below and copy it manually.";
            }
          });
        });
      }
    }

    if (resetBtn && success) {
      resetBtn.addEventListener("click", function () {
        form.reset();
        inputs.forEach(clearError);
        var st = success.querySelector("[data-copy-status]");
        if (st) {
          st.textContent = "";
        }
        success.hidden = true;
        form.hidden = false;
        var firstInput = form.querySelector(".control");
        if (firstInput) {
          firstInput.focus();
        }
      });
    }
  });

  /* ---------- site search ---------- */

  var searchRoot = document.querySelector("[data-search]");
  var searchOpenBtns = Array.prototype.slice.call(document.querySelectorAll("[data-search-open]"));
  var searchCloseBtn = document.querySelector("[data-search-close]");
  var searchInput = document.querySelector("[data-search-input]");
  var searchResults = document.querySelector("[data-search-results]");
  var searchLastFocus = null;

  var SEARCH_INDEX = [
    { t: "Home", c: "Page", u: "index.html", k: "zaymar iconic trusted partner industrial excellence" },
    { t: "About Zaymar Iconic", c: "Page", u: "about.html", k: "company vision 2030 story values dammam" },
    { t: "All services", c: "Page", u: "services.html", k: "capabilities list industrial" },
    { t: "Projects", c: "Page", u: "projects.html", k: "site work refinery turnaround case studies" },
    { t: "Careers", c: "Page", u: "careers.html", k: "jobs vacancies crew apply recruitment" },
    { t: "Contact & quotation request", c: "Page", u: "contact.html", k: "phone email form request quote" },
    { t: "Civil works", c: "Service", u: "services.html#civil", k: "civil concrete foundations structures yard" },
    { t: "Fabrication shop — pipe spools & structural welding", c: "Service", u: "services.html#fabrication", k: "spool welding shop fabrication structural" },
    { t: "Piping fabrication & site erection", c: "Service", u: "services.html#piping", k: "pipe erection alignment hydrotest spool" },
    { t: "Tanks prefabrication, construction & erection", c: "Service", u: "services.html#tanks", k: "tank jacking conventional storage api 650" },
    { t: "Shutdown & turnaround", c: "Service", u: "services.html#shutdown", k: "turnaround shutdown maintenance window planner" },
    { t: "Hydro torquing / tensioning", c: "Service", u: "services.html#torquing", k: "bolt torquing tensioning hydraulic flange bolting" },
    { t: "Cold cutting / flange facing", c: "Service", u: "services.html#cold-cutting", k: "cold cutting beveling flange facing line stopping 48 60 inch" },
    { t: "Dry industrial crystal cleaning", c: "Service", u: "services.html#cleaning", k: "dry ice blasting crystal cleaning degreasing" },
    { t: "Hydrotest / pneumatic testing", c: "Service", u: "services.html#testing", k: "pressure test hydrostatic pneumatic leak test" },
    { t: "Hydro jetting", c: "Service", u: "services.html#hydro-jetting", k: "water jetting high pressure cleaning descaling" },
    { t: "Blasting & painting", c: "Service", u: "services.html#coating", k: "sand blasting coating painting sa 2.5 epoxy" },
    { t: "Equipment rental & civil excavation", c: "Service", u: "services.html#rental", k: "rental excavator crane scaffolding tools" },
    { t: "Technical manpower supply", c: "Service", u: "services.html#manpower", k: "manpower inspectors fitters welders operators crew" },
    { t: "Sectors served", c: "Section", u: "index.html#sectors", k: "oil gas petrochemical cement power utilities water epc" },
    { t: "How we work", c: "Section", u: "index.html#process", k: "process method statement hse mobilisation handover" },
    { t: "Industrial expertise, global vision", c: "Section", u: "index.html#expertise", k: "certified crews calibrated tooling safety" },
    { t: "Safety & quality commitments", c: "Section", u: "about.html#values", k: "safety first quality zero compromise iso" },
    { t: "Request a quote", c: "Section", u: "index.html#quote", k: "scope enquiry price form" }
  ];

  function renderSearch(term) {
    if (!searchResults) {
      return;
    }
    var q = term.trim().toLowerCase();
    var hits = !q
      ? SEARCH_INDEX.slice(0, 6)
      : SEARCH_INDEX.filter(function (item) {
          return (item.t + " " + item.c + " " + item.k).toLowerCase().indexOf(q) > -1;
        }).slice(0, 8);

    searchResults.innerHTML = "";

    if (!hits.length) {
      var empty = document.createElement("p");
      empty.className = "search__empty";
      empty.textContent = "No match for “" + term.trim() + "”. Try torquing, tanks, careers or contact.";
      searchResults.appendChild(empty);
      return;
    }

    hits.forEach(function (item) {
      var link = document.createElement("a");
      link.className = "search__hit";
      link.href = item.u;
      link.setAttribute("role", "listitem");
      link.innerHTML =
        '<span class="search__hit-icon"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>' +
        '<span><span class="search__hit-crumb">' + item.c + '</span><span class="search__hit-title">' + item.t + "</span></span>";
      searchResults.appendChild(link);
    });
  }

  function openSearch() {
    if (!searchRoot) {
      return;
    }
    searchLastFocus = document.activeElement;
    searchRoot.classList.add("is-open");
    searchRoot.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
    renderSearch(searchInput ? searchInput.value : "");
    window.setTimeout(function () {
      if (searchInput) {
        searchInput.focus();
      }
    }, 60);
  }

  function closeSearch() {
    if (!searchRoot) {
      return;
    }
    searchRoot.classList.remove("is-open");
    searchRoot.setAttribute("aria-hidden", "true");
    if (!document.querySelector("[data-drawer].is-open")) {
      document.body.classList.remove("is-locked");
    }
    if (searchLastFocus && searchLastFocus.focus) {
      searchLastFocus.focus();
    }
  }

  searchOpenBtns.forEach(function (btn) {
    btn.addEventListener("click", openSearch);
  });

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }

  if (searchRoot) {
    searchRoot.addEventListener("click", function (event) {
      if (event.target === searchRoot) {
        closeSearch();
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearch(searchInput.value);
    });
    searchInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        var first = searchResults && searchResults.querySelector(".search__hit");
        if (first) {
          event.preventDefault();
          window.location.href = first.getAttribute("href");
        }
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && searchRoot && searchRoot.classList.contains("is-open")) {
      closeSearch();
    }
  });

  /* ---------- project gallery: capability filter + enlarge ---------- */

  var gallery = document.querySelector("[data-gallery]");

  if (gallery) {
    var isRtl = (document.documentElement.getAttribute("dir") || "").toLowerCase() === "rtl";
    var chips = Array.prototype.slice.call(gallery.querySelectorAll("[data-filter]"));
    var items = Array.prototype.slice.call(gallery.querySelectorAll("[data-shot-item]"));
    var triggers = Array.prototype.slice.call(gallery.querySelectorAll("[data-shot-item] .shot__btn"));
    var countEl = gallery.querySelector("[data-gallery-count]");
    var emptyEl = document.querySelector("[data-gallery-empty]");
    var shown = items.slice();
    var openItem = null;

    function readShot(item) {
      var img = item.querySelector("img");
      return {
        src: img ? img.getAttribute("src") : "",
        alt: img ? img.getAttribute("alt") || "" : "",
        title: (item.querySelector(".shot__title") || {}).textContent || "",
        cat: (item.querySelector(".shot__cat") || {}).textContent || "",
        note: (item.querySelector(".shot__note") || {}).textContent || ""
      };
    }

    function applyFilter(key) {
      shown = items.filter(function (item) {
        return key === "all" || item.getAttribute("data-cat") === key;
      });

      items.forEach(function (item) {
        var keep = shown.indexOf(item) > -1;
        item.hidden = !keep;
        item.classList.remove("is-pop");
      });

      if (!reduceMotion.matches) {
        window.requestAnimationFrame(function () {
          shown.forEach(function (item, i) {
            item.style.setProperty("--pop-i", String(i % 9));
            item.classList.add("is-pop");
          });
        });
      }

      if (countEl) {
        var n = shown.length;
        while (countEl.firstChild) {
          countEl.removeChild(countEl.firstChild);
        }
        var strong = document.createElement("strong");
        strong.textContent = n < 10 ? "0" + n : String(n);
        countEl.appendChild(strong);
        countEl.appendChild(document.createTextNode(" of " + items.length + " field records · " + (key === "all" ? "all capabilities" : (gallery.querySelector('[data-filter="' + key + '"] .chip__label') || {}).textContent || key)));
      }
      if (emptyEl) {
        emptyEl.hidden = shown.length !== 0;
      }
    }

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        chips.forEach(function (other) {
          var on = other === chip;
          other.classList.toggle("is-active", on);
          other.setAttribute("aria-pressed", on ? "true" : "false");
        });
        applyFilter(chip.getAttribute("data-filter"));
      });
    });

    var viewer = document.getElementById("shotView");

    if (viewer) {
      var viewerImg = viewer.querySelector("[data-shot-img]");
      var viewerTitle = viewer.querySelector("[data-shot-title]");
      var viewerCat = viewer.querySelector("[data-shot-cat]");
      var viewerNote = viewer.querySelector("[data-shot-note]");
      var viewerIdx = viewer.querySelector("[data-shot-index]");
      var prevBtn = viewer.querySelector("[data-shot-prev]");
      var nextBtn = viewer.querySelector("[data-shot-next]");
      var closeBtns = Array.prototype.slice.call(viewer.querySelectorAll("[data-shot-close]"));

      function paint() {
        var i = shown.indexOf(openItem);
        var data = readShot(openItem);
        if (viewerImg) {
          viewerImg.setAttribute("src", data.src);
          viewerImg.setAttribute("alt", data.alt);
        }
        if (viewerTitle) {
          viewerTitle.textContent = data.title;
        }
        if (viewerCat) {
          viewerCat.textContent = data.cat;
        }
        if (viewerNote) {
          viewerNote.textContent = data.note;
        }
        if (viewerIdx) {
          var n = i + 1;
          viewerIdx.textContent = (n < 10 ? "0" + n : n) + " / " + shown.length;
        }
        if (prevBtn) {
          prevBtn.disabled = i <= 0;
        }
        if (nextBtn) {
          nextBtn.disabled = i < 0 || i >= shown.length - 1;
        }
      }

      function step(delta) {
        var i = shown.indexOf(openItem);
        var next = shown[i + delta];
        if (next) {
          openItem = next;
          paint();
        }
      }

      triggers.forEach(function (btn) {
        btn.addEventListener("click", function () {
          openItem = btn.closest("[data-shot-item]");
          if (typeof viewer.showModal !== "function") {
            return;
          }
          paint();
          viewer.showModal();
        });
      });

      if (prevBtn) {
        prevBtn.addEventListener("click", function () {
          step(-1);
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener("click", function () {
          step(1);
        });
      }

      closeBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          viewer.close();
        });
      });

      viewer.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          step(isRtl ? 1 : -1);
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          step(isRtl ? -1 : 1);
        }
      });

      viewer.addEventListener("click", function (event) {
        if (event.target === viewer) {
          viewer.close();
        }
      });

      viewer.addEventListener("close", function () {
        var back = openItem && !openItem.hidden ? openItem.querySelector(".shot__btn") : null;
        if (back && document.contains(back)) {
          back.focus();
          return;
        }
        var active = gallery.querySelector(".chip.is-active");
        if (active) {
          active.focus();
        }
      });
    }
  }

  /* ---------- careers: role rail fills the application form ---------- */

  var roleRail = document.querySelector("[data-roles]");
  var positionSelect = document.querySelector("[data-position-select]");

  if (roleRail && positionSelect) {
    var roleStatus = document.querySelector("[data-role-status]");
    var roleButtons = Array.prototype.slice.call(roleRail.querySelectorAll("[data-role]"));

    function pickRole(btn) {
      var value = btn.getAttribute("data-role");
      positionSelect.value = value;

      roleButtons.forEach(function (other) {
        other.setAttribute("aria-pressed", other === btn ? "true" : "false");
      });

      if (roleStatus) {
        var label = (btn.querySelector(".role__name") || {}).textContent || value;
        roleStatus.textContent = label;
      }

      positionSelect.focus({ preventScroll: true });
      var top = positionSelect.getBoundingClientRect().top + window.pageYOffset - (header ? header.getBoundingClientRect().height + 24 : 24);
      window.scrollTo({ top: top, behavior: reduceMotion.matches ? "auto" : "smooth" });
    }

    roleRail.addEventListener("click", function (event) {
      var btn = event.target.closest ? event.target.closest("[data-role]") : null;
      if (btn && roleRail.contains(btn)) {
        pickRole(btn);
      }
    });

    positionSelect.addEventListener("change", function () {
      var match = roleButtons.filter(function (btn) {
        return btn.getAttribute("data-role") === positionSelect.value;
      })[0];
      roleButtons.forEach(function (btn) {
        btn.setAttribute("aria-pressed", btn === match ? "true" : "false");
      });
      if (roleStatus) {
        roleStatus.textContent = match
          ? (match.querySelector(".role__name") || {}).textContent || positionSelect.value
          : "General application";
      }
    });
  }

  /* ---------- careers: cv picker readout ---------- */

  var fileField = document.querySelector("[data-file-field]");

  if (fileField) {
    var fileInput = fileField.querySelector('input[type="file"]');
    var fileName = fileField.querySelector("[data-file-name]");
    var fileSize = fileField.querySelector("[data-file-size]");

    if (fileInput) {
      function paintFile() {
        var file = fileInput.files && fileInput.files[0];
        fileField.classList.toggle("has-file", !!file);
        if (fileName) {
          fileName.textContent = file ? file.name : "No file selected";
        }
        if (fileSize) {
          fileSize.textContent = file
            ? Math.max(1, Math.round(file.size / 1024)) + " KB attached"
            : "PDF, DOC or DOCX · up to " + (fileInput.getAttribute("data-max-mb") || "5") + " MB";
        }
      }

      fileInput.addEventListener("change", paintFile);
      paintFile();
    }
  }

  requestScroll();
})();
