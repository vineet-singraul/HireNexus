/* Dark / light theme toggle */
(function () {
  var root = document.documentElement;
  var dark = matchMedia("(prefers-color-scheme:dark)").matches;
  root.setAttribute("data-theme", dark ? "dark" : "light");
  document.getElementById("th").addEventListener("click", function () {
    dark = !dark;
    root.setAttribute("data-theme", dark ? "dark" : "light");
  });
})();
