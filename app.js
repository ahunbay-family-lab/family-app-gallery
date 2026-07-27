async function loadBoard() {
  const board = document.getElementById("board");
  try {
    const res = await fetch("projects.json", { cache: "no-store" });
    if (!res.ok) throw new Error("Could not load projects.json");
    const data = await res.json();

    if (data.site?.title) document.getElementById("site-title").textContent = data.site.title;
    if (data.site?.subtitle) document.getElementById("site-subtitle").textContent = data.site.subtitle;
    document.title = data.site?.title || "The Kids' App Lab";

    const builders = data.builders || [];
    const projects = data.projects || [];

    if (builders.length === 0) {
      board.innerHTML = `<div class="empty-state">Add a builder to projects.json to get started.</div>`;
      return;
    }

    // Group each builder's projects, preserving builder order.
    board.innerHTML = builders.map((builder, bi) => {
      const kidProjects = projects.filter(p => p.builder === builder.id);
      const emoji = builder.emoji || "⭐";
      const color = builder.color || "#7C4DFF";
      const count = kidProjects.length;
      const countLabel = count === 1 ? "1 app" : `${count} apps`;

      const cards = count === 0
        ? `<div class="coming-soon">No apps yet — ${escapeHtml(firstName(builder.name))}, add your first one here! 🛠️</div>`
        : kidProjects.map((p, i) => renderCard(p, i, color)).join("");

      return `
        <section class="kid-section" style="--kid:${color}">
          <div class="kid-header">
            <span class="kid-avatar" style="background:${color}">${emoji}</span>
            <div class="kid-meta">
              <h2 class="kid-name">${escapeHtml(builder.name)}</h2>
              <span class="kid-count">${countLabel}</span>
            </div>
          </div>
          <div class="kid-cards">
            ${cards}
          </div>
        </section>
      `;
    }).join("");
  } catch (err) {
    board.innerHTML = `<div class="empty-state">Couldn't load projects.json — check the file exists and is valid JSON.</div>`;
    console.error(err);
  }
}

function renderCard(p, i, color) {
  const isLive = p.status === "live";
  const statusClass = isLive ? "live" : "in-progress";
  const statusLabel = isLive ? "▶ Play now" : "🛠️ Building";
  const entry = p.entry || String(i + 1).padStart(2, "0");

  return `
    <article class="card" data-entry="${escapeHtml(entry)}" style="--kid:${color}">
      <div class="card-top">
        <h3>${escapeHtml(p.name)}</h3>
        <span class="status ${statusClass}">${statusLabel}</span>
      </div>
      <p class="desc">${escapeHtml(p.description || "")}</p>
      <div class="stack">
        ${(p.stack || []).map(s => `<span>${escapeHtml(s)}</span>`).join("")}
      </div>
      <div class="card-links">
        ${p.repo ? `<a href="${encodeURI(p.repo)}" target="_blank" rel="noopener">Code</a>` : ""}
        ${p.url ? `<a class="primary" href="${encodeURI(p.url)}" target="_blank" rel="noopener">Open ↗</a>` : ""}
      </div>
    </article>
  `;
}

function firstName(name) {
  return String(name || "").trim().split(/\s+/)[0] || "You";
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

loadBoard();
