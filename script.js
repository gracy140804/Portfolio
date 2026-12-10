import {
  PROJECTS,
  FILTER_OPTIONS,
  filterProjects,
  getProjectById,
  getCategoryCounts,
  resolveResumeTemplate,
} from './portfolio-data.js';

let activeFilter = 'all';

function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const drawer = document.getElementById('mobileDrawer');
  if (!toggleBtn || !drawer) return;

  const setOpen = (isOpen) => {
    drawer.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = drawer.classList.contains('is-open');
    setOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      setOpen(false);
    }
  });
}

function initScrollSpy() {
  const navLinks = Array.from(document.querySelectorAll('.nav-desktop .nav-link'));
  const sectionIds = navLinks
    .map((link) => link.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => href.slice(1));

  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!sections.length) return;

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    let currentId = null;

    for (const section of sections) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.slice(1);
      link.classList.toggle('is-active', Boolean(currentId) && targetId === currentId);
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

function renderFilterBar() {
  const container = document.getElementById('projectFilters');
  if (!container) return;

  const counts = getCategoryCounts(PROJECTS);
  container.innerHTML = '';

  FILTER_OPTIONS.forEach((option) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-tab';
    button.dataset.filter = option.id;
    button.setAttribute('aria-pressed', String(option.id === activeFilter));

    const labelSpan = document.createElement('span');
    labelSpan.textContent = option.label;

    const countSpan = document.createElement('span');
    countSpan.className = 'filter-count';
    countSpan.textContent = `(${counts[option.id] ?? 0})`;

    button.append(labelSpan, countSpan);

    button.addEventListener('click', () => {
      activeFilter = option.id;
      renderFilterBar();
      renderProjects();
    });

    container.appendChild(button);
  });
}

function openProjectDialog(projectId) {
  const project = getProjectById(PROJECTS, projectId);
  const dialog = document.getElementById('projectDialog');
  if (!project || !dialog) return;

  const kicker = document.getElementById('dialogKicker');
  const mediaContainer = document.getElementById('dialogMedia');
  const title = document.getElementById('dialogTitle');
  const stack = document.getElementById('dialogStack');
  const summary = document.getElementById('dialogSummary');
  const highlightsList = document.getElementById('dialogHighlights');
  const actionsEl = document.getElementById('dialogActions');

  kicker.textContent = `${project.subtitle} · ${project.year}`;
  mediaContainer.innerHTML = '';
  const image = document.createElement('img');
  image.src = project.image;
  image.alt = `${project.title} preview`;
  image.referrerPolicy = 'no-referrer';
  mediaContainer.appendChild(image);

  title.textContent = project.title;
  stack.textContent = project.stack.join(' · ');
  summary.textContent = project.summary;

  highlightsList.innerHTML = '';
  project.highlights.forEach((point) => {
    const li = document.createElement('li');
    li.textContent = point;
    highlightsList.appendChild(li);
  });

  actionsEl.innerHTML = '';
  if (project.liveUrl) {
    const liveLink = document.createElement('a');
    liveLink.href = project.liveUrl;
    liveLink.target = '_blank';
    liveLink.rel = 'noopener noreferrer';
    liveLink.className = 'btn btn-primary';
    liveLink.textContent = project.liveUrl.includes('github.com')
      ? 'View GitHub Repository'
      : 'Visit Live Website';
    actionsEl.appendChild(liveLink);
  }

  if (project.detailUrl) {
    const detailLink = document.createElement('a');
    detailLink.href = project.detailUrl;
    detailLink.className = project.liveUrl ? 'btn btn-secondary' : 'btn btn-primary';
    detailLink.textContent = 'Full Case Study Page';
    actionsEl.appendChild(detailLink);
  }

  if (typeof dialog.showModal === 'function') {
    dialog.showModal();
  } else {
    dialog.setAttribute('open', '');
  }
}

function renderProjects() {
  const grid = document.getElementById('projectsGrid');
  if (!grid) return;

  const visibleProjects = filterProjects(PROJECTS, activeFilter);
  grid.innerHTML = '';

  if (visibleProjects.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'projects-empty';
    empty.textContent = 'No projects match this filter.';
    grid.appendChild(empty);
    return;
  }

  visibleProjects.forEach((project) => {
    const card = document.createElement('article');
    card.className = 'project-card';
    card.dataset.projectId = project.id;

    const mediaBtn = document.createElement('button');
    mediaBtn.type = 'button';
    mediaBtn.className = 'project-media-btn';
    mediaBtn.setAttribute('aria-label', `Inspect ${project.title} project details`);
    mediaBtn.addEventListener('click', () => openProjectDialog(project.id));

    const img = document.createElement('img');
    img.src = project.image;
    img.alt = `${project.title} — ${project.subtitle}`;
    img.loading = 'lazy';
    img.referrerPolicy = 'no-referrer';
    mediaBtn.appendChild(img);

    const body = document.createElement('div');
    body.className = 'project-body';

    const meta = document.createElement('div');
    meta.className = 'project-meta';
    const stackPreview = project.stack.slice(0, 2).join(' · ');
    if (project.featured) {
      const highlight = document.createElement('span');
      highlight.className = 'is-highlight';
      highlight.textContent = 'Resume Highlight';
      const sep = document.createElement('span');
      sep.className = 'sep';
      sep.setAttribute('aria-hidden', 'true');
      sep.textContent = '·';
      const rest = document.createElement('span');
      rest.textContent = stackPreview;
      meta.append(highlight, sep, rest);
    } else {
      meta.textContent = `${stackPreview} · ${project.year}`;
    }

    const heading = document.createElement('h3');
    heading.className = 'project-title';
    heading.textContent = project.title;

    const summary = document.createElement('p');
    summary.className = 'project-summary';
    summary.textContent = project.summary;

    const footer = document.createElement('div');
    footer.className = 'project-footer';

    const inspectBtn = document.createElement('button');
    inspectBtn.type = 'button';
    inspectBtn.className = 'project-action-btn';
    inspectBtn.textContent = 'Case Study';
    inspectBtn.setAttribute('aria-label', `Open ${project.title} case study`);
    inspectBtn.addEventListener('click', () => openProjectDialog(project.id));
    footer.appendChild(inspectBtn);

    if (project.liveUrl) {
      const extLink = document.createElement('a');
      extLink.href = project.liveUrl;
      extLink.target = '_blank';
      extLink.rel = 'noopener noreferrer';
      extLink.className = 'project-ext-link';
      extLink.textContent = project.liveUrl.includes('github.com') ? 'GitHub ↗' : 'Live Site ↗';
      footer.appendChild(extLink);
    }

    body.append(meta, heading, summary, footer);
    card.append(mediaBtn, body);
    grid.appendChild(card);
  });
}

function initProjectDialog() {
  const dialog = document.getElementById('projectDialog');
  const closeBtn = document.getElementById('dialogCloseBtn');
  if (!dialog || !closeBtn) return;

  const closeDialog = () => {
    if (typeof dialog.close === 'function' && dialog.open) {
      dialog.close();
    } else {
      dialog.removeAttribute('open');
    }
  };

  closeBtn.addEventListener('click', closeDialog);

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) {
      closeDialog();
    }
  });
}

function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const feedback = document.getElementById('copyFeedback');
  if (!copyBtn || !feedback) return;

  const email = 'gracysahayam@gmail.com';
  let timerId = null;

  copyBtn.addEventListener('click', async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement('input');
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
      }
      feedback.textContent = 'Email copied: gracysahayam@gmail.com';
    } catch {
      feedback.textContent = 'Email: gracysahayam@gmail.com';
    }

    if (timerId) window.clearTimeout(timerId);
    timerId = window.setTimeout(() => {
      feedback.textContent = '';
    }, 4000);
  });
}

function initPrintResume() {
  const buttons = [
    document.getElementById('printResumeBtn'),
    document.getElementById('printResumeHeaderBtn'),
    document.getElementById('printResumeMobileBtn'),
  ].filter(Boolean);

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      window.print();
    });
  });
}

function initResumeTemplateToggle() {
  const sheet = document.getElementById('resume-sheet');
  const buttons = Array.from(document.querySelectorAll('[data-resume-template]'));
  if (!sheet || !buttons.length) return;

  const setTemplate = (mode) => {
    const resolved = resolveResumeTemplate(mode);
    sheet.dataset.template = resolved;
    buttons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.resumeTemplate === resolved));
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      setTemplate(btn.dataset.resumeTemplate);
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initScrollSpy();
  renderFilterBar();
  renderProjects();
  initProjectDialog();
  initCopyEmail();
  initPrintResume();
  initResumeTemplateToggle();
});
