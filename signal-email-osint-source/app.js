const sources = [
  { id: "google", name: "Google Search", desc: "Exact phrase match across indexed public pages", url: email => `https://www.google.com/search?q=${encodeURIComponent('"' + email + '"')}` },
  { id: "bing", name: "Bing Search", desc: "Independent web index for public mentions", url: email => `https://www.bing.com/search?q=${encodeURIComponent('"' + email + '"')}` },
  { id: "duckduckgo", name: "DuckDuckGo", desc: "A separate search index for cross-checking", url: email => `https://duckduckgo.com/?q=${encodeURIComponent('"' + email + '"')}` },
  { id: "github", name: "GitHub Search", desc: "Public code and repository pages", url: email => `https://github.com/search?q=${encodeURIComponent('"' + email + '"')}&type=code` }
];
const statusLabels = { "": "Choose a result…", found: "Public result found", none: "No public result found", unavailable: "Could not check" };
const emailInput = document.querySelector("#email");
const consent = document.querySelector("#consent");
const message = document.querySelector("#form-message");
let activeEmail = "";
let results = {};

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) && value.length <= 254;
}
function startSearch() {
  const email = emailInput.value.trim();
  message.textContent = "";
  if (!validEmail(email)) { message.textContent = "Enter a valid email address to continue."; emailInput.focus(); return; }
  if (!consent.checked) { message.textContent = "Please confirm before opening searches that providers will receive the address."; consent.focus(); return; }
  activeEmail = email;
  results = {};
  document.querySelector("#target-label").textContent = email;
  document.querySelector("#sources").innerHTML = sources.map((source, index) => `
    <article class="source-card">
      <div class="source-main"><span class="source-no">0${index + 1}</span><div><div class="source-name">${source.name}</div><div class="source-desc">${source.desc}</div></div></div>
      <a class="open-link" href="${source.url(email)}" target="_blank" rel="noopener noreferrer">Open search ↗</a>
      <select class="result-select" aria-label="Result for ${source.name}" data-source="${source.id}">${Object.entries(statusLabels).map(([key, label]) => `<option value="${key}">${label}</option>`).join("")}</select>
    </article>`).join("");
  document.querySelectorAll(".result-select").forEach(select => select.addEventListener("change", () => {
    results[select.dataset.source] = select.value;
    select.dataset.state = select.value;
    updateCompletion();
  }));
  document.querySelector("#results-section").classList.remove("hidden");
  updateCompletion();
  document.querySelector("#results-section").scrollIntoView({ behavior: "smooth", block: "start" });
}
function updateCompletion() {
  const count = Object.values(results).filter(Boolean).length;
  const label = document.querySelector("#completion");
  label.textContent = `${count} of ${sources.length} sources reviewed`;
  label.classList.toggle("done", count === sources.length);
}
function downloadReport() {
  if (!activeEmail) return;
  const report = {
    tool: "Signal — Email OSINT Workspace",
    email: activeEmail,
    generatedAt: new Date().toISOString(),
    note: "Search observations are user-recorded. A search result is a lead, not proof of account ownership. No public result does not mean no account exists.",
    sources: sources.map(source => ({ source: source.name, searchUrl: source.url(activeEmail), result: statusLabels[results[source.id] || ""] }))
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `signal-osint-report-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
}
document.querySelector("#start").addEventListener("click", startSearch);
emailInput.addEventListener("keydown", event => { if (event.key === "Enter") startSearch(); });
document.querySelector("#download").addEventListener("click", downloadReport);
document.querySelector("#new-search").addEventListener("click", () => {
  activeEmail = "";
  document.querySelector("#results-section").classList.add("hidden");
  emailInput.value = "";
  consent.checked = false;
  message.textContent = "";
  emailInput.focus();
  document.querySelector("#search").scrollIntoView({ behavior: "smooth" });
});
