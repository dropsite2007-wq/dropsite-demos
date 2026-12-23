const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

const obs = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) e.target.classList.add("visible");
  });
}, { threshold: 0.14 });
document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));

document.getElementById("bookingForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("bName").value.trim();
  const service = document.getElementById("bService").value;
  document.getElementById("formMsg").textContent =
    `Mulțumim, ${name}! Cererea pentru „${service}” a fost înregistrată. Te contactăm în scurt timp.`;
  e.target.reset();
});
