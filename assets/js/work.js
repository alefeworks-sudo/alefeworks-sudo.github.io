/* Página do portfólio (mesmo arquivo no do Álefe e no da Emilly). Lista de vídeos em videos.js. */
(() => {
  const CATS = [
    { id: "all", nome: "All work" },
    { id: "ai", nome: "AI Video" },
    { id: "motion", nome: "Motion Graphics" },
    { id: "reels", nome: "Reels & Social" },
    { id: "product", nome: "Product & UGC Ads" },
    { id: "business", nome: "Brand & Business" },
    { id: "documentary", nome: "Documentary" },
    { id: "youtube", nome: "YouTube" },
  ];
  const itens = (typeof VIDEOS !== "undefined" ? VIDEOS : []).map((it) => ({ ...it, cat: it.categoria }));

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const nomeCat = (id) => (CATS.find((c) => c.id === id) || {}).nome || "";

  let atual = "all", lista = [], pos = 0;

  const usadas = new Set(itens.map((i) => i.cat));
  $("#stats").innerHTML = `<div class="stat"><b>${itens.length}</b><span>videos in this portfolio</span></div><div class="stat"><b>${usadas.size}</b><span>video styles</span></div>`;

  $("#tabs").innerHTML = CATS.filter((c) => c.id === "all" || usadas.has(c.id))
    .map((c) => `<button class="tab${c.id === atual ? " is-on" : ""}" data-cat="${c.id}">${c.nome}</button>`).join("");
  $("#tabs").addEventListener("click", (e) => {
    const b = e.target.closest(".tab"); if (!b) return;
    atual = b.dataset.cat;
    document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("is-on", t === b));
    render();
  });

  function render() {
    lista = itens.filter((i) => atual === "all" || i.cat === atual);
    $("#grid").innerHTML = lista.map((it, n) => `<button class="card${it.vertical ? "" : " card--wide"}" data-n="${n}">
        <img class="card__img" src="${esc(it.poster)}" alt="${esc(it.titulo)}" loading="lazy">
        <span class="card__play"></span>
        <span class="card__info"><b>${esc(it.titulo)}</b><span>${esc(nomeCat(it.cat))}</span></span>
      </button>`).join("");
  }

  // 3 vídeos em destaque no topo (lista DESTAQUES em videos.js, pelo nome do arquivo)
  const dest = (typeof DESTAQUES !== "undefined" ? DESTAQUES : []).map((s) => itens.find((i) => i.src.endsWith(`/${s}.mp4`))).filter(Boolean);
  if ($("#destaques")) {
    $("#destaques").innerHTML = dest.map((it, n) => `<button class="dest" data-d="${n}">
        <img src="${esc(it.poster)}" alt="${esc(it.titulo)}"><span class="card__play"></span>
        <span class="dest__info"><b>${esc(it.titulo.split(" · ")[0])}</b><span>${esc(nomeCat(it.cat))}</span></span>
      </button>`).join("");
    $("#destaques").addEventListener("click", (e) => {
      const b = e.target.closest(".dest"); if (!b) return;
      lista = itens; abrir(itens.indexOf(dest[+b.dataset.d]));
    });
  }

  function abrir(n) {
    pos = (n + lista.length) % lista.length;
    const it = lista[pos];
    $("#modal-body").innerHTML = `<div class="modal__frame${it.vertical ? " modal__frame--v" : ""}"><video src="${esc(it.src)}" poster="${esc(it.poster)}" controls autoplay playsinline></video></div>`;
    $("#count").textContent = `${pos + 1} / ${lista.length}`;
    $("#modal").classList.add("is-open");
  }
  function fechar() { $("#modal").classList.remove("is-open"); $("#modal-body").innerHTML = ""; lista = itens.filter((i) => atual === "all" || i.cat === atual); }

  $("#grid").addEventListener("click", (e) => { const c = e.target.closest(".card"); if (c) abrir(+c.dataset.n); });
  $("#prev").addEventListener("click", () => abrir(pos - 1));
  $("#next").addEventListener("click", () => abrir(pos + 1));
  $("#modal").addEventListener("click", (e) => { if (e.target.id === "modal" || e.target.closest(".modal__close")) fechar(); });
  document.addEventListener("keydown", (e) => {
    if (!$("#modal").classList.contains("is-open")) return;
    if (e.key === "Escape") fechar();
    if (e.key === "ArrowRight") abrir(pos + 1);
    if (e.key === "ArrowLeft") abrir(pos - 1);
  });

  render();
})();
