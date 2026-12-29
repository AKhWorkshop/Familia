/* {{NAME_EN}}'s own sections on the home page, drawn under the shared games ("{{SHELF}}").
   build.mjs adds this file to the home page. To add a game or a section, add it to SHELVES. */
(function () {
  const SHELVES = [
    { title: "ألعاب الأطفال", title_en: "Kids games", games: [
      { name: "لوحة مفاتيح الطفل", name_en: "Baby keyboard", desc: "كل ضغطة أو لمسة تُظهر شكلًا ملوّنًا وتُصدر نغمة.", desc_en: "Every key or touch shows a colourful shape and plays a note.", path: "kids/keys/", icon: "kids/keys/icon.svg" },
      { name: "فرقعة البالونات", name_en: "Balloon pop", desc: "بالونات ملوّنة تصعد، والطفل يلمسها فتفرقع.", desc_en: "Colourful balloons float up, and a touch pops them.", path: "kids/pop/", icon: "kids/pop/icon.svg" },
      { name: "بيانو الألوان", name_en: "Colour piano", desc: "مفاتيح كبيرة ملوّنة، ولكل مفتاح نغمته.", desc_en: "Big colourful keys, each with its own note.", path: "kids/piano/", icon: "kids/piano/icon.svg" },
      { name: "الرسم بالإصبع", name_en: "Finger painting", desc: "يسحب الطفل إصبعه فيرسم بألوان مضيئة.", desc_en: "A dragged finger paints in glowing colours.", path: "kids/draw/", icon: "kids/draw/icon.svg" }
    ] }
  ];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function draw() {
    const games = document.getElementById("games"); if (!games) return;
    for (const old of document.querySelectorAll("[data-shelf]")) old.remove();
    const en = document.documentElement.lang === "en", tx = (o, k) => (en && o[k + "_en"]) || o[k];
    // the same headings and cards as the shared games, placed right beside them, so the page's own styles, spacing and the admin's colours apply
    games.insertAdjacentHTML("afterend", SHELVES.map(s => `<h2 class="secT" data-shelf>${esc(tx(s, "title"))}</h2><div class="games" data-shelf>` + s.games.map(g =>
      `<a class="game" href="${esc(g.path)}"><div class="pic"><img class="glogo" src="${esc(g.icon)}" alt=""></div><div class="gb"><b>${esc(tx(g, "name"))}</b><span>${esc(tx(g, "desc"))}</span></div></a>`).join("") + "</div>").join(""));
  }
  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });   // the language switch redraws the page
})();
