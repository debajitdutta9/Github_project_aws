(() => {
  const username = "debajitdutta9";
  const panel = document.querySelector("[data-github-panel]");
  if (!panel) return;

  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);

  const renderError = (message) => {
    panel.innerHTML = `<div class="github-error"><div><p>${escapeHtml(message)}</p><button class="github-retry" type="button" data-github-retry>Try again</button></div></div>`;
  };

  const loadProfile = async () => {
    panel.innerHTML = '<div class="loading-state"><span class="loader"></span><span>Loading public GitHub profile…</span></div>';
    try {
      const [profileResponse, reposResponse] = await Promise.all([
        fetch(`https://api.github.com/users/${username}`, { headers: { Accept: "application/vnd.github+json" } }),
        fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=4&type=owner`, { headers: { Accept: "application/vnd.github+json" } })
      ]);
      if (!profileResponse.ok || !reposResponse.ok) {
        if ([403, 429].includes(profileResponse.status) || [403, 429].includes(reposResponse.status)) {
          throw new Error("GitHub’s public API rate limit was reached. Please try again later or visit the profile directly.");
        }
        if (profileResponse.status === 404) throw new Error("This GitHub profile could not be found. Check the username in js/github.js.");
        throw new Error(`GitHub returned an error (HTTP ${profileResponse.status || reposResponse.status}). Please try again later.`);
      }
      const [profile, repos] = await Promise.all([profileResponse.json(), reposResponse.json()]);
      if (!Array.isArray(repos)) throw new Error("GitHub returned repository data in an unexpected format.");
      const repoMarkup = repos.length
        ? repos.map((repo) => `<a class="repo-item" href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer"><span class="repo-name">${escapeHtml(repo.name)}</span><span class="repo-language">${escapeHtml(repo.language || "No language set")}</span><p class="repo-description">${escapeHtml(repo.description || "No description provided.")}</p></a>`).join("")
        : '<div class="github-empty">No public repositories to show yet.</div>';
      const bio = profile.bio ? escapeHtml(profile.bio) : "Aspiring software developer · learning in public";
      panel.innerHTML = `<div class="github-profile"><img class="github-avatar" src="${escapeHtml(profile.avatar_url)}" alt="" loading="lazy"><div><h3>${escapeHtml(profile.name || profile.login)}</h3><p>@${escapeHtml(profile.login)} · ${bio}</p></div></div><div class="github-stats"><span><strong>${Number(profile.public_repos) || 0}</strong> public repos</span><span><strong>${Number(profile.followers) || 0}</strong> followers</span><span><strong>${Number(profile.following) || 0}</strong> following</span></div><div class="repo-list">${repoMarkup}</div>`;
      const avatar = panel.querySelector(".github-avatar");
      avatar.addEventListener("error", () => avatar.remove(), { once: true });
    } catch (error) {
      renderError(error instanceof Error ? error.message : "Could not load GitHub data. Please try again.");
    }
  };

  panel.addEventListener("click", (event) => {
    if (event.target.closest("[data-github-retry]")) loadProfile();
  });
  loadProfile();
})();
