/* Seletor de paleta TEMPORÁRIO para a Karolina/Franco escolherem.
   Depois de escolher: apagar este ficheiro, o <script> no index.html e o bloco ".pal" no fim do CSS,
   e deixar a paleta escolhida em :root. */
(function () {
  var html = document.documentElement, KEY = "kl-pal";
  var set = function (p) { if (p === "nude") html.removeAttribute("data-pal"); else html.setAttribute("data-pal", p); try { localStorage.setItem(KEY, p); } catch (e) {} draw(); };
  var cur = function () { return html.getAttribute("data-pal") || "nude"; };
  var box = document.createElement("div");
  box.className = "pal"; box.setAttribute("role", "group"); box.setAttribute("aria-label", "Paleta");
  box.innerHTML = '<span>Paleta</span><button type="button" data-p="nude" title="A · Nude & Ouro" aria-label="Nude & Ouro"></button><button type="button" data-p="mocha" title="B · Mocha" aria-label="Mocha"></button><button type="button" data-p="noir" title="C · Greige & Noir" aria-label="Greige & Noir"></button>';
  function draw() { Array.prototype.forEach.call(box.querySelectorAll("button"), function (b) { b.setAttribute("aria-pressed", String(b.getAttribute("data-p") === cur())); }); }
  box.addEventListener("click", function (e) { var b = e.target.closest("button"); if (b) set(b.getAttribute("data-p")); });
  try { var s = localStorage.getItem(KEY); if (s === "mocha" || s === "noir") html.setAttribute("data-pal", s); } catch (e) {}
  var q = /[?&]p=(nude|mocha|noir)/.exec(location.search); if (q) set(q[1]);
  document.body.appendChild(box); draw();
})();
