// lang.js
// Responsible for switching language between "ar" and "en" using data-lang-ar and data-lang-en
(function () {
  const toggleId = "langToggle";
  const storageKey = "siteLang";

  // Apply language to all elements
  function applyLanguage(lang) {
    // Set HTML document language and direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Update text content for all elements with data-lang attributes
    document.querySelectorAll("[data-lang-ar]").forEach((el) => {
      const ar = el.getAttribute("data-lang-ar");
      const en = el.getAttribute("data-lang-en") || ar;

      // If element is input or textarea, update placeholder
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        el.placeholder = lang === "ar" ? ar : en;
      }
      // For other elements, update text content
      else {
        el.textContent = lang === "ar" ? ar : en;
      }
    });

    // Update placeholder for elements with data-placeholder attributes
    document.querySelectorAll("[data-placeholder-ar]").forEach((el) => {
      const ar = el.getAttribute("data-placeholder-ar");
      const en = el.getAttribute("data-placeholder-en") || ar;
      el.placeholder = lang === "ar" ? ar : en;
    });

    // Update visually hidden elements (like carousel buttons)
    document
      .querySelectorAll(".visually-hidden[data-lang-ar]")
      .forEach((el) => {
        const ar = el.getAttribute("data-lang-ar");
        const en = el.getAttribute("data-lang-en") || ar;
        el.textContent = lang === "ar" ? ar : en;
      });

    // Update toggle button text
    const btn = document.getElementById(toggleId);
    if (btn) {
      if (lang === "ar") {
        btn.style.backgroundImage = "url('https://flagcdn.com/w40/us.png')";
        btn.textContent = "English";
      } else {
        btn.style.backgroundImage = "url('https://flagcdn.com/w40/sy.png')";
        btn.textContent = "العربية";
      }
    }

    // Save language preference to local storage
    try {
      localStorage.setItem(storageKey, lang);
    } catch (e) {
      // Handle storage errors silently
    }

    // Dispatch custom event for other scripts to listen to
    document.dispatchEvent(
      new CustomEvent("languageChanged", {
        detail: { language: lang },
      })
    );
  }

  // Initialize language system
  function init() {
    let lang = "ar"; // Default language

    // Try to get stored language preference
    try {
      const stored = localStorage.getItem(storageKey);
      if (stored === "ar" || stored === "en") lang = stored;
    } catch (e) {
      // Handle storage errors silently
    }

    // Apply initial language
    applyLanguage(lang);

    // Set up toggle button event listener
    const btn = document.getElementById(toggleId);
    if (!btn) return;

    btn.addEventListener("click", () => {
      const newLang = document.documentElement.lang === "ar" ? "en" : "ar";
      applyLanguage(newLang);
    });
  }

  // Initialize when DOM is ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
