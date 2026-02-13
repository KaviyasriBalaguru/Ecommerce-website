(() => {
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Footer year
  qsa("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Mobile nav
  const toggleBtn = qs("[data-nav-toggle]");
  const linksEl = qs("[data-nav-links]");
  if (toggleBtn && linksEl) {
    const setExpanded = (expanded) => {
      toggleBtn.setAttribute("aria-expanded", expanded ? "true" : "false");
      linksEl.classList.toggle("is-open", expanded);
    };

    toggleBtn.addEventListener("click", () => {
      const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
      setExpanded(!isExpanded);
    });

    // Close menu after clicking a link (mobile UX)
    linksEl.addEventListener("click", (e) => {
      const a = e.target.closest("a");
      if (!a) return;
      setExpanded(false);
    });

    // Close on Escape
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") setExpanded(false);
    });
  }

  // Theme toggle
  const THEME_KEY = "portfolio-theme";
  const themeToggle = qs("[data-theme-toggle]");
  const applyTheme = (theme) => {
    if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore storage failures
    }
    const icon = qs(".theme-icon", themeToggle || document);
    if (icon) icon.textContent = theme === "light" ? "☀" : "☾";
  };

  let saved = "dark";
  try {
    saved = localStorage.getItem(THEME_KEY) || "dark";
  } catch {
    saved = "dark";
  }
  applyTheme(saved);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const isLight = document.documentElement.getAttribute("data-theme") === "light";
      applyTheme(isLight ? "dark" : "light");
    });
  }

  // Projects filter (projects.html)
  const filterSelect = qs("[data-project-filter]");
  const grid = qs("[data-project-grid]");
  const count = qs("[data-project-count]");
  if (filterSelect && grid) {
    const items = qsa(".project", grid);
    const update = () => {
      const value = filterSelect.value;
      let visible = 0;
      items.forEach((item) => {
        const tags = (item.getAttribute("data-tags") || "").split(/\s+/).filter(Boolean);
        const show = value === "all" ? true : tags.includes(value);
        item.style.display = show ? "" : "none";
        if (show) visible += 1;
      });
      if (count) count.textContent = `${visible} project${visible === 1 ? "" : "s"} shown`;
    };
    filterSelect.addEventListener("change", update);
    update();
  }

  // Contact form validation (contact.html)
  const form = qs("[data-contact-form]");
  const statusEl = qs("[data-form-status]");
  const setError = (name, msg) => {
    const el = qs(`[data-error-for="${CSS.escape(name)}"]`);
    if (el) el.textContent = msg || "";
  };

  const validators = {
    name: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name."),
    email: (v) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email.",
    message: (v) => (v.trim().length >= 10 ? "" : "Message should be at least 10 characters."),
  };

  if (form) {
    const getValue = (name) => {
      const input = form.elements.namedItem(name);
      if (!input) return "";
      return String(input.value || "");
    };

    const validateAll = () => {
      let ok = true;
      Object.keys(validators).forEach((key) => {
        const msg = validators[key](getValue(key));
        setError(key, msg);
        if (msg) ok = false;
      });
      return ok;
    };

    form.addEventListener("input", (e) => {
      const el = e.target;
      if (!el || !("name" in el)) return;
      const name = el.name;
      if (!validators[name]) return;
      setError(name, validators[name](String(el.value || "")));
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (statusEl) statusEl.textContent = "";
      const ok = validateAll();
      if (!ok) {
        if (statusEl) statusEl.textContent = "Please fix the errors above and try again.";
        return;
      }
      if (statusEl) statusEl.textContent = "Thanks! Your message is sent.";
      form.reset();
    });
  }

  // Safe placeholders for external links (so they don't look broken)
  qsa("[data-external]").forEach((a) => {
    if (!(a instanceof HTMLAnchorElement)) return;
    if (a.getAttribute("href") && a.getAttribute("href") !== "#") return;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      alert("Replace this link with your real URL.");
    });
  });
})();


