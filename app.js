async function loadBoard() {
  const board = document.getElementById("board");
  try {
    const res = await fetch("projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Could not load projects.json");
    const data = await res.json();

    if (data.site?.title) document.getElementById("site-title").textContent = data.site.title;
    if (data.site?.subtitle) document.getElementById("site-subtitle").textContent = data.site.subtitle;
    document.title = data.site?.title || "The Build Log";

    const buildersById = Object.fromEntries((data.builders || []).map(b => [b.id, b]));
    const projects = data.projects || [];

    if (projects.length === 0) {
      board.innerHTML = `<div class="empty-state">No projects yet. Add one to projects.json.</div>`;
      return;
    }

    board.innerHTML = projects.map((p, i) => {
      const builder = buildersById[p.builder] || { name: p.builder || "Unknown", color: "#999" };
      const tilt = (i % 2 === 0 ? -0.6 : 0.6) + (i % 3) * 0.2;
      const statusClass = p.status === "live" ? "live" : "in-progress";
      const statusLabel = p.status === "live" ? "Live" : "In progress";
      const entry = p.entry || String(i + 1).padStart(2, "0");

      return `
        <article class="card" style="--tilt:${tilt}deg" data-entry="${entry}">
          <div class="card-top">
            <h2>${escapeHtml(p.name)}</h2>
            <span class="status ${statusClass}">${statusLabel}</span>
          </div>
          <p class="desc">${escapeHtml(p.description || "")}</p>
          <div class="stack">
            ${(p.stack || []).map(s => `<span>${escapeHtml(s)}</span>`).join("")}
          </div>
          <div class="card-footer">
            <div class="builder">
              <span class="builder-dot" style="background:${builder.color}"></span>
              ${escapeHtml(builder.name)}
            </div>
            <div class="card-links">
              ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener">Code</a>` : ""}
              ${p.url ? `<a class="primary" href="${p.url}" target="_blank" rel="noopener">Visit ↗</a>` : ""}
            </div>
          </div>
        </article>
      `;
    }).join("");
  } catch (err) {
    board.innerHTML = `<div class="empty-state">Couldn't load projects.json — check the file exists and is valid JSON.</div>`;
    console.error(err);
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

loadBoard();
