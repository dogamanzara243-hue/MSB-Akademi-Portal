(() => {
  "use strict";

  const grid = document.getElementById("module-grid");
  const modules = Array.isArray(window.MSB_MODULES) ? window.MSB_MODULES : [];

  if (!grid) return;

  const createCard = (module) => {
    const isPrototype = module.status === "prototype";
    const isActive =
      (module.status === "active" || isPrototype) &&
      typeof module.url === "string" &&
      /^https:\/\//i.test(module.url);

    // Use a normal same-tab anchor for reliable mobile browser navigation.
    const card = document.createElement(isActive ? "a" : "article");
    card.className = "module-card" + (isActive ? "" : " disabled");

    if (isActive) {
      card.setAttribute("href", module.url);
      card.setAttribute("aria-label", (module.name || "Modül") + " modülünü aç");
    } else {
      card.setAttribute("aria-disabled", "true");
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
    status.className = "status" + (isActive && !isPrototype ? " active" : "") + (isPrototype ? " prototype" : "");
    status.textContent = isPrototype ? "Prototip" : isActive ? "Yayında" : "Planlanıyor";

    const action = document.createElement("span");
    action.className = "open-label";
    action.textContent = isActive
      ? (module.action || "Modülü aç") + " →"
      : "Yakında";

    meta.append(status, action);
    card.append(icon, title, description, meta);
    return card;
  };

  grid.replaceChildren();
  modules.forEach((module) => grid.appendChild(createCard(module)));
})();
