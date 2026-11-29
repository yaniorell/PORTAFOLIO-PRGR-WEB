// main.js - Lógica del portafolio DIGITAL ARCHIVE

document.addEventListener('DOMContentLoaded', function() {

  // Estado actual del proyecto
  let currentProjectId = null;
  let currentStageFilter = 'all';
  let detailOpen = false;
  let isInitialized = false;
  let resizeObserver;

  // Referencias del DOM
  const detailOverlay = document.getElementById('detail-overlay');
  const detailContent = detailOverlay ? detailOverlay.querySelector('.detail-content') : null;
  const backTopBtn = document.getElementById('back-top');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCounter = document.querySelector('.project-counter');

  // Inicializar
  init();

  function showLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      loadingOverlay.classList.remove('hidden');
    }
  }

  function hideLoading() {
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) {
      loadingOverlay.classList.add('hidden');
    }
  }

  function updateCounter() {
    if (projectCounter) {
      const count = PROYECTOS.length;
      projectCounter.textContent = `${count} PROYECTOS`;
    }
  }

  async function init() {
    // Mostrar loading
    showLoading();

    // Eliminar clase no-js para activar animaciones CSS
    document.documentElement.classList.remove('no-js');

    // Pequeña animación de fade-in - usar clase CSS
    document.body.classList.remove('loaded');

    try {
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

      // Manejar resize para ajustar overlays
      window.addEventListener('resize', handleResize);

      // Detectar tamaño de pantalla para mobile
      checkMobileState();

      // Cerrar con ESC
      document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && detailOpen) {
          e.preventDefault();
          closeDetail();
        }
      });

      // Lazy load para imágenes
      setupLazyLoad();

      // Touch gestures para scroll horizontal en tracklist móvil
      setupTouchGestures();

      // Ajustar altura del hero según contenido
      adjustHeroHeight();

      isInitialized = true;
    } catch (error) {
      console.error('Error de inicialización:', error);
    } finally {
      // Ocultar loading y hacer visible el contenido
      setTimeout(() => {
        document.body.classList.add('loaded');
        hideLoading();
      }, 300);
    }
  }

  function checkMobileState() {
    const isMobile = window.innerWidth < 768;
    document.body.classList.toggle('mobile-view', isMobile);
    return isMobile;
  }

  function handleResize() {
    // Limpiar observador anterior
    if (resizeObserver) {
      resizeObserver.disconnect();
    }

    // Actualizar estado móvil
    checkMobileState();

    // Recalcular posición del botón volver arriba si está visible
    if (backTopBtn.classList.contains('show')) {
      // Botón ya está posicionado correctamente vía CSS
    }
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

    // En móvil, mostrar solo destacados como tracklist principal
    const isMobile = window.innerWidth < 480;

    if (isMobile && destacados.length > 0) {
      // En móvil, todos los proyectos en tracklist
      filteredProjects.forEach(project => {
        const item = createTrackItem(project);
        tracklist.appendChild(item);
      });
    } else {
      // Desktop: destacados como cards, resto en tracklist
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
  }

  function createProjectCard(project) {
    const card = document.createElement('div');
    card.className = 'project-card destacado';
    card.dataset.id = project.id;
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Ver detalles de ${project.titulo}`);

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
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetail(project.id);
      }
    });

    return card;
  }

  function createTrackItem(project) {
    const item = document.createElement('div');
    item.className = 'track-item';
    item.dataset.id = project.id;
    item.setAttribute('tabindex', '0');
    item.setAttribute('role', 'button');
    item.setAttribute('aria-label', `${project.titulo} - ${project.etapa}`);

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

    // Evento teclado
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openDetail(project.id);
        updateActiveTrackItem(item);
      }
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
        <img src="${project.captura}" alt="Captura de ${project.titulo}" loading="lazy">
      </div>`;
    }

    return previewHtml;
  }

  function getFileButtons(project) {
    const buttons = [];

    if (project.demo) {
      buttons.push(`<button class="file-btn enabled" data-type="demo" aria-label="Ver demo">▶ DEMO</button>`);
    }
    if (project.codigo) {
      buttons.push(`<button class="file-btn" data-type="codigo" aria-label="Ver código">> CÓDIGO</button>`);
    }
    if (project.documento) {
      buttons.push(`<button class="file-btn" data-type="documento" aria-label="Ver documento">> DOCUMENTO</button>`);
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

    // Soporte para teclas de acceso rápido
    document.addEventListener('keydown', function(e) {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.contentEditable === 'true') {
        return;
      }

      // Solo si está en el archivo
      if (e.altKey || e.ctrlKey) {
        const keyMap = {
          '1': '01 INVESTIGACIÓN',
          '2': '02 HTML',
          '3': '03 CSS',
          '4': '04 SITIO MULTIPÁGINA',
          '5': '05 BOOTSTRAP',
          '6': '06 JAVASCRIPT'
        };

        if (keyMap[e.key]) {
          e.preventDefault();
          const btn = document.querySelector(`.filter-btn[data-stage="${keyMap[e.key]}"]`);
          if (btn) btn.click();
        }
      }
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
        <button id="close-detail" aria-label="Cerrar detalle">CERRAR</button>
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
          <div class="detail-content">
            ${project.queHice instanceof Array ? project.queHice.map(p => `<p>${p}</p>`).join('') : project.queHice}
          </div>

          <div class="detail-label">// TECNOLOGÍAS //</div>
          <div class="tech-list">
            ${project.tecnologias.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>

          <div class="detail-label">// DIFICULTADES</div>
          <p class="detail-content">${project.dificultades}</p>

          <div class="detail-label">// APRENDIZAJES</div>
          <p class="detail-content">${project.aprendizajes}</p>

          <div class="detail-label">// ARCHIVOS</div>
          <ul class="file-list">
            ${project.archivos.map(f => `<li>${f}</li>`).join('')}
          </ul>

          <div class="file-buttons">
            ${getFileButtons(project)}
          </div>
        </div>
      </div>
      <div class="detail-nav">
        <button id="prev-project" aria-label="Proyecto anterior">‹ ANTERIOR</button>
        <button id="next-project" aria-label="Proyecto siguiente">SIGUIENTE ›</button>
      </div>
    `;

    // Mostrar overlay
    detailOverlay.classList.add('active');
    detailOpen = true;

    // Enfocar close
    detailOverlay.querySelector('#close-detail')?.focus();

    // Setup navegación entre proyectos
    setupProjectNavigation();

    // Actualizar URL
    window.history.pushState(null, '', `#proyecto-${projectId}`);

    // Scroll to top del overlay
    detailOverlay.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeDetail() {
    detailOverlay.classList.remove('active');
    detailOpen = false;
    currentProjectId = null;

    // Restaurar URL
    history.pushState(null, '', window.location.pathname);

    // Limpiar contenido
    if (detailContent) {
      detailContent.innerHTML = '';
    }

    // Enfocar body
    document.body.focus();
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

    // Navegación con teclas
    detailOverlay.addEventListener('keydown', function(e) {
      if (e.key === 'ArrowLeft') {
        goToPreviousProject();
      } else if (e.key === 'ArrowRight') {
        goToNextProject();
      } else if (e.key === 'Escape') {
        closeDetail();
      }
    });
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

    // Tocar para navegar
    backTopBtn.addEventListener('touchstart', function() {
      this.style.transform = 'scale(0.95)';
    });

    backTopBtn.addEventListener('touchend', function() {
      this.style.transform = 'scale(1)';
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
  // LAZY LOADING
  // ==========================================================================

  function setupLazyLoad() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src || img.src;
            observer.unobserve(img);
          }
        });
      });

      images.forEach(img => imageObserver.observe(img));
    }
  }

  // ==========================================================================
  // TOUCH GESTURES
  // ==========================================================================

  function setupTouchGestures() {
    let touchStartX = 0;
    let touchEndX = 0;

    document.addEventListener('touchstart', e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    document.addEventListener('touchend', e => {
      touchEndX = e.changedTouches[0].screenX;
      handleSwipeGesture();
    }, { passive: true });

    function handleSwipeGesture() {
      const swipeThreshold = 50;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0 && detailOpen) {
          goToNextProject();
        } else if (diff < 0 && detailOpen) {
          goToPreviousProject();
        }
      }
    }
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
  }, { threshold: 0.15 });

  // Observar secciones
  document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
  });

  // Observar elementos con fade-in
  document.querySelectorAll('.project-card, .track-item, .tech-tag, .file-btn').forEach(el => {
    observer.observe(el);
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

  // Ajustar altura del hero según contenido
  function adjustHeroHeight() {
    const hero = document.querySelector('.hero');
    if (hero) {
      const contentHeight = hero.querySelector('.hero-content')?.offsetHeight || 0;
      const windowHeight = window.innerHeight;
      if (contentHeight > windowHeight - 100) {
        hero.style.minHeight = 'auto';
      }
    }
  }

  // Llamar al cargar y en resize
  window.addEventListener('load', adjustHeroHeight);
  window.addEventListener('resize', adjustHeroHeight);
});