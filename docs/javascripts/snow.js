// Christmas: slow falling snow in the top bar.
(function () {
  // Change these values to adjust the snow
  var FLAKES = 30;        // number of flakes
  var SLOWEST = 14;       // seconds for the slowest flake to cross the bar
  var FASTEST = 8;        // seconds for the fastest flake (smaller = faster)
  var MIN_SIZE = 1;       // smallest flake [px]
  var MAX_SIZE = 7;       // largest flake [px]
  var DRIFT = 15;         // maximum sideways drift [px]

  function addSnow() {
    var header = document.querySelector(".md-header");
    if (!header || header.querySelector(".snow")) return;
    var snow = document.createElement("div");
    snow.className = "snow";
    for (var i = 0; i < FLAKES; i++) {
      var s = document.createElement("span");
      var size = MIN_SIZE + Math.random() * (MAX_SIZE - MIN_SIZE);
      var time = FASTEST + Math.random() * (SLOWEST - FASTEST);
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.animationDuration = time + "s";
      s.style.animationDelay = -Math.random() * time + "s";
      s.style.setProperty("--drift", (Math.random() * 2 - 1) * DRIFT + "px");
      snow.appendChild(s);
    }
    header.prepend(snow);
  }
  if (window.document$) document$.subscribe(addSnow); else addSnow();
})();