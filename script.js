/**
 * Chaîne de hanche — Landing page
 * JS minimal : timer urgence, année footer, CTA Amazon
 */

(function () {
  "use strict";

  // ========== Lien Amazon (remplacer par votre lien d'affiliation) ==========
  var AMAZON_AFFILIATE_URL = "https://www.amazon.fr/s?k=chaîne+hanche+femme";

  // ========== Année dans le footer ==========
  var yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ========== Timer compte à rebours (urgence) ==========
  var timerRoot = document.getElementById("timer");
  if (timerRoot) {
    var th = document.getElementById("th");
    var tm = document.getElementById("tm");
    var ts = document.getElementById("ts");

    // Fin dans 8h 42min 19s à partir du chargement (exemple)
    var end = Date.now() + 8 * 3600000 + 42 * 60000 + 19000;

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function updateTimer() {
      var now = Date.now();
      var left = Math.max(0, end - now);

      if (left <= 0) {
        if (th && tm && ts) {
          th.textContent = "00";
          tm.textContent = "00";
          ts.textContent = "00";
        }
        return;
      }

      var h = Math.floor(left / 3600000);
      var m = Math.floor((left % 3600000) / 60000);
      var s = Math.floor((left % 60000) / 1000);

      if (th) th.textContent = pad(h);
      if (tm) tm.textContent = pad(m);
      if (ts) ts.textContent = pad(s);
    }

    updateTimer();
    setInterval(updateTimer, 1000);
  }

  // ========== CTA Amazon : ouverture du lien d'affiliation ==========
  var ctaLinks = document.querySelectorAll('a[data-amazon]');
  ctaLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      var href = this.getAttribute("href");
      // Si le lien pointe vers l'ancre #amazon-cta, on redirige vers Amazon
      if (href === "#amazon-cta" || href === "#") {
        e.preventDefault();
        window.open(AMAZON_AFFILIATE_URL, "_blank", "noopener,noreferrer");
      }
    });
  });

  // Remplacer href sur les CTA internes pour que le clic ouvre Amazon
  ctaLinks.forEach(function (link) {
    if (link.getAttribute("href") === "#amazon-cta") {
      link.setAttribute("href", AMAZON_AFFILIATE_URL);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  });
})();
