const tabs = document.querySelectorAll(".m-tab");
const items = document.querySelectorAll(".menu-item");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
    const cat = tab.dataset.cat;
    items.forEach((item) => {
      item.classList.toggle("hidden", item.dataset.cat !== cat);
    });
  });
});
