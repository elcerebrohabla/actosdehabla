(() => {
  const routes = {
    inicio: 'view-home',
    teoria: 'view-theory',
    practica: 'view-practice',
    escenarios: 'view-scenarios',
    acerca: 'view-about'
  };

  const storageKey = 'actosdehabla:visited-routes';
  const sections = document.querySelectorAll('main > section[data-route]');
  const navLinks = document.querySelectorAll('.site-nav a');
  const progressBar = document.getElementById('progress-bar');
  const progressLabel = document.getElementById('progress-label');
  const resetButton = document.getElementById('reset-progress');

  const content = window.APP_CONTENT || {};
  const contentMap = [
    ['theory-content', content.theory],
    ['practice-content', content.practice],
    ['scenarios-content', content.scenarios],
    ['about-content', content.about]
  ];

  contentMap.forEach(([id, text]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text || '';
  });

  function readVisited() {
    try {
      const parsed = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return new Set(Array.isArray(parsed) ? parsed : []);
    } catch {
      return new Set();
    }
  }

  function saveVisited(visited) {
    localStorage.setItem(storageKey, JSON.stringify([...visited]));
  }

  const visitedRoutes = readVisited();

  function getRouteFromHash() {
    const route = window.location.hash.replace('#', '').trim();
    return routes[route] ? route : 'inicio';
  }

  function updateProgress() {
    const percent = Math.round((visitedRoutes.size / Object.keys(routes).length) * 100);
    progressBar.value = percent;
    progressLabel.textContent = `${percent}% completado`;
  }

  function updateNav(currentRoute) {
    navLinks.forEach((link) => {
      const isCurrent = link.getAttribute('href') === `#${currentRoute}`;
      link.setAttribute('aria-current', isCurrent ? 'page' : 'false');
    });
  }

  function showRoute(route) {
    sections.forEach((section) => {
      section.hidden = section.dataset.route !== route;
    });

    visitedRoutes.add(route);
    saveVisited(visitedRoutes);
    updateProgress();
    updateNav(route);
  }

  function render() {
    const route = getRouteFromHash();

    if (!window.location.hash) {
      window.location.hash = '#inicio';
      return;
    }

    showRoute(route);
  }

  resetButton.addEventListener('click', () => {
    visitedRoutes.clear();
    localStorage.removeItem(storageKey);
    const route = getRouteFromHash();
    showRoute(route);
  });

  window.addEventListener('hashchange', render);
  render();
})();
