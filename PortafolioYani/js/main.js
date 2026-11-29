// main.js - Lógica del portafolio DIGITAL ARCHIVE

document.addEventListener('DOMContentLoaded', function() {

  // Estado actual del proyecto
  let currentProjectId = null;
  let currentStageFilter = 'all';
  let detailOpen = false;

  // Referencias del DOM
  const detailOverlay = document.getElementById('detail-overlay');
  const detailContent = detailOverlay ? detailOverlay.querySelector('.detail-content') : null;
  const backTopBtn = document.getElementById('back-top');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCounter = document.querySelector('.project-counter');

  // Inicializar
  init();

  function updateCounter() {
    if (projectCounter) {
      projectCounter.textContent = PROYECTOS.length + ' PROYECTOS';
    }
  }

  function init() {
    // Actualizar contador
    updateCounter();

    // Mostrar proyectos
    renderProjects();

    // Configurar filtros
    setupFilters();

    // Configurar botón volver arriba
    setupBackToTop();

    // Manejar hash de URL
    handleHashChange();

    // Detectar scroll para mostrar botón
    window.addEventListener('scroll', toggleBackToTop);

    // Cerrar con ESC
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && detailOpen) {
        closeDetail();
      }
    });
  }

  // ==========================================================================
  // RENDERIZADO DE PROYECTOS
  // ==========================================================================

  function renderProjects() {
    const tracklist = document.querySelector('.tracklist');
    const destacadosContainer = document.querySelector('.destacados');

    if (!tracklist) return;

    // Limpiar contenedores
    tracklist.innerHTML = '';
    if (destacadosContainer) destacadosContainer.innerHTML = '';

    // Filtrar proyectos por etapa
    const filteredProjects = PROYECTOS.filter(proj => {
      if (currentStageFilter === 'all') return true;
      return proj.etapa === currentStageFilter;
    });

    // Renderizar destacados primero
    const destacados = filteredProjects.filter(p => p.destacado);
    const normales = filteredProjects.filter(p => !p.destacado);

    destacados.forEach(project => {
      const card = createProjectCard(project);
      destacadosContainer.appendChild(card);
    });

    // Renderizar tracklist (solo proyectos no destacados)
    normales.forEach(project => {
      const item = createTrackItem(project);
      tracklist.appendChild(item);
    });
  }

  function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card destacado';
    card.dataset.id = project.id;
    card.setAttribute('tabindex', '0');

    card.innerHTML = `
      <div class="project-number">[${project.id}]</div>
      <div class="project-details">
        <h3 class="project-title">${project.titulo}</h3>
        <div class="project-stage">${project.etapa}</div>
        <p class="project-card">${project.tarjeta}</p>
        <div class="tech-list">
          ${project.tecnologias.map(t => `<span class="tech-tag">${t}</span>`).join('')}
        </div>
        <div class="file-buttons">
          ${getFileButtons(project)}
        </div>
      </div>
      ${createPreview(project)}
    `;

    // Evento click
    card.addEventListener('click', () => openDetail(project.id));

    return card;
  }

  function createTrackItem(project) {
    const item = document.createElement('div');
    item.className = 'track-item';
    item.dataset.id = project.id;
    item.setAttribute('tabindex', '0');

    item.innerHTML = `
      <span class="track-number">${project.id}</span>
      <div class="track-details">
        <span class="track-title">${project.titulo}</span>
        <span class="track-stage">${project.etapa}</span>
        <span class="track-tech">${project.tecnologias.join(', ')}</span>
      </div>
    `;

    // Evento click
    item.addEventListener('click', () => {
      openDetail(project.id);
      updateActiveTrackItem(item);
    });

    return item;
  }

  function createPreview(project) {
    let previewHtml = `<div class="preview-container">
      <div class="preview-placeholder">
        <div class="placeholder-text">[CAPTURA_PENDIENTE]</div>
      </div>
    </div>`;

    if (project.captura) {
      previewHtml = `<div class="preview-container">
        <img src="${project.captura}" alt="Captura de ${project.titulo}">
      </div>`;
    }

    return previewHtml;
  }

  function getFileButtons(project) {
    const buttons = [];

    if (project.demo) {
      buttons.push(`<button class="file-btn enabled" data-type="demo">▶ VER DEMO</button>`);
    }
    if (project.codigo) {
      buttons.push(`<button class="file-btn" data-type="codigo">> VER CÓDIGO</button>`);
    }
    if (project.documento) {
      buttons.push(`<button class="file-btn" data-type="documento">> VER DOCUMENTO</button>`);
    }

    return buttons.join('');
  }

  // ==========================================================================
  // FILTRO POR ETAPAS
  // ==========================================================================

  function setupFilters() {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        // Quitar clase active de todos
        filterButtons.forEach(b => b.classList.remove('active'));
        // Agregar clase active al actual
        this.classList.add('active');

        // Actualizar filtro
        currentStageFilter = this.dataset.stage;
        renderProjects();

        // Cerrar detalle si estaba abierto
        if (detailOpen) {
          closeDetail();
        }
      });
    });
  }

  // ==========================================================================
  // DETALLE DE PROYECTO
  // ==========================================================================

  function openDetail(projectId) {
    const project = PROYECTOS.find(p => p.id === projectId);
    if (!project) return;

    currentProjectId = projectId;

    // Construir contenido del detalle
    detailContent.innerHTML = `
      <div class="detail-header">
        <h2 class="mint-block">${project.titulo}</h2>
        <button id="close-detail">CERRAR</button>
      </div>
      <div class="detail-grid">
        <div class="preview-wrapper">
          <div class="preview-container">
            ${createPreview(project)}
          </div>
        </div>
        <div class="detail-body">
          <div class="detail-label">// OBJETIVO</div>
          <p class="detail-content">${project.objetivo}</p>

          <div class="detail-label">// LO QUE HICE</div>
          <div class="detail-content">${project.queHice}</div>

          <div class="detail-label">// TECNOLOGÍAS //</div>
          <div class="tech-list">
            ${project.tecnologias.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>

          <div class="detail-label">// DIFICULTADES</div>
          <p class="detail-content">${project.dificultades}</p>

          <div class="detail-label">// APRENDIZAJES</div>
          <p class="detail-content">${project.aprendizajes}</p>

          <div class="detail-label">// ARCHIVOS</div>
          <ul style="font-family: var(--font-mono); color: var(--gray); font-size: 0.8rem;">
            ${project.archivos.map(f => `<li>${f}</li>`).join('')}
          </ul>

          <div class="file-buttons">
            ${getFileButtons(project)}
          </div>
        </div>
      </div>
      <div class="detail-nav">
        <button id="prev-project">‹ ANTERIOR</button>
        <button id="next-project">SIGUIENTE ›</button>
      </div>
    `;

    // Mostrar overlay
    detailOverlay.classList.add('active');
    detailOpen = true;

    // Enfocar close
    detailOverlay.querySelector('#close-detail').focus();

    // Setup navegación entre proyectos
    setupProjectNavigation();

    // Actualizar URL
    window.history.pushState(null, '', `#proyecto-${projectId}`);
  }

  function closeDetail() {
    detailOverlay.classList.remove('active');
    detailOpen = false;
    currentProjectId = null;

    // Restaurar URL
    history.pushState(null, '', window.location.pathname);
  }

  function updateActiveTrackItem(activeItem) {
    document.querySelectorAll('.track-item').forEach(item => {
      item.classList.remove('active');
    });
    if (activeItem) activeItem.classList.add('active');
  }

  // ==========================================================================
  // NAVEGACIÓN ENTRE PROYECTOS
  // ==========================================================================

  function setupProjectNavigation() {
    const prevBtn = detailOverlay.querySelector('#prev-project');
    const nextBtn = detailOverlay.querySelector('#next-project');

    if (prevBtn) {
      prevBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        goToPreviousProject();
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        goToNextProject();
      });
    }
  }

  function goToPreviousProject() {
    if (!currentProjectId) return;

    const currentIndex = PROYECTOS.findIndex(p => p.id === currentProjectId);
    const prevIndex = currentIndex > 0 ? currentIndex - 1 : PROYECTOS.length - 1;
    openDetail(PROYECTOS[prevIndex].id);
  }

  function goToNextProject() {
    if (!currentProjectId) return;

    const currentIndex = PROYECTOS.findIndex(p => p.id === currentProjectId);
    const nextIndex = currentIndex < PROYECTOS.length - 1 ? currentIndex + 1 : 0;
    openDetail(PROYECTOS[nextIndex].id);
  }

  // ==========================================================================
  // BOTÓN VOLVER ARRIBA
  // ==========================================================================

  function setupBackToTop() {
    if (!backTopBtn) return;

    backTopBtn.addEventListener('click', function() {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function toggleBackToTop() {
    if (!backTopBtn) return;

    if (window.scrollY > 500) {
      backTopBtn.classList.add('show');
    } else {
      backTopBtn.classList.remove('show');
    }
  }

  // ==========================================================================
  // RUTEO POR HASH
  // ==========================================================================

  function handleHashChange() {
    window.addEventListener('hashchange', function() {
      const hash = window.location.hash;
      if (hash.startsWith('#proyecto-')) {
        const projectId = hash.split('-')[1];
        if (projectId) {
          openDetail(projectId);
          // Actualizar filtro si es necesario
          const project = PROYECTOS.find(p => p.id === projectId);
          if (project && currentStageFilter !== 'all') {
            currentStageFilter = 'all';
            renderProjects();
            filterButtons.forEach(b => b.classList.remove('active'));
            document.querySelector('.filter-btn.filter-all')?.classList.add('active');
          }
        }
      }
    });
  }

  // ==========================================================================
  // INTERACCIONES ADICIONALES
  // ==========================================================================

  // Animación al hacer scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in');
      }
    });
  }, { threshold: 0.1 });

  // Observar secciones
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Menú de navegación suave
  document.querySelectorAll('.nav-compact a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});