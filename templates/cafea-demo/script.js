const MENU_DATA = {
  espresso: [
    { name: "Espresso Double", price: "35 MDL", desc: "Origine unică Etiopia, note de ciocolată neagră și fructe de pădure." },
    { name: "Flat White", price: "50 MDL", desc: "Dublu espresso cu micro-spumă fină de lapte proaspăt." },
    { name: "Cappuccino", price: "48 MDL", desc: "Echilibrul clasic între espresso intens și lapte catifelat." },
    { name: "Latte Caramel Sărat", price: "58 MDL", desc: "Sirop artizanal de caramel sărat și espresso proaspăt." }
  ],
  rece: [
    { name: "Iced Latte", price: "55 MDL", desc: "Lapte rece peste gheață și un shot dublu de Arabica." },
    { name: "Espresso Tonic", price: "60 MDL", desc: "Apă tonică premium, espresso rece și felie de portocală." },
    { name: "Cold Brew", price: "58 MDL", desc: "Extracție la rece timp de 16 ore, aromă fină și revigorantă." },
    { name: "Matcha Iced Latte", price: "68 MDL", desc: "Matcha ceremonial din Japonia cu lapte de ovăz sau vacă." }
  ],
  desert: [
    { name: "Croissant cu Unt", price: "38 MDL", desc: "Copt zilnic dimineața, textură crocantă la exterior." },
    { name: "Cheesecake San Sebastian", price: "75 MDL", desc: "Cremos, caramelizat la suprafață, servit cu sos de fructe." },
    { name: "Tiramisu Clasic", price: "70 MDL", desc: "Pișcoturi însiropate în espresso și cremă mascarpone." },
    { name: "Banana Bread", price: "45 MDL", desc: "Cu nuci prăjite și stropi de ciocolată neagră." }
  ]
};

const grid = document.getElementById("menuGrid");
const tabs = document.querySelectorAll(".tab");

function renderMenu(category) {
  grid.innerHTML = MENU_DATA[category]
    .map(item => `
      <article class="menu-item">
        <div class="menu-top">
          <h3>${item.name}</h3>
          <span class="price">${item.price}</span>
        </div>
        <p>${item.desc}</p>
      </article>
    `).join("");
}

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    renderMenu(tab.dataset.tab);
  });
});

renderMenu("espresso");

// Adaugă aburul cald deasupra paharului
const cup = document.querySelector(".coffee-cup");
if (cup && !document.querySelector(".steam-wrap")) {
  const steam = document.createElement("div");
  steam.className = "steam-wrap";
  steam.innerHTML = '<span class="steam"></span><span class="steam"></span><span class="steam"></span>';
  cup.prepend(steam);
}

// Parallax fin pe mouse și scroll
const cupStage = document.getElementById("cupStage");
const bgWord = document.querySelector(".bg-word");
const nav = document.querySelector(".nav");
let mx = 0, my = 0;

window.addEventListener("pointermove", (e) => {
  mx = (e.clientX / window.innerWidth - 0.5) * 2;
  my = (e.clientY / window.innerHeight - 0.5) * 2;
});

function onScrollAndMove() {
  const y = window.scrollY;
  nav.classList.toggle("scrolled", y > 40);
  if (cupStage) {
    cupStage.style.transform = `translate(calc(-50% + ${mx * 16}px), calc(-46% + ${my * 12 + y * -0.18}px)) rotate(${-10 + mx * 4 + y * 0.02}deg)`;
  }
  if (bgWord) {
    bgWord.style.transform = `translateY(calc(-50% + ${y * 0.14}px)) translateX(${mx * -10}px)`;
  }
  requestAnimationFrame(onScrollAndMove);
}
onScrollAndMove();

// Reveal pe scroll
document.querySelectorAll(".section-head, .about-card").forEach(el => el.classList.add("reveal"));
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
