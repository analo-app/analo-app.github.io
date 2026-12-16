(function () {
  var root = document.documentElement;
  var saved = null;
  try { saved = localStorage.getItem("analo-lang"); } catch (e) {}
  var query = new URLSearchParams(location.search).get("lang");
  var guess = (navigator.language || "en").toLowerCase().indexOf("tr") === 0 ? "tr" : "en";
  set(query === "tr" || query === "en" ? query : saved || guess);

  function set(lang) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);
    var t = document.querySelector('meta[name="title-' + lang + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll("[data-set-lang]").forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-set-lang") === lang ? "true" : "false");
    });
  }

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-set-lang]");
    if (!b) return;
    var lang = b.getAttribute("data-set-lang");
    set(lang);
    try { localStorage.setItem("analo-lang", lang); } catch (err) {}
  });

  document.addEventListener("DOMContentLoaded", function () { set(root.getAttribute("data-lang")); });
})();
