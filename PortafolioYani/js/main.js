// main.js - Lógica del portafolio de Yanine
// Script clásico compatible con apertura directa (file://) sin módulos ES ni fetch

document.addEventListener('DOMContentLoaded', function () {
  if (typeof PROYECTOS === 'undefined' || !Array.isArray(PROYECTOS)) {
    console.error('No se encontró el arreglo PROYECTOS en datos.js.');
    return;
  }

  // Estado
  let currentProjectId = null;
  let currentStageFilter = 'TODAS';
  let lastTriggerElement = null;
  let revealObserver = null;

  // Referencias al DOM
  const loadingOverlay = document.getElementById('loading-overlay');
  const backTopBtn = document.getElementById('back-top');
  const navToggle = document.getElementById('nav-toggle');
  const navbarNav = document.getElementById('navbar-nav');
  const navLinks = document.querySelectorAll('.navbar-nav a');
  const aboutLearningsContainer = document.getElementById('about-learnings');
  const archiveCounter = document.getElementById('archive-counter');
  const featuredContainer = document.getElementById('featured-projects');
  const featuredEmpty = document.getElementById('featured-empty');
  const tracklistContainer = document.getElementById('tracklist');
  const detailPanel = document.getElementById('detail-panel');
  const toolkitContainer = document.getElementById('toolkit-grid');
  const learningLogContainer = document.getElementById('learning-log');
  const filterButtons = document.querySelectorAll('.filter-btn');

  const prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ==========================================================================
  // UTILIDADES
  // ==========================================================================
  function escapeHtml(value) {
    return String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function padId(id) {
    return String(id).padStart(2, '0');
  }

  function stageLabel(etapa) {
    return String(etapa || '').replace(/^\d+\s+/, '');
  }

  function findProjectById(rawId) {
    if (rawId == null) return null;
    const normalized = padId(String(rawId).trim());
    return PROYECTOS.find(function (p) {
      return padId(p.id) === normalized;
    }) || null;
  }

  function getFilteredProjects() {
    if (currentStageFilter === 'TODAS') return PROYECTOS;
    return PROYECTOS.filter(function (p) {
      return p.etapa === currentStageFilter;
    });
  }

  function isEditableTarget(target) {
    if (!target) return false;
    const tag = target.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  }

  // ==========================================================================
  // INICIALIZACIÓN
  // ==========================================================================
  function init() {
    document.documentElement.classList.remove('no-js');

    try {
      setupRevealObserver();
      renderAboutLearnings();
      renderToolkit();
      renderLearningLog();
      renderArchive();

      setupMobileMenu();
      setupFilters();
      setupBackToTop();
      setupHashRouting();
      setupNavHighlight();
      setupTouchGestures();
      setupKeyboardShortcuts();

      handleInitialHash();
    } catch (error) {
      console.error('Error al inicializar el portafolio:', error);
    } finally {
      document.body.classList.add('loaded');
      if (loadingOverlay) {
        loadingOverlay.classList.add('hidden');
        loadingOverlay.setAttribute('aria-hidden', 'true');
      }
    }
  }

  // ==========================================================================
  // REVEAL OBSERVER (IntersectionObserver)
  // ==========================================================================
  function setupRevealObserver() {
    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach(function (el) {
        el.classList.add('in');
      });
      return;
    }

    revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });

    observeReveals(document);
  }

  function observeReveals(root) {
    const scope = root || document;
    const elements = scope.querySelectorAll('.reveal:not(.in)');
    elements.forEach(function (el) {
      if (prefersReducedMotion || !revealObserver) {
        el.classList.add('in');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // ==========================================================================
  // RENDER: SOBRE MÍ — QUÉ APRENDÍ (desde campos aprendizajes)
  // ==========================================================================
  function renderAboutLearnings() {
    if (!aboutLearningsContainer) return;

    const uniqueStages = Array.from(new Set(PROYECTOS.map(function (p) { return p.etapa; })));

    aboutLearningsContainer.innerHTML = uniqueStages.map(function (etapa) {
      const stageProjects = PROYECTOS.filter(function (p) { return p.etapa === etapa; });
      const withLearning = stageProjects.filter(function (p) {
        return p.aprendizajes && p.aprendizajes !== '[POR_COMPLETAR]';
      });
      const sourceProject = withLearning.length > 0
        ? withLearning[withLearning.length - 1]
        : stageProjects[stageProjects.length - 1];

      return `
        <li class="panel about-learning-card">
          <span class="pixel about-learning-stage">${escapeHtml(stageLabel(etapa))}</span>
          <p class="about-learning-text">${escapeHtml(sourceProject ? sourceProject.aprendizajes : '[POR_COMPLETAR]')}</p>
        </li>
      `;
    }).join('');
  }

  // ==========================================================================
  // RENDER: HERRAMIENTAS (desde campos tecnologias + TOOLKIT)
  // ==========================================================================
  function renderToolkit() {
    if (!toolkitContainer) return;

    const allTechs = Array.from(new Set(PROYECTOS.flatMap(function (p) {
      return Array.isArray(p.tecnologias) ? p.tecnologias : [];
    })));

    const frontendList = (typeof TOOLKIT !== 'undefined' && Array.isArray(TOOLKIT.frontend))
      ? TOOLKIT.frontend
      : ['HTML5', 'CSS3', 'JavaScript', 'Bootstrap 5', 'Bootstrap Icons', 'SVG'];

    const toolsList = (typeof TOOLKIT !== 'undefined' && Array.isArray(TOOLKIT.tools))
      ? TOOLKIT.tools
      : ['PowerShell con nslookup', 'Google Fonts', 'editor de código'];

    const otherFromProjects = allTechs.filter(function (t) {
      return !/^(HTML5?|CSS3?(\s*\(.*\))?|JavaScript(\s*\((script\.js|js\/.*)\))?|Bootstrap(\s+5(\.\d+\.\d+)?|\s+Icons)?(\s*\(.*\))?|SVG|PowerShell.*|Google Fonts|editor de código)$/i.test(t);
    });

    const otherConfirmList = (typeof TOOLKIT !== 'undefined' && Array.isArray(TOOLKIT.other))
      ? TOOLKIT.other
      : ['Git', 'GitHub'];

    const otherList = Array.from(new Set(otherFromProjects.concat(otherConfirmList)));

    const categories = [
      { label: 'FRONTEND', items: frontendList },
      { label: 'HERRAMIENTAS', items: toolsList },
      { label: 'OTROS', items: otherList }
    ];

    toolkitContainer.innerHTML = categories.map(function (cat) {
      return `
        <div class="toolkit-category panel reveal">
          <h3 class="category-title">${escapeHtml(cat.label)}</h3>
          <ul class="tech-list">
            ${cat.items.map(function (item) {
              return `<li class="tech-item">${escapeHtml(item)}</li>`;
            }).join('')}
          </ul>
        </div>
      `;
    }).join('');

    observeReveals(toolkitContainer);
  }

  // ==========================================================================
  // RENDER: BITÁCORA DE APRENDIZAJE ([REGISTRO_01] .. [REGISTRO_06])
  // ==========================================================================
  function renderLearningLog() {
    if (!learningLogContainer) return;

    const uniqueStages = Array.from(new Set(PROYECTOS.map(function (p) { return p.etapa; })));

    learningLogContainer.innerHTML = uniqueStages.map(function (etapa, i) {
      const stageProjects = PROYECTOS.filter(function (p) { return p.etapa === etapa; });
      const completeProject = stageProjects.find(function (p) {
        const dif = p.dificultades || p.dificultes;
        return dif && dif !== '[POR_COMPLETAR]' && p.aprendizajes && p.aprendizajes !== '[POR_COMPLETAR]';
      }) || stageProjects[0];

      const dificultadText = completeProject
        ? (completeProject.dificultades || completeProject.dificultes || '[POR_COMPLETAR]')
        : '[POR_COMPLETAR]';
      const aprendizajeText = completeProject
        ? (completeProject.aprendizajes || '[POR_COMPLETAR]')
        : '[POR_COMPLETAR]';

      return `
        <article class="log-entry panel reveal" style="transition-delay: ${i * 0.05}s;">
          <div>
            <div class="log-index">[REGISTRO_${padId(i + 1)}]</div>
            <p class="log-stage">${escapeHtml(stageLabel(etapa))}</p>
          </div>
          <div class="log-difficulty"><strong>Dificultad: </strong>${escapeHtml(dificultadText)}</div>
          <div class="log-learn"><strong>Aprendizaje: </strong>${escapeHtml(aprendizajeText)}</div>
        </article>
      `;
    }).join('');

    observeReveals(learningLogContainer);
  }

  // ==========================================================================
  // RENDER: ARCHIVO (contador, destacados y lista de proyectos)
  // ==========================================================================
  function renderArchive() {
    const filtered = getFilteredProjects();
    updateArchiveCounter(filtered.length);
    renderFeaturedProjects(filtered);
    renderTracklist(filtered);
  }

  function updateArchiveCounter(count) {
    if (!archiveCounter) return;
    if (currentStageFilter === 'TODAS') {
      archiveCounter.textContent = '02 · ' + PROYECTOS.length + ' PROYECTOS';
    } else {
      archiveCounter.textContent = '02 · ' + count + ' DE ' + PROYECTOS.length + ' PROYECTOS';
    }
  }

  function renderFeaturedProjects(filtered) {
    if (!featuredContainer) return;

    const destacados = (filtered || getFilteredProjects()).filter(function (p) {
      return p.destacado;
    });

    if (destacados.length === 0) {
      featuredContainer.innerHTML = '';
      featuredContainer.classList.add('hidden');
      if (featuredEmpty) {
        featuredEmpty.textContent = 'No hay proyectos destacados en esta etapa. Puedes explorar los trabajos de la etapa en la lista inferior.';
        featuredEmpty.classList.remove('hidden');
      }
      return;
    }

    featuredContainer.classList.remove('hidden');
    if (featuredEmpty) {
      featuredEmpty.textContent = '';
      featuredEmpty.classList.add('hidden');
    }

    featuredContainer.innerHTML = destacados.map(function (p, i) {
      const idStr = padId(p.id);
      return `
        <li class="project-card-featured-item">
          <button type="button" class="project-card-featured panel reveal" data-id="${escapeHtml(idStr)}" aria-label="Ver proyecto ${idStr}: ${escapeHtml(p.titulo)}" style="transition-delay: ${i * 0.05}s;">
            ${createPreview(p)}
            <div class="card-header">
              <h4 class="card-title">${escapeHtml(p.titulo)}</h4>
              <span class="project-id">[PROYECTO_${idStr}]</span>
            </div>
            ${i === 0 ? `<p class="card-desc">${escapeHtml(p.tarjeta)}</p>` : ''}
          </button>
        </li>
      `;
    }).join('');

    featuredContainer.querySelectorAll('.project-card-featured').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetail(btn.dataset.id, btn);
      });
    });

    observeReveals(featuredContainer);
  }

  function renderTracklist(filtered) {
    if (!tracklistContainer) return;

    const list = filtered || getFilteredProjects();

    tracklistContainer.innerHTML = list.map(function (p, i) {
      const idStr = padId(p.id);
      const isActive = currentProjectId && padId(currentProjectId) === idStr;
      const techSummary = Array.isArray(p.tecnologias) ? p.tecnologias.slice(0, 3).join(' · ') : '';

      return `
        <li class="tracklist-row">
          <button type="button" class="track-item reveal${isActive ? ' active' : ''}" data-id="${escapeHtml(idStr)}" aria-pressed="${isActive ? 'true' : 'false'}" aria-label="Abrir proyecto ${idStr}: ${escapeHtml(p.titulo)} — ${escapeHtml(stageLabel(p.etapa))}" style="transition-delay: ${i * 0.02}s;">
            <span class="track-number">${idStr}</span>
            <span class="track-title">${escapeHtml(p.titulo)}</span>
            <span class="track-stage">${escapeHtml(stageLabel(p.etapa))}</span>
            <span class="track-tech">${escapeHtml(techSummary)}</span>
            <span class="track-chevron" aria-hidden="true">▶</span>
          </button>
        </li>
      `;
    }).join('');

    tracklistContainer.querySelectorAll('.track-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openDetail(btn.dataset.id, btn);
      });
    });

    observeReveals(tracklistContainer);
  }

  // ==========================================================================
  // COMPONENTE VISTA PREVIA 16:9
  // ==========================================================================
  function createPreview(project) {
    const idStr = padId(project.id);

    if (project.captura) {
      return `
        <div class="preview">
          <img class="preview-img" src="${escapeHtml(project.captura)}" alt="Captura del proyecto ${idStr}: ${escapeHtml(project.titulo)}" loading="lazy">
        </div>
      `;
    }

    return `
      <div class="preview">
        <div class="preview-placeholder scanlines">
          <span class="pixel">${idStr}</span>
          <span class="caption">[CAPTURA_PENDIENTE]</span>
          <span class="aspect" aria-hidden="true">▶ 16:9</span>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // PANEL DE DETALLE
  // ==========================================================================
  function openDetail(projectId, triggerEl, options) {
    const project = findProjectById(projectId);
    if (!project || !detailPanel) return;

    const opts = options || {};
    const idStr = padId(project.id);
    currentProjectId = idStr;

    if (triggerEl) {
      lastTriggerElement = triggerEl;
    }

    // Si el proyecto no está visible bajo el filtro actual, restablecer filtro a Todos
    if (currentStageFilter !== 'TODAS' && project.etapa !== currentStageFilter) {
      setActiveFilter('TODAS', false);
    }

    const dificultadesText = project.dificultades || project.dificultes || '[POR_COMPLETAR]';
    const isDocumentaryOnly = ['01', '02', '03'].indexOf(idStr) !== -1;

    const queHiceHtml = Array.isArray(project.queHice)
      ? project.queHice.map(function (paragraph) { return `<p>${escapeHtml(paragraph)}</p>`; }).join('')
      : `<p>${escapeHtml(project.queHice)}</p>`;

    const demoBtn = (!isDocumentaryOnly || project.demo) && project.demo
      ? `<a href="${escapeHtml(encodeURI(project.demo))}" target="_blank" rel="noopener noreferrer" class="btn btn-solid">VER DEMO</a>`
      : '';
    const codigoBtn = (!isDocumentaryOnly || project.codigo) && project.codigo
      ? `<a href="${escapeHtml(encodeURI(project.codigo))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">VER CÓDIGO</a>`
      : '';
    const docBtn = project.documento
      ? `<a href="${escapeHtml(encodeURI(project.documento))}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">VER DOCUMENTO</a>`
      : '';

    const linksHtml = demoBtn + codigoBtn + docBtn;

    const dateSuffix = project.fecha && project.fecha !== '[FECHA_POR_COMPLETAR]'
      ? ' · ' + escapeHtml(project.fecha)
      : '';

    detailPanel.classList.remove('hidden');
    detailPanel.innerHTML = `
      <div class="detail-header">
        <div class="meta">
          <span class="tag">${escapeHtml(stageLabel(project.etapa))}</span>
          <span class="project-meta">[PROYECTO_${idStr}]${dateSuffix}</span>
        </div>
        <div class="detail-nav" role="group" aria-label="Controles de navegación del proyecto">
          <button type="button" class="detail-nav-btn" aria-label="Proyecto anterior" title="Proyecto anterior (Flecha izquierda)" data-nav="prev">◀◀</button>
          <button type="button" class="detail-nav-btn primary" aria-label="Cerrar detalle del proyecto" title="Cerrar detalle (Escape)" data-nav="close">❚❚</button>
          <button type="button" class="detail-nav-btn" aria-label="Proyecto siguiente" title="Proyecto siguiente (Flecha derecha)" data-nav="next">▶▶</button>
        </div>
      </div>

      <div class="detail-grid">
        <div class="detail-left">
          <span class="pixel">${idStr}</span>
          <h3 class="detail-title">${escapeHtml(project.titulo)}</h3>
          <p class="detail-desc">${escapeHtml(project.tarjeta)}</p>
          ${createPreview(project)}
          ${linksHtml ? `<div class="detail-links">${linksHtml}</div>` : ''}
        </div>

        <dl class="detail-right">
          <div class="detail-section">
            <dt class="detail-label">&gt; Objetivo</dt>
            <dd class="detail-content">${escapeHtml(project.objetivo)}</dd>
          </div>
          <div class="detail-section">
            <dt class="detail-label">&gt; Qué hice</dt>
            <dd class="detail-content">${queHiceHtml}</dd>
          </div>
          <div class="detail-section">
            <dt class="detail-label">&gt; Dificultades</dt>
            <dd class="detail-content">${escapeHtml(dificultadesText)}</dd>
          </div>
          <div class="detail-section">
            <dt class="detail-label">&gt; Aprendizajes</dt>
            <dd class="detail-content">${escapeHtml(project.aprendizajes)}</dd>
          </div>
          <div class="detail-section">
            <dt class="detail-label">&gt; Tecnologías</dt>
            <dd class="detail-tech">
              ${(project.tecnologias || []).map(function (t) {
                return `<span class="tech-pill">${escapeHtml(t)}</span>`;
              }).join('')}
            </dd>
          </div>
          <div class="detail-section">
            <dt class="detail-label">&gt; Archivos</dt>
            <dd class="detail-files">${escapeHtml((project.archivos || []).join(' · '))}</dd>
          </div>
        </dl>
      </div>
    `;

    detailPanel.querySelector('[data-nav="prev"]').addEventListener('click', function () {
      goToPreviousProject('prev');
    });
    detailPanel.querySelector('[data-nav="next"]').addEventListener('click', function () {
      goToNextProject('next');
    });
    detailPanel.querySelector('[data-nav="close"]').addEventListener('click', function () {
      closeDetail(true);
    });

    updateActiveTrackItem(idStr);

    if (!opts.skipHashUpdate) {
      history.replaceState(null, '', '#proyecto-' + Number(idStr));
    }

    if (!opts.skipScroll) {
      detailPanel.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start'
      });
    }

    if (opts.focusNavRole) {
      const btnToFocus = detailPanel.querySelector('[data-nav="' + opts.focusNavRole + '"]');
      if (btnToFocus) btnToFocus.focus({ preventScroll: true });
    } else if (!opts.skipFocus) {
      detailPanel.focus({ preventScroll: true });
    }
  }

  function closeDetail(restoreFocus) {
    if (!detailPanel) return;
    const wasOpen = currentProjectId !== null;

    detailPanel.innerHTML = '';
    detailPanel.classList.add('hidden');
    currentProjectId = null;
    updateActiveTrackItem(null);

    if (wasOpen && window.location.hash.startsWith('#proyecto-')) {
      history.replaceState(null, '', '#archive');
    }

    if (restoreFocus && lastTriggerElement && document.body.contains(lastTriggerElement)) {
      lastTriggerElement.focus({ preventScroll: true });
      lastTriggerElement = null;
    }
  }

  function updateActiveTrackItem(activeIdStr) {
    document.querySelectorAll('.track-item').forEach(function (el) {
      const match = activeIdStr !== null && padId(el.dataset.id) === activeIdStr;
      el.classList.toggle('active', match);
      el.setAttribute('aria-pressed', match ? 'true' : 'false');
    });
  }

  // ==========================================================================
  // NAVEGACIÓN ENTRE PROYECTOS (ANTERIOR / SIGUIENTE)
  // ==========================================================================
  function goToPreviousProject(focusRole) {
    if (!currentProjectId) return;
    const idx = PROYECTOS.findIndex(function (p) { return padId(p.id) === currentProjectId; });
    if (idx === -1) return;
    const prevIdx = idx > 0 ? idx - 1 : PROYECTOS.length - 1;
    openDetail(PROYECTOS[prevIdx].id, null, { focusNavRole: focusRole || null });
  }

  function goToNextProject(focusRole) {
    if (!currentProjectId) return;
    const idx = PROYECTOS.findIndex(function (p) { return padId(p.id) === currentProjectId; });
    if (idx === -1) return;
    const nextIdx = idx < PROYECTOS.length - 1 ? idx + 1 : 0;
    openDetail(PROYECTOS[nextIdx].id, null, { focusNavRole: focusRole || null });
  }

  // ==========================================================================
  // ATAJOS DE TECLADO (sin interferir con campos de texto ni navegación normal)
  // ==========================================================================
  function setupKeyboardShortcuts() {
    const stageByKey = {
      '0': 'TODAS',
      '1': '01 INVESTIGACIÓN',
      '2': '02 HTML',
      '3': '03 CSS',
      '4': '04 SITIO MULTIPÁGINA',
      '5': '05 BOOTSTRAP',
      '6': '06 JAVASCRIPT'
    };

    document.addEventListener('keydown', function (e) {
      if (isEditableTarget(e.target)) return;

      // Alt + 1..6 (y Alt + 0 para Todos) para filtrar etapas
      if (e.altKey && !e.ctrlKey && !e.metaKey && stageByKey[e.key]) {
        e.preventDefault();
        setActiveFilter(stageByKey[e.key], true);
        return;
      }

      if (!currentProjectId) return;

      // Escape cierra el detalle y devuelve el foco
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDetail(true);
        return;
      }

      // Flechas izquierda/derecha sin modificadores para cambiar de proyecto
      if (!e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault();
          goToPreviousProject('prev');
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          goToNextProject('next');
        }
      }
    });
  }

  // ==========================================================================
  // FILTROS POR ETAPA
  // ==========================================================================
  function setActiveFilter(stage, closeCurrentDetail) {
    currentStageFilter = stage;

    filterButtons.forEach(function (btn) {
      const isSelected = btn.dataset.stage === stage;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
    });

    if (closeCurrentDetail && currentProjectId) {
      closeDetail(false);
    }

    renderArchive();
  }

  function setupFilters() {
    filterButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setActiveFilter(btn.dataset.stage, true);
      });
    });
  }

  // ==========================================================================
  // RUTAS POR HASH (#proyecto-1 .. #proyecto-18)
  // ==========================================================================
  function parseProjectHash(hash) {
    const match = String(hash || '').match(/^#proyecto-(\d+)$/);
    return match ? match[1] : null;
  }

  function setupHashRouting() {
    window.addEventListener('hashchange', function () {
      const hash = window.location.hash;
      const hashId = parseProjectHash(hash);

      if (hashId) {
        openDetail(hashId, null, { skipHashUpdate: true });
      } else if ((hash === '#archive' || hash === '') && currentProjectId !== null) {
        closeDetail(false);
      }
    });
  }

  function handleInitialHash() {
    const hashId = parseProjectHash(window.location.hash);
    if (hashId) {
      openDetail(hashId, null, { skipHashUpdate: true, skipFocus: true });
    }
  }

  // ==========================================================================
  // MENÚ MÓVIL Y SECCIÓN ACTIVA
  // ==========================================================================
  function setupMobileMenu() {
    if (!navToggle || !navbarNav) return;

    function closeMenu() {
      navbarNav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    }

    navToggle.addEventListener('click', function () {
      const isOpen = navbarNav.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    });

    navLinks.forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navbarNav.classList.contains('open')) {
        closeMenu();
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (navbarNav.classList.contains('open') &&
          !navbarNav.contains(e.target) &&
          !navToggle.contains(e.target)) {
        closeMenu();
      }
    });
  }

  function setupNavHighlight() {
    if (!('IntersectionObserver' in window)) return;
    const sections = ['intro', 'about', 'archive', 'toolkit', 'log', 'contact'];

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const activeHref = '#' + entry.target.id;
          navLinks.forEach(function (link) {
            const isMatch = link.getAttribute('href') === activeHref;
            link.classList.toggle('active', isMatch);
            if (isMatch) {
              link.setAttribute('aria-current', 'location');
            } else {
              link.removeAttribute('aria-current');
            }
          });
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px', threshold: 0 });

    sections.forEach(function (id) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  }

  // ==========================================================================
  // BOTÓN VOLVER ARRIBA
  // ==========================================================================
  function setupBackToTop() {
    if (!backTopBtn) return;

    backTopBtn.addEventListener('click', function () {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });

    function toggleBackTop() {
      backTopBtn.classList.toggle('show', window.scrollY > 500);
    }

    window.addEventListener('scroll', toggleBackTop, { passive: true });
    toggleBackTop();
  }

  // ==========================================================================
  // GESTOS TÁCTILES (swipe solo dentro del panel de detalle)
  // ==========================================================================
  function setupTouchGestures() {
    if (!detailPanel) return;

    let touchStartX = 0;
    let touchStartY = 0;

    detailPanel.addEventListener('touchstart', function (e) {
      if (!e.changedTouches || !e.changedTouches[0]) return;
      touchStartX = e.changedTouches[0].screenX;
      touchStartY = e.changedTouches[0].screenY;
    }, { passive: true });

    detailPanel.addEventListener('touchend', function (e) {
      if (!currentProjectId || !e.changedTouches || !e.changedTouches[0]) return;
      const diffX = touchStartX - e.changedTouches[0].screenX;
      const diffY = touchStartY - e.changedTouches[0].screenY;

      // Solo cambiar de proyecto si el gesto es claramente horizontal
      if (Math.abs(diffX) > 60 && Math.abs(diffX) > Math.abs(diffY) * 1.5) {
        if (diffX > 0) goToNextProject();
        else goToPreviousProject();
      }
    }, { passive: true });
  }

  init();
});
