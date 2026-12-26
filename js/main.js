(() => {
  const body = document.body;
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const menu = document.querySelector(".nav-menu");
  const progress = document.querySelector(".scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  const themeButtons = document.querySelectorAll(".theme-toggle");
  const toast = document.querySelector(".toast");
  let toastTimer;

  window.showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 5000);
  };

  const updateThemeButtons = (theme) => {
    themeButtons.forEach((button) => {
      const nextTheme = theme === "light" ? "dark" : "light";
      button.setAttribute("aria-label", `Switch to ${nextTheme} theme`);
      button.querySelector(".theme-icon").textContent = theme === "light" ? "☾" : "☼";
    });
  };

  let savedTheme = null;
  try {
    savedTheme = window.localStorage.getItem("portfolio-theme");
  } catch (error) {
    savedTheme = null;
  }
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  body.dataset.theme = initialTheme;
  updateThemeButtons(initialTheme);
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
  themeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const nextTheme = body.dataset.theme === "light" ? "dark" : "light";
      body.dataset.theme = nextTheme;
      updateThemeButtons(nextTheme);
      try {
        window.localStorage.setItem("portfolio-theme", nextTheme);
      } catch (error) {
        window.showToast("Theme changed for this visit. Browser storage is unavailable.");
      }
    });
  });

  if (menuToggle && menu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      menu.classList.toggle("open", !isOpen);
    });
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        menu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        menu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
        menuToggle.focus();
      }
    });
  }

  const updateScrollUi = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${percentage}%`;
    if (header) header.classList.toggle("scrolled", window.scrollY > 8);
    if (backToTop) backToTop.classList.toggle("visible", window.scrollY > 500);
  };
  window.addEventListener("scroll", updateScrollUi, { passive: true });
  updateScrollUi();
  if (backToTop) backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
  document.querySelectorAll("[data-email-display]").forEach((element) => {
    element.textContent = "Add your email";
  });
  document.querySelectorAll("[data-resume]").forEach((button) => {
    button.addEventListener("click", () => {
      window.showToast("Resume not added yet. Add your PDF at assets/resume/debajit-dutta-resume.pdf and update this button.");
    });
  });

  const revealItems = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("revealed"));
  }

  const typingElement = document.querySelector("[data-typing]");
  if (typingElement) {
    const phrases = ["Aspiring Software Developer", "Java Developer", "Web Development Enthusiast", "DevOps Learner", "Problem Solver"];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      typingElement.textContent = phrases[0];
    } else {
      let phraseIndex = 0;
      let characterIndex = 0;
      let deleting = false;
      const typeNext = () => {
        const phrase = phrases[phraseIndex];
        characterIndex += deleting ? -1 : 1;
        typingElement.textContent = phrase.slice(0, characterIndex);
        if (!deleting && characterIndex === phrase.length) {
          deleting = true;
          window.setTimeout(typeNext, 1400);
          return;
        }
        if (deleting && characterIndex === 0) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % phrases.length;
        }
        window.setTimeout(typeNext, deleting ? 42 : 78);
      };
      window.setTimeout(typeNext, 300);
    }
  }

  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && sections.length) {
    const navLinks = document.querySelectorAll(".nav-link");
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          const target = new URL(link.href, window.location.href);
          const routeName = target.pathname.split("/").pop();
          const targetId = target.hash.slice(1) || ({ "about.html": "about", "projects.html": "projects", "contact.html": "contact" })[routeName];
          const isActive = targetId === entry.target.id;
          link.classList.toggle("active", isActive);
          if (isActive) link.setAttribute("aria-current", "location");
          else if (link.getAttribute("aria-current") === "location") link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-25% 0px -65% 0px" });
    sections.forEach((section) => sectionObserver.observe(section));
  }
})();
