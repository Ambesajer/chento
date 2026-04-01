const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav");
const navigationLinks = document.querySelectorAll(".nav a");
const revealElements = document.querySelectorAll(".reveal");
const yearElement = document.getElementById("year");
const projectGrid = document.querySelector("[data-project-pagination]");
const projectPagination = document.querySelector("[data-project-pagination-controls]");
const projectPrevButton = document.querySelector("[data-project-prev]");
const projectNextButton = document.querySelector("[data-project-next]");
const projectStatus = document.querySelector("[data-project-status]");

if (yearElement) {
  // Keeps the footer year current without manual edits.
  yearElement.textContent = new Date().getFullYear();
}

if (menuToggle && navigation) {
  // Mobile navigation opens as a compact overlay under the top bar.
  menuToggle.addEventListener("click", () => {
    const isOpen = navigation.classList.toggle("is-open");
    document.body.classList.toggle("nav-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navigationLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navigation.classList.remove("is-open");
      document.body.classList.remove("nav-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

if ("IntersectionObserver" in window) {
  // Reveals sections progressively to keep scrolling calm and lightweight.
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.16,
      rootMargin: "0px 0px -40px 0px",
    }
  );

  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

if (projectGrid && projectPagination) {
  const projectCards = Array.from(projectGrid.querySelectorAll(".project-card"));
  const projectsPerPage = 3;
  const totalPages = Math.ceil(projectCards.length / projectsPerPage);
  let currentPage = 0;

  const setProjectPage = (pageIndex) => {
    currentPage = pageIndex;
    projectGrid.classList.add("is-transitioning");

    window.setTimeout(() => {
      projectCards.forEach((card, index) => {
        const start = currentPage * projectsPerPage;
        const end = start + projectsPerPage;
        const shouldShow = index >= start && index < end;

        card.hidden = !shouldShow;

        // Cards shown through pagination should read as visible immediately.
        if (shouldShow) {
          card.classList.add("is-visible");
        }
      });

      if (projectPrevButton) {
        projectPrevButton.disabled = currentPage === 0;
      }

      if (projectNextButton) {
        projectNextButton.disabled = currentPage === totalPages - 1;
      }

      if (projectStatus) {
        projectStatus.textContent = `${currentPage + 1} / ${totalPages}`;
      }

      requestAnimationFrame(() => {
        projectGrid.classList.remove("is-transitioning");
      });
    }, 120);
  };

  if (totalPages <= 1) {
    projectPagination.hidden = true;
  } else {
    if (projectPrevButton) {
      projectPrevButton.addEventListener("click", () => {
        if (currentPage > 0) {
          setProjectPage(currentPage - 1);
        }
      });
    }

    if (projectNextButton) {
      projectNextButton.addEventListener("click", () => {
        if (currentPage < totalPages - 1) {
          setProjectPage(currentPage + 1);
        }
      });
    }
  }

  setProjectPage(0);
}
