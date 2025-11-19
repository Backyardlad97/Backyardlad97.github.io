const initPriorityFilter = () => {
  const buttons = document.querySelectorAll(".priority-btn");
  const cards = document.querySelectorAll("[data-service]");
  const liveRegion = document.getElementById("priority-update");
  const priorityCopy = {
    budget: "budget-friendly shoppers",
    balanced: "balanced value seekers",
    premium: "premium speed fans",
  };

  const setPriority = (priority, originButton) => {
    buttons.forEach((btn) => {
      const isActive = btn === originButton;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    cards.forEach((card) => {
      const tags = (card.dataset.tags || "").split(",");
      const match = tags.map((tag) => tag.trim()).includes(priority);
      card.classList.toggle("is-highlight", match);
      card.classList.toggle("is-dimmed", !match);
    });

    if (liveRegion) {
      const label = priorityCopy[priority] ?? `${priority} shoppers`;
      liveRegion.textContent = `Highlighting services for ${label}.`;
    }
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      setPriority(button.dataset.priority, button);
    });
  });

  const defaultButton = document.querySelector(".priority-btn.is-active");
  if (defaultButton) {
    setPriority(defaultButton.dataset.priority, defaultButton);
  }
};

const initScrollHelpers = () => {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  document.querySelectorAll("[data-scroll-target]").forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const selector = trigger.getAttribute("data-scroll-target");
      if (!selector) return;
      const target = document.querySelector(selector);
      if (!target) return;
      if (!prefersReducedMotion) {
        target.scrollIntoView({ behavior: "smooth" });
      } else {
        target.scrollIntoView();
      }
      event.preventDefault();
    });
  });
};

const initFooterYear = () => {
  const yearElement = document.getElementById("year");
  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }
};

const initCtaForm = () => {
  const form = document.querySelector(".cta-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const emailInput = form.querySelector("input[type='email']");
    const emailValue = emailInput?.value || "your inbox";
    form.reset();
    const message = document.createElement("p");
    message.className = "cta-feedback";
    message.textContent = `🎉 Alerts are on the way to ${emailValue}.`;
    form.appendChild(message);
    setTimeout(() => {
      message.remove();
    }, 4500);
  });
};

document.addEventListener("DOMContentLoaded", () => {
  initPriorityFilter();
  initScrollHelpers();
  initFooterYear();
  initCtaForm();
});
