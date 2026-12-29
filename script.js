
"use strict";

document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // TAB NAVIGATION
  // =====================================

  const tabs = [
    ...document.querySelectorAll(".nav-tab")
  ];

  const panels = [
    ...document.querySelectorAll(".tab-panel")
  ];

  function activateTab(name, focus = false) {

    const selected = tabs.find(
      tab => tab.dataset.tab === name
    );

    if (!selected) return;

    tabs.forEach(tab => {

      const active = tab === selected;

      tab.classList.toggle("is-active", active);

      tab.setAttribute(
        "aria-selected",
        String(active)
      );

      tab.tabIndex = active ? 0 : -1;

    });

    panels.forEach(panel => {

      const active =
        panel.id === selected.getAttribute("aria-controls");

      panel.hidden = !active;

      panel.classList.toggle("is-active", active);

    });

    if (focus) selected.focus();

    history.replaceState(null, "", "#" + name);
  }


  // Click navigation

  tabs.forEach((tab, index) => {

    tab.addEventListener("click", () => {
      activateTab(tab.dataset.tab);
    });

    // Keyboard navigation

    tab.addEventListener("keydown", event => {

      let next = index;

      if (event.key === "ArrowRight") {
        next = (index + 1) % tabs.length;
      }

      else if (event.key === "ArrowLeft") {
        next = (index - 1 + tabs.length) % tabs.length;
      }

      else if (event.key === "Home") {
        next = 0;
      }

      else if (event.key === "End") {
        next = tabs.length - 1;
      }

      else {
        return;
      }

      event.preventDefault();

      activateTab(tabs[next].dataset.tab, true);

    });

  });


  // Logo and hero buttons

  document.querySelectorAll(
    "[data-tab-link], .primary-button"
  ).forEach(button => {

    button.addEventListener("click", event => {

      event.preventDefault();

      const name =
        button.dataset.tabLink || button.dataset.tab;

      activateTab(name);

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });

  });


  // =====================================
  // FULL-SCREEN IMAGE VIEWER
  // =====================================

  const modal = document.getElementById("imageModal");

  const modalImage = document.getElementById("modalImage");

  const closeButton = document.getElementById("closeImageModal");

  const imageButtons = document.querySelectorAll(
    "[data-fullscreen-image]"
  );

  imageButtons.forEach(button => {

    button.addEventListener("click", () => {

      const image = button.querySelector("img");

      if (!image || !modal || !modalImage) return;

      modalImage.src = image.currentSrc || image.src;

      modalImage.alt = image.alt;

      modal.showModal();

      document.body.style.overflow = "hidden";

      closeButton.focus();

    });

  });


  function closeModal() {

    if (modal && modal.open) {
      modal.close();
    }

    document.body.style.overflow = "";

  }


  if (closeButton) {
    closeButton.addEventListener("click", closeModal);
  }


  if (modal) {

    modal.addEventListener("click", event => {

      if (event.target === modal) {
        closeModal();
      }

    });

    modal.addEventListener("close", () => {

      document.body.style.overflow = "";

      modalImage.removeAttribute("src");

    });

  }


  // =====================================
  // FOOTER YEAR
  // =====================================

  const year = document.getElementById("year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  // =====================================
  // OPEN TAB FROM URL HASH
  // =====================================

  const initialTab = location.hash.substring(1);

  if (tabs.some(tab => tab.dataset.tab === initialTab)) {
    activateTab(initialTab);
  }

});


  const year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());

  const initialTab = window.location.hash.slice(1);
  if (tabs.some((tab) => tab.dataset.tab === initialTab)) activateTab(initialTab);
})();
