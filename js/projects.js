(() => {
  const githubUrl = "https://github.com/debajitdutta9/Github_devops";
  const projects = [
    {
      title: "GitHub DevOps",
      description: "A repository for learning and practicing Git commands, GitHub workflows, and DevOps fundamentals.",
      technologies: ["Git", "GitHub", "DevOps"],
      category: "Learning repository",
      symbol: "⌘",
      label: "VERSION CONTROL / DEVOPS",
      repository: githubUrl,
      demo: ""
    },
    {
      title: "Your next project",
      description: "Add a real project here: describe the problem, what you built, and what you learned.",
      technologies: ["Add technology"],
      category: "Editable placeholder",
      symbol: "+",
      label: "YOUR NEXT BUILD",
      repository: "",
      demo: "",
      placeholder: true
    },
    {
      title: "Another project",
      description: "Replace this card with a project you’ve worked on. Include only a repository or demo that exists.",
      technologies: ["Add technology"],
      category: "Editable placeholder",
      symbol: "+",
      label: "ROOM TO GROW",
      repository: "",
      demo: "",
      placeholder: true
    }
  ];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const renderCard = (project, index) => {
    const tags = project.technologies.map((technology) => `<span>${escapeHtml(technology)}</span>`).join("");
    const actions = project.placeholder
      ? '<span class="project-link-muted">Add a real repository or demo to enable links</span>'
      : `<a class="project-link" href="${escapeHtml(project.repository)}" target="_blank" rel="noopener noreferrer">GitHub repository ↗</a>${project.demo ? `<a class="project-link" href="${escapeHtml(project.demo)}" target="_blank" rel="noopener noreferrer">Live demo ↗</a>` : '<span class="project-link-muted">No live demo yet</span>'}`;
    const visual = project.placeholder
      ? `<div class="project-placeholder" aria-hidden="true"><span>＋</span><span>Project artwork placeholder</span></div>`
      : `<div class="project-art" role="img" aria-label="Abstract project illustration for ${escapeHtml(project.title)}"><span class="project-number">PROJECT / ${String(index + 1).padStart(2, "0")}</span><span class="project-art-mark" aria-hidden="true">${escapeHtml(project.symbol)}</span><span class="project-art-label">${escapeHtml(project.label)}</span></div>`;
    return `<article class="project-card" data-project-card>${visual}<div class="project-body"><div class="project-meta"><span>${escapeHtml(project.category)}</span><span>${String(index + 1).padStart(2, "0")} / 03</span></div><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.description)}</p><div class="project-tags">${tags}</div><div class="project-links">${actions}</div></div></article>`;
  };

  document.querySelectorAll("[data-project-list]").forEach((list) => {
    const isLimited = Number.parseInt(list.dataset.limit || "", 10);
    const visibleProjects = Number.isFinite(isLimited) ? projects.slice(0, isLimited) : projects;
    const filterContainer = document.querySelector("[data-project-filters]");
    const technologies = [...new Set(projects.filter((project) => !project.placeholder).flatMap((project) => project.technologies))];
    let activeFilter = "All";

    const render = () => {
      const filteredProjects = visibleProjects.filter((project) => activeFilter === "All" || project.technologies.includes(activeFilter));
      list.innerHTML = filteredProjects.length
        ? filteredProjects.map(renderCard).join("")
        : '<p class="project-empty">No projects match this technology yet. Choose another filter to explore.</p>';
    };

    if (filterContainer) {
      const filters = ["All", ...technologies];
      filterContainer.innerHTML = filters.map((filter) => `<button class="filter-button${filter === activeFilter ? " active" : ""}" type="button" data-project-filter="${escapeHtml(filter)}" aria-pressed="${filter === activeFilter}">${escapeHtml(filter)}</button>`).join("");
      filterContainer.addEventListener("click", (event) => {
        const button = event.target.closest("[data-project-filter]");
        if (!button) return;
        activeFilter = button.dataset.projectFilter;
        filterContainer.querySelectorAll("[data-project-filter]").forEach((filterButton) => {
          const selected = filterButton === button;
          filterButton.classList.toggle("active", selected);
          filterButton.setAttribute("aria-pressed", String(selected));
        });
        render();
      });
    }
    render();
  });
})();
