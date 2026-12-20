/* Kiana Dayhim — small interaction helpers */
(function () {
  "use strict";

  /* Current year in the footer */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* Works page filtering */
  var filters = document.querySelectorAll("[data-filter]");
  var works = document.querySelectorAll("[data-cat]");
  if (filters.length && works.length) {
    var applyFilter = function (cat) {
      filters.forEach(function (b) {
        b.classList.toggle("is-active", b.getAttribute("data-filter") === cat);
      });
      works.forEach(function (item) {
        var show = cat === "all" || item.getAttribute("data-cat") === cat;
        item.style.display = show ? "" : "none";
      });
    };

    filters.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.getAttribute("data-filter"));
      });
    });

    /* Home category circles link here as works.html?cat=<filter> */
    var wanted = new URLSearchParams(location.search).get("cat");
    if (wanted && /^[a-z]+$/.test(wanted) && document.querySelector('[data-filter="' + wanted + '"]')) {
      applyFilter(wanted);
    }
  }
})();
