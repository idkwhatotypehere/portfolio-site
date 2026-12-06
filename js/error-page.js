// Keep the standalone 404 page's language switcher compatible with CSP.

(function () {
  var buttons = document.querySelectorAll(".lang-switch button");
  var nodes = document.querySelectorAll("[data-lang-en], [data-lang-ru], [data-lang-kk]");
  var titles = {
    en: "404 — page not found",
    ru: "404 — страница не найдена",
    kk: "404 — бет табылмады"
  };

  function show(code, write) {
    document.documentElement.lang = code;
    document.title = titles[code];
    nodes.forEach(function (el) {
      el.hidden = !el.hasAttribute("data-lang-" + code);
    });
    buttons.forEach(function (button) {
      button.setAttribute("aria-pressed", String(button.dataset.lang === code));
    });
    if (write) {
      try {
        localStorage.setItem("lang", code);
      } catch (error) {
        // Storage may be blocked by browser privacy settings.
      }
    }
  }

  buttons.forEach(function (button) {
    button.addEventListener("click", function () {
      show(button.dataset.lang, true);
    });
  });

  var initial = "en";
  try {
    var saved = localStorage.getItem("lang");
    if (saved === "ru" || saved === "kk" || saved === "en") initial = saved;
  } catch (error) {
    // Storage may be blocked by browser privacy settings.
  }
  show(initial, false);
})();
