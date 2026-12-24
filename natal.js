// Tema de Natal do TheMooProject. Para remover, apague a linha <script src="natal.js"></script>.
(function () {
  "use strict";

  var css = document.createElement("style");
  css.textContent = [
    ":root{--accent:#ff6b6b;--accent-2:#5fd38d;--border:#3a4a3f}",
    "header{border-bottom:3px solid #c0392b}",
    ".logo .cow{position:relative}",
    ".logo .cow::after{content:'🎅';position:absolute;top:-.7em;right:-.35em;font-size:.6em}",
    ".natal-faixa{text-align:center;padding:.45rem 1rem;background:repeating-linear-gradient(45deg,#8e1f1f,#8e1f1f 14px,#1e6b3a 14px,#1e6b3a 28px);color:#fff;font-weight:700;text-shadow:0 1px 3px #000}",
    ".natal-neve{position:fixed;top:-2em;pointer-events:none;z-index:100;color:#fff;opacity:.75;animation:natal-cair linear infinite}",
    "@keyframes natal-cair{to{transform:translate(3rem,110vh) rotate(360deg)}}",
    "@media (prefers-reduced-motion:reduce){.natal-neve{display:none}}"
  ].join("");
  document.head.appendChild(css);

  var faixa = document.createElement("div");
  faixa.className = "natal-faixa";
  faixa.textContent = "🎄 Feliz Natal e um Muu Ano Novo! 🐄🎁";
  document.body.insertBefore(faixa, document.body.firstChild);

  for (var i = 0; i < 35; i++) {
    var floco = document.createElement("span");
    floco.className = "natal-neve";
    floco.setAttribute("aria-hidden", "true");
    floco.textContent = "❄";
    floco.style.left = Math.random() * 95 + "vw";
    floco.style.fontSize = 0.6 + Math.random() + "rem";
    floco.style.animationDuration = 7 + Math.random() * 9 + "s";
    floco.style.animationDelay = -Math.random() * 16 + "s";
    document.body.appendChild(floco);
  }
})();
