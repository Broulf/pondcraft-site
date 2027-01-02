// With JavaScript disabled the mobile navigation stays expanded.
const menuButton = document.querySelector(".toggle");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const expanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!expanded));
});

// The wiki handles its own search and topic filters.
const search = document.querySelector('input[type="search"]');
if (search && !search.closest(".wiki")) {
  const entries = document.querySelectorAll("main details");
  const noResults = document.querySelector('main [role="status"]');
  search.hidden = false;
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    for (const entry of entries) {
      entry.hidden = !entry.textContent.toLowerCase().includes(query);
      if (!entry.hidden) matches++;
    }
    noResults.hidden = matches > 0;
  });
}

// Addresses stay readable and selectable if clipboard access is unavailable.
for (const address of document.querySelectorAll("#play code")) {
  const copy = document.createElement("button");
  copy.className = "btn";
  copy.textContent = "Copy";
  address.after(copy);
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(address.textContent.trim());
      copy.textContent = "Copied";
      setTimeout(() => { copy.textContent = "Copy"; }, 1800);
    } catch {
      window.prompt("Copy this address", address.textContent.trim());
    }
  });
}
