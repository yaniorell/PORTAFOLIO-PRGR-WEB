/* ---------- Niveles de tueste ---------- */
const roasts = [
  {
    name: "Café verde",
    temp: "Sin tostar",
    text: "Así llega el grano desde la finca. Es duro, huele a hierba y casi no tiene sabor a café. Todo el aroma se desarrolla con el calor.",
    bg: "#8a9657", fg: "#1d2410", bean: "#8a9657"
  },
  {
    name: "Tueste claro",
    temp: "Hasta unos 205 °C",
    text: "Conserva la acidez y las notas propias de cada origen: frutas, flores, cítricos. Es el favorito para café de filtro.",
    bg: "#d9a566", fg: "#2b1a0c", bean: "#b7803f"
  },
  {
    name: "Tueste medio",
    temp: "Entre 210 y 220 °C",
    text: "Equilibrio entre acidez y dulzor. Aparecen el caramelo, la nuez y el chocolate con leche. Funciona en casi cualquier método.",
    bg: "#a8683a", fg: "#fbefe0", bean: "#7f4a26"
  },
  {
    name: "Tueste oscuro",
    temp: "Entre 225 y 240 °C",
    text: "El grano brilla por sus aceites. Domina el amargor, con notas de chocolate negro y tostado. Es típico del espresso clásico.",
    bg: "#4f2c1a", fg: "#f6e6d3", bean: "#3a1f12"
  },
  {
    name: "Tueste muy oscuro",
    temp: "Más de 245 °C",
    text: "El sabor del tostado supera al del origen: humo, carbón y mucho amargor. Casi no queda acidez ni rasgos propios del grano.",
    bg: "#24130c", fg: "#f1dcc3", bean: "#1a0d07"
  }
];

const hero = document.getElementById("hero");
const roastButtons = document.querySelectorAll(".roast-btn");
const roastName = document.getElementById("roast-name");
const roastTemp = document.getElementById("roast-temp");
const roastText = document.getElementById("roast-text");

function showRoast(index) {
  const r = roasts[index];
  const root = document.documentElement.style;
  root.setProperty("--roast-bg", r.bg);
  root.setProperty("--roast-fg", r.fg);
  root.setProperty("--bean", r.bean);

  roastName.textContent = r.name;
  roastTemp.textContent = r.temp;
  roastText.textContent = r.text;

  roastButtons.forEach((btn, i) => {
    btn.setAttribute("aria-selected", i === index ? "true" : "false");
  });
}

roastButtons.forEach((btn) => {
  btn.addEventListener("click", () => showRoast(Number(btn.dataset.roast)));
});

showRoast(0);

/* ---------- Tipos de café ---------- */
const types = {
  arabica: {
    title: "Arábica",
    text: "La especie más cultivada y apreciada. Crece en altura, es delicada y da tazas dulces, aromáticas y con acidez agradable.",
    facts: [
      ["Participación mundial", "Cerca del 60 %"],
      ["Altitud ideal", "800 a 2 200 metros"],
      ["Cafeína", "Entre 1 y 1,5 %"],
      ["Perfil", "Dulce, frutal, floral"]
    ]
  },
  robusta: {
    title: "Robusta",
    text: "Más resistente a plagas y al calor. Da una taza con mucho cuerpo, amargor marcado y más cafeína. Es habitual en mezclas de espresso.",
    facts: [
      ["Participación mundial", "Cerca del 40 %"],
      ["Altitud ideal", "Desde el nivel del mar hasta 800 m"],
      ["Cafeína", "Entre 2 y 2,7 %"],
      ["Perfil", "Intenso, terroso, achocolatado"]
    ]
  },
  liberica: {
    title: "Libérica",
    text: "Originaria de África occidental, tiene granos grandes y de forma irregular. Su sabor es inusual: ahumado, leñoso y con un toque floral. Se cultiva sobre todo en Filipinas y Malasia.",
    facts: [
      ["Participación mundial", "Menos del 2 %"],
      ["Altitud ideal", "Zonas bajas y cálidas"],
      ["Árbol", "Puede superar los 10 metros"],
      ["Perfil", "Ahumado, frutal, leñoso"]
    ]
  },
  excelsa: {
    title: "Excelsa",
    text: "Se cultiva en el sudeste asiático y se usa para dar complejidad a las mezclas. Combina notas ácidas, afrutadas y oscuras en la misma taza.",
    facts: [
      ["Participación mundial", "Alrededor del 7 % (según la fuente)"],
      ["Altitud ideal", "Media altura"],
      ["Uso común", "Complemento en mezclas"],
      ["Perfil", "Afrutado, ácido, tostado"]
    ]
  }
};

const tabs = document.querySelectorAll(".tab");
const panel = document.getElementById("type-panel");

function showType(key) {
  const t = types[key];
  const facts = t.facts
    .map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`)
    .join("");

  panel.innerHTML = `
    <div>
      <h3>${t.title}</h3>
      <p>${t.text}</p>
    </div>
    <dl class="facts">${facts}</dl>
  `;

  tabs.forEach((tab) => {
    tab.setAttribute("aria-selected", tab.dataset.type === key ? "true" : "false");
  });
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => showType(tab.dataset.type));
});

showType("arabica");
