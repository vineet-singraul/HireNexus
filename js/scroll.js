/* Scroll animations: reveal, progress bar, parallax orbs, mouse drift */
(function () {
  document.querySelectorAll(".step").forEach(function (s, i) {
    s.classList.add("rv", i % 2 ? "R" : "L");
  });
  document.querySelectorAll(".grid").forEach(function (g) {
    [].forEach.call(g.children, function (c, i) {
      c.classList.add("rv");
      c.style.setProperty("--d", (i * 140) + "ms");
    });
  });

  var sp = document.getElementById("sp");
  var orbs = document.querySelectorAll(".orb");
  var hero = document.querySelector(".hero");
  var ticking = false;

  function onScroll() {
    var y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    sp.style.transform = "scaleX(" + (h > 0 ? y / h : 0) + ")";
    orbs.forEach(function (o, i) { o.style.translate = "0 " + (-y * (.12 + i * .08)) + "px"; });
    ticking = false;
  }
  addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  if (hero && matchMedia("(hover:hover)").matches) {
    document.addEventListener("mousemove", function (e) {
      var x = (e.clientX / innerWidth - .5) * 40, y = (e.clientY / innerHeight - .5) * 40;
      orbs.forEach(function (o, i) {
        o.style.marginLeft = x * (i + 1) * .5 + "px";
        o.style.marginTop = y * (i + 1) * .5 + "px";
      });
    });
  }

  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    });
  }, { threshold: .12 });
  document.querySelectorAll(".rv").forEach(function (e) { io.observe(e); });
})();
