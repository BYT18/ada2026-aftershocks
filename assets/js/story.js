// Reading progress bar and current-section highlight in the top bar.
(function () {
  var bar = document.getElementById("progress-bar");
  var links = Array.prototype.slice.call(document.querySelectorAll(".topnav a[data-section]"));
  var sections = links
    .map(function (a) { return document.getElementById(a.dataset.section); })
    .filter(Boolean);

  function onScroll() {
    var doc = document.documentElement;
    var max = doc.scrollHeight - doc.clientHeight;
    if (bar) bar.style.width = (max > 0 ? (doc.scrollTop / max) * 100 : 0) + "%";

    var current = null;
    var line = window.innerHeight * 0.3;
    sections.forEach(function (s) {
      if (s.getBoundingClientRect().top <= line) current = s.id;
    });
    links.forEach(function (a) {
      a.classList.toggle("active", a.dataset.section === current);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
})();
