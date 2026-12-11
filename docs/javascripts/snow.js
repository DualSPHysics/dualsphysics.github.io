// Christmas: falling snow in the top bar, with depth.
// Far flakes are small, slow and faint; near flakes are big, fast and bright.
(function () {
  // Change these values to adjust the snow
  var FLAKES = 80;        // number of flakes
  var FAR_SIZE = 2;       // size of the farthest flakes [px]
  var NEAR_SIZE = 8;      // size of the nearest flakes [px]
  var FAR_TIME = 22;      // seconds for a far flake to cross the bar (slow)
  var NEAR_TIME = 7;      // seconds for a near flake to cross the bar (fast)
  var DRIFT = 20;         // maximum sideways drift of the nearest flakes [px]

  function addSnow() {
    var header = document.querySelector(".md-header");
    if (!header || header.querySelector(".snow")) return;
    var snow = document.createElement("div");
    snow.className = "snow";
    for (var i = 0; i < FLAKES; i++) {
      // depth: 0 = far, 1 = near; more flakes far away than close
      var d = Math.pow(Math.random(), 1.8);
      var s = document.createElement("span");
      var size = FAR_SIZE + d * (NEAR_SIZE - FAR_SIZE);
      var time = FAR_TIME - d * (FAR_TIME - NEAR_TIME);
      s.style.width = s.style.height = size + "px";
      s.style.left = Math.random() * 100 + "%";
      s.style.opacity = 0.45 + 0.55 * d;
      if (d < 0.3) s.style.filter = "blur(0.6px)";      // far flakes slightly out of focus
      s.style.zIndex = Math.round(d * 10);               // near flakes pass in front of far ones
      s.style.animationDuration = time + "s";
      s.style.animationDelay = -Math.random() * time + "s";
      s.style.setProperty("--drift", (Math.random() * 2 - 1) * DRIFT * (0.3 + 0.7 * d) + "px");
      snow.appendChild(s);
    }
    header.prepend(snow);
  }
  if (window.document$) document$.subscribe(addSnow); else addSnow();
})();