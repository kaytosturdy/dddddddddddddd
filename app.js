const navItems = document.querySelectorAll(".nav-item");
const overview = document.getElementById("overview-view");
const settings = document.getElementById("settings-view");
const pageTitle = document.getElementById("page-title");
const sectionName = document.getElementById("current-section");
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1700);
}

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    const isSettings = item.dataset.view === "settings";
    overview.classList.toggle("hidden", isSettings);
    settings.classList.toggle("hidden", !isSettings);
    navItems.forEach((button) => button.classList.toggle("active", button === item));
    pageTitle.textContent = isSettings ? "Settings" : "Overview";
    sectionName.textContent = isSettings ? "SETTINGS" : "OVERVIEW";
  });
});

document.getElementById("compact-toggle").addEventListener("change", (event) => {
  document.body.classList.toggle("compact", event.target.checked);
  showToast("Compact layout " + (event.target.checked ? "enabled" : "disabled"));
});

document.getElementById("glow-toggle").addEventListener("change", (event) => {
  document.body.classList.toggle("no-glow", !event.target.checked);
  showToast("Accent glow " + (event.target.checked ? "enabled" : "disabled"));
});

document.getElementById("theme-select").addEventListener("change", (event) => {
  document.body.classList.toggle("deep", event.target.value === "darker");
  showToast("Theme updated");
});