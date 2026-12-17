(() => {
  "use strict";

  const grid = document.getElementById("module-grid");
  const modules = Array.isArray(window.MSB_MODULES) ? window.MSB_MODULES : [];

  if (!grid) return;

  const createCard = (module) => {
    const isActive = module.status === "active" && typeof module.url === "string" && module.url.startsWith("https://");
    const card = document.createElement(isActive ? "a" : "article");

    card.className = "module-card" + (isActive ? "" : " disabled");
    if (isActive) {
      card.href = module.url;
      card.target = "_blank";
      card.rel = "noopener noreferrer";
      card.setAttribute("aria-label", module.name + " modülünü yeni sekmede aç");
    }

    const icon = document.createElement("span");
    icon.className = "module-icon";
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = module.icon || "•";

    const title = document.createElement("h3");
    title.textContent = module.name || "İsimsiz modül";

    const description = document.createElement("p");
    description.textContent = module.description || "";

    const meta = document.createElement("div");
    meta.className = "module-meta";

    const status = document.createElement("span");
    status.className = "status" + (isActive ? " active" : "");
    status.textContent = isActive ? "Yayında" : "Planlanıyor";

    const action = document.createElement("span");
    action.className = "open-label";
    action.textContent = isActive ? "Modülü aç ↗" : "Yakında";

    meta.append(status, action);
    card.append(icon, title, description, meta);
    return card;
  };

  modules.forEach((module) => grid.appendChild(createCard(module)));
})();
