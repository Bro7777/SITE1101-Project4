// Filter buttons on the Projects page: show all projects, only class projects, or only outside projects.
const filterButtons = document.querySelectorAll("[data-filter]");
const projectItems = document.querySelectorAll("[data-kind]");
filterButtons.forEach(btn => btn.addEventListener("click", () => {
  const f = btn.dataset.filter;
  filterButtons.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  projectItems.forEach(p => { p.hidden = f !== "all" && p.dataset.kind !== f; });
}));
