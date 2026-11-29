/* Install steps checklist (saved in localStorage) + copy button */
(function () {
  var KEY = "jaa-steps";
  var steps = [].slice.call(document.querySelectorAll(".step"));
  var bar = document.getElementById("pb");
  var done = [];
  try { done = JSON.parse(localStorage.getItem(KEY) || "[]"); } catch (e) { done = []; }

  function draw() {
    var n = 0;
    steps.forEach(function (s, i) {
      var on = done.indexOf(i) > -1;
      s.classList.toggle("done", on);
      if (on) n++;
    });
    bar.style.width = (n / steps.length * 100) + "%";
  }

  steps.forEach(function (s, i) {
    s.tabIndex = 0;
    function toggle() {
      var j = done.indexOf(i);
      if (j > -1) done.splice(j, 1); else done.push(i);
      try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) {}
      draw();
    }
    s.addEventListener("click", function (e) { if (e.target.id !== "cb") toggle(); });
    s.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });
  draw();

  document.getElementById("cb").addEventListener("click", function (e) {
    var b = e.target;
    try { navigator.clipboard.writeText("chrome://extensions").then(function () { b.textContent = "Copied"; }); }
    catch (x) { b.textContent = "Select karein"; }
    setTimeout(function () { b.textContent = "Copy"; }, 1600);
  });
})();
