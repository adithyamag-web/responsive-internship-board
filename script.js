const grid = document.querySelector("#internship-grid");
const searchInput = document.querySelector("#search-input");
const domainFilter = document.querySelector("#domain-filter");
const modeFilter = document.querySelector("#mode-filter");
const count = document.querySelector("#result-count");
const emptyPanel = document.querySelector("#empty-panel");
const errorPanel = document.querySelector("#error-panel");
const statusMessage = document.querySelector("#status-message");
const clearButton = document.querySelector("#clear-filters");
const emptyClear = document.querySelector("#empty-clear");
const retryButton = document.querySelector("#retry-button");

let internships = [];

const escapeHTML = (value = "") => String(value).replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
}[char]));

function initials(company = "") {
  return company.trim().split(/\s+/).slice(0, 2).map(word => word[0] || "").join("").toUpperCase();
}

function renderCards(items) {
  grid.innerHTML = items.map(item => `
    <article class="internship-card">
      <div class="card-top">
        <div class="company-logo" aria-hidden="true">${escapeHTML(initials(item.company))}</div>
        <span class="domain-tag">${escapeHTML(item.domain)}</span>
      </div>
      <h3>${escapeHTML(item.role)}</h3>
      <p class="company-name">${escapeHTML(item.company)}</p>
      <p class="card-meta">
        <span><span aria-hidden="true">⌖</span>${escapeHTML(item.location)}</span>
        <span><span aria-hidden="true">◷</span>${escapeHTML(item.duration)}</span>
        <span><span aria-hidden="true">⌂</span>${escapeHTML(item.mode)}</span>
      </p>
      <p class="company-name">${escapeHTML(item.description)}</p>
      <div class="card-bottom"><span class="stipend">${escapeHTML(item.stipend)}</span><span class="apply-label">Explore role ↗</span></div>
    </article>`).join("");
}

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  const domain = domainFilter.value;
  const mode = modeFilter.value;
  const filtered = internships.filter(item => {
    const searchable = [item.role, item.company, item.domain, item.location, item.description, ...(item.skills || [])].join(" ").toLowerCase();
    return (!query || searchable.includes(query)) &&
      (domain === "all" || item.domain === domain) &&
      (mode === "all" || item.mode === mode);
  });

  renderCards(filtered);
  count.textContent = `${filtered.length} ${filtered.length === 1 ? "opportunity" : "opportunities"}`;
  emptyPanel.hidden = filtered.length !== 0;
  statusMessage.hidden = true;
  grid.hidden = filtered.length === 0;
  grid.setAttribute("aria-busy", "false");
}

function populateDomains(items) {
  const domains = [...new Set(items.map(item => item.domain).filter(Boolean))].sort();
  domainFilter.innerHTML = '<option value="all">All domains</option>' +
    domains.map(domain => `<option value="${escapeHTML(domain)}">${escapeHTML(domain)}</option>`).join("");
}

function showLoadError() {
  grid.hidden = true;
  emptyPanel.hidden = true;
  errorPanel.hidden = false;
  statusMessage.hidden = true;
  count.textContent = "Unable to load";
  grid.setAttribute("aria-busy", "false");
}

async function loadInternships() {
  errorPanel.hidden = true;
  emptyPanel.hidden = true;
  grid.hidden = false;
  grid.innerHTML = "";
  grid.setAttribute("aria-busy", "true");
  count.textContent = "Loading opportunities…";
  statusMessage.hidden = false;
  statusMessage.textContent = "Loading internship listings…";

  try {
    const response = await fetch("./internships.json", { cache: "no-store" });
    if (!response.ok) throw new Error(`Request failed: ${response.status}`);
    const data = await response.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("No internship data available");
    internships = data;
    populateDomains(internships);
    statusMessage.hidden = true;
    applyFilters();
  } catch (error) {
    console.error("Could not load internship data:", error);
    showLoadError();
  }
}

searchInput.addEventListener("input", applyFilters);
domainFilter.addEventListener("change", applyFilters);
modeFilter.addEventListener("change", applyFilters);

function resetFilters() {
  searchInput.value = "";
  domainFilter.value = "all";
  modeFilter.value = "all";
  if (internships.length) applyFilters();
  searchInput.focus();
}
clearButton.addEventListener("click", resetFilters);
emptyClear.addEventListener("click", resetFilters);
retryButton.addEventListener("click", loadInternships);

document.querySelector("#current-year").textContent = new Date().getFullYear();
loadInternships();
