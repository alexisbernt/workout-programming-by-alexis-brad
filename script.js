
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // NAVIGATION
  const tabs = [...document.querySelectorAll(".nav-tab")];
  const panels = [...document.querySelectorAll("[data-panel]")];

  function activateTab(name, updateHistory = true) {

    const selected = tabs.find(
      tab => tab.dataset.tab === name
    );

    if (!selected) return;

    tabs.forEach(tab => {
      const active = tab === selected;

      tab.classList.toggle("is-active", active);

      if (active) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });

    panels.forEach(panel => {
      const active = panel.dataset.panel === name;

      panel.hidden = !active;
      panel.classList.toggle("is-active", active);
    });

    if (updateHistory) {
      history.replaceState(null, "", "#" + name);
    }
  }

  // Navigation links
  tabs.forEach(tab => {
    tab.addEventListener("click", event => {
      event.preventDefault();
      activateTab(tab.dataset.tab);
    });
  });

  // Hero and other tab buttons
  document.querySelectorAll("[data-tab]:not(.nav-tab)").forEach(button => {
    button.addEventListener("click", () => {
      activateTab(button.dataset.tab);
    });
  });

  // Brand and footer links
  document.querySelectorAll("[data-tab-link]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      activateTab(link.dataset.tabLink);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });

  // Browser back/forward and direct URL navigation
  function handleHashChange() {
    const name = window.location.hash.replace("#", "");
    activateTab(
      tabs.some(tab => tab.dataset.tab === name) ? name : "about",
      false
    );
  }

  window.addEventListener("hashchange", handleHashChange);

  const initialTab = window.location.hash.replace("#", "");

  activateTab(
    tabs.some(tab => tab.dataset.tab === initialTab)
      ? initialTab
      : "about",
    false
  );

  // FULL-SCREEN IMAGE VIEWER
  const modal = document.getElementById("imageModal");
  const modalImage = document.getElementById("modalImage");
  const closeButton = document.getElementById("closeImageModal");

  document.querySelectorAll("[data-fullscreen-image]").forEach(button => {
    button.addEventListener("click", () => {
      const image = button.querySelector("img");

      if (!image || !modal || !modalImage) return;

      modalImage.src = image.currentSrc || image.src;
      modalImage.alt = image.alt;

      modal.showModal();
      document.body.style.overflow = "hidden";

      closeButton?.focus();
    });
  });

  function closeModal() {
    if (modal?.open) modal.close();
  }

  closeButton?.addEventListener("click", closeModal);

  modal?.addEventListener("click", event => {
    if (event.target === modal) closeModal();
  });

  modal?.addEventListener("close", () => {
    document.body.style.overflow = "";
    modalImage.removeAttribute("src");
  });

  // FOOTER YEAR
  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

});
