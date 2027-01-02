(() => {
  const wiki = document.querySelector(".wiki");
  const input = wiki.querySelector('input[type="search"]');
  const status = wiki.querySelector('[role="status"]');
  const reset = wiki.querySelector(".reset-search");
  const list = wiki.querySelector(".topic-list");
  const sections = [...wiki.querySelectorAll(".guide-group")];
  let active = null;

  // Match words across the guide, including commands inside closed answers.
  // Ignoring spaces also matches names like ClickVillagers and Voice Chat.
  const normalize = text => text.toLowerCase().replace(/[\s-]+/g, "");
  const guides = [...wiki.querySelectorAll("details")].map(entry => {
    const section = entry.closest(".guide-group");
    const name = entry.querySelector("summary").firstChild.textContent;
    const text = normalize(section.querySelector("h2").textContent + entry.textContent);
    return { entry, section, name: normalize(name), text };
  });

  const filters = [null, ...sections].map(section => {
    const button = document.createElement("button");
    button.textContent = section ? section.querySelector("h2").textContent : "All guides";
    const count = document.createElement("span");
    button.append(count);
    list.append(button);
    button.addEventListener("click", () => {
      active = section;
      update();
      if (input.getBoundingClientRect().top < 0) wiki.scrollIntoView();
    });
    return { section, button, count };
  });

  function update() {
    const query = input.value.trim();
    const words = query.split(/\s+/).map(normalize);
    const exact = guides.find(guide => guide.name === normalize(query));
    const matches = exact ? [exact] : guides.filter(guide => words.every(word => guide.text.includes(word)));
    const visible = matches.filter(guide => !active || active === guide.section);
    for (const guide of guides) {
      guide.entry.hidden = !visible.includes(guide);
    }
    for (const { section, button, count } of filters) {
      button.setAttribute("aria-pressed", String(section === active));
      count.textContent = section ? matches.filter(g => g.section === section).length : matches.length;
      if (section) section.hidden = !visible.some(g => g.section === section);
    }
    status.hidden = !query && !active;
    status.textContent = visible.length
      ? visible.length + (visible.length === 1 ? " guide" : " guides") + " found"
      : "No matches. Try another topic or a shorter search.";
    reset.hidden = visible.length > 0;
  }

  function clearFilters() {
    active = null;
    input.value = "";
    update();
  }

  function openLinkedGuide() {
    const entry = document.getElementById(location.hash.slice(1));
    if (!entry || !entry.matches(".guide-group details, #connecting")) return;
    clearFilters();
    if (entry.id === "connecting") {
      document.getElementById("play").hidePopover?.();
      document.getElementById("java").open = true;
      document.getElementById("bedrock").open = true;
    } else {
      entry.open = true;
    }
    entry.querySelector("summary").focus({ preventScroll: true });
    entry.scrollIntoView();
  }

  input.addEventListener("input", update);
  reset.addEventListener("click", () => {
    clearFilters();
    input.focus();
  });
  window.addEventListener("hashchange", openLinkedGuide);
  // A second visit to the same anchor doesn't trigger hashchange.
  document.addEventListener("click", event => {
    const link = event.target.closest("a");
    if (link?.hash && link.href === location.href) openLinkedGuide();
  });
  input.hidden = false;
  wiki.querySelector(".wiki-filters").hidden = false;
  update();
  openLinkedGuide();
})();
