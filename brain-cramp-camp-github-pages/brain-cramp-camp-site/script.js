(() => {
  "use strict";
  const tabs = Array.from(document.querySelectorAll('[role="tab"][data-tab]'));
  const panels = Array.from(document.querySelectorAll('[role="tabpanel"]'));

  function activateTab(name, moveFocus = false) {
    const selected = tabs.find((tab) => tab.dataset.tab === name);
    if (!selected) return;

    tabs.forEach((tab) => {
      const active = tab === selected;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    panels.forEach((panel) => {
      const active = panel.id === selected.getAttribute("aria-controls");
      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });

    if (moveFocus) selected.focus();
    if (history.replaceState) history.replaceState(null, "", `#${name}`);
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateTab(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      let nextIndex = index;
      if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
      else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === "Home") nextIndex = 0;
      else if (event.key === "End") nextIndex = tabs.length - 1;
      else return;
      event.preventDefault();
      activateTab(tabs[nextIndex].dataset.tab, true);
    });
  });

  document.querySelectorAll("[data-tab-link]").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      activateTab(link.dataset.tabLink);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  document.querySelectorAll("[data-tab]").forEach((control) => {
    if (control.tagName === "BUTTON" && !control.hasAttribute("role")) {
      control.addEventListener("click", () => activateTab(control.dataset.tab));
    }
  });

  // Show the tennis graphic when its file has been added; otherwise keep the helpful placeholder.
  document.querySelectorAll("[data-image-slot]").forEach((slot) => {
    const image = slot.querySelector("[data-optional-image]");
    const placeholder = slot.querySelector(".image-placeholder");
    if (!image || !placeholder) return;
    image.addEventListener("load", () => {
      image.hidden = false;
      placeholder.hidden = true;
    });
    image.addEventListener("error", () => {
      image.hidden = true;
      placeholder.hidden = false;
    });
    if (image.complete && image.naturalWidth > 0) {
      image.hidden = false;
      placeholder.hidden = true;
    }
  });

  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const initialTab = window.location.hash.slice(1);
  if (tabs.some((tab) => tab.dataset.tab === initialTab)) activateTab(initialTab);
})();