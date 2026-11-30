/* ==========================================================================
   PORTADA GRUPAL - INTERACCIÓN FLUIDA
   Progreso continuo (--progreso-yani, --progreso-maya) con histéresis,
   zona muerta, retardo e interrupción suave vía CSS transitions.
   ========================================================================== */

(function () {
  'use strict';

  // ==========================================================================
  // ELEMENTOS
  // ==========================================================================
  const portada = document.querySelector('.portada');
  const zonaYani = document.querySelector('.zona--yani');
  const zonaMaya = document.querySelector('.zona--maya');

  // ==========================================================================
  // CONFIGURACIÓN (valores base, leídos del CSS)
  // ==========================================================================
  let divisionArribaBase;
  let divisionAbajoBase;
  let zonaMuerta;
  const prefiereMenosMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Duración de retardo para confirmar cambio de lado (ms)
  const RETARDO_CAMBIO = prefiereMenosMovimiento ? 0 : 80;

  // ==========================================================================
  // ESTADO
  // ==========================================================================
  let ladoActual = 'none';           // 'yani' | 'maya' | 'none'
  let ladoObjetivo = 'none';         // hacia dónde queremos ir
  let temporizadorCambio = null;     // timeout para retardo
  let enZonaMuerta = false;          // si el cursor está en la zona muerta
  let ultimaPosicionValida = null;   // último lado confirmado fuera de zona muerta
  let ladoToquePendiente = null;

  // ==========================================================================
  // FUNCIONES AUXILIARES
  // ==========================================================================

  /**
   * Interpola la diagonal BASE (sin animación) para hit-testing estable
   * @param {number} yRel - 0 (arriba) a 1 (abajo)
   * @returns {number} x de la diagonal base (0-1)
   */
  function diagonalBase(yRel) {
    return divisionArribaBase + (divisionAbajoBase - divisionArribaBase) * yRel;
  }

  function leerConfiguracionDiagonal() {
    const styles = getComputedStyle(document.documentElement);
    divisionArribaBase = parseFloat(styles.getPropertyValue('--division-arriba-base')) / 100;
    divisionAbajoBase = parseFloat(styles.getPropertyValue('--division-abajo-base')) / 100;
    zonaMuerta = parseFloat(styles.getPropertyValue('--zona-muerta')) || 0.03;
  }

  /**
   * Determina lado usando la diagonal BASE (evita temblor por animación)
   * @returns {'yani' | 'maya' | 'zonamuerta'}
   */
  function detectarLado(clientX, clientY) {
    const rect = portada.getBoundingClientRect();
    const xRel = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const yRel = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));

    const xLinea = diagonalBase(yRel);
    const diff = xRel - xLinea; // negativo = izquierda (Yani), positivo = derecha (Maya)

    if (Math.abs(diff) < zonaMuerta) {
      return 'zonamuerta';
    }
    return diff < 0 ? 'yani' : 'maya';
  }

  /**
   * Aplica progreso CSS (0 a 1) a las custom properties en .portada
   */
  function setProgreso(progresoYani, progresoMaya) {
    portada.style.setProperty('--progreso-yani', progresoYani.toFixed(4));
    portada.style.setProperty('--progreso-maya', progresoMaya.toFixed(4));
    portada.style.setProperty('--progreso-cta-yani', progresoYani.toFixed(4));
    portada.style.setProperty('--progreso-cta-maya', progresoMaya.toFixed(4));
  }

  /**
   * Inicia transición hacia un lado objetivo
   */
  function irHacia(lado) {
    ladoObjetivo = lado;

    // Cancelar temporizador anterior
    if (temporizadorCambio) {
      clearTimeout(temporizadorCambio);
      temporizadorCambio = null;
    }

    if (prefiereMenosMovimiento || RETARDO_CAMBIO === 0) {
      confirmarCambio(lado);
      return;
    }

    // Retardo antes de confirmar (evita flicker en cruces rápidos)
    temporizadorCambio = setTimeout(() => {
      confirmarCambio(lado);
      temporizadorCambio = null;
    }, RETARDO_CAMBIO);
  }

  /**
   * Confirma el cambio de lado y anima las variables CSS
   */
  function confirmarCambio(lado) {
    if (lado === ladoActual) return;
    ladoActual = lado;

    // Actualizar data-attribute para selectores CSS que lo necesiten
    portada.dataset.lado = lado;

    // Animar variables de progreso (CSS transitions hacen lo demás)
    if (lado === 'yani') {
      setProgreso(1, 0);
    } else if (lado === 'maya') {
      setProgreso(0, 1);
    } else {
      setProgreso(0, 0);
    }
  }

  /**
   * Maneja salida del viewport → estado neutro
   */
  function irANeutro() {
    if (temporizadorCambio) {
      clearTimeout(temporizadorCambio);
      temporizadorCambio = null;
    }
    irHacia('none');
    enZonaMuerta = false;
  }

  // ==========================================================================
  // EVENTOS: RATÓN
  // ==========================================================================
  function onMouseMove(e) {
    const detectado = detectarLado(e.clientX, e.clientY);

    if (detectado === 'zonamuerta') {
      // En zona muerta: mantener último lado válido, no cambiar
      enZonaMuerta = true;
      if (ultimaPosicionValida) {
        irHacia(ultimaPosicionValida);
      }
      return;
    }

    enZonaMuerta = false;
    ultimaPosicionValida = detectado;
    irHacia(detectado);
  }

  function onMouseLeave() {
    irANeutro();
  }

  // ==========================================================================
  // EVENTOS: TÁCTIL
  // ==========================================================================
  let touchActivo = false;

  function onTouchStart(e) {
    if (e.touches.length !== 1) return;
    touchActivo = true;
    const ladoDetectado = detectarLado(e.touches[0].clientX, e.touches[0].clientY);
    const zonaTocada = e.target.closest('.zona');
    const ladoPorZona = zonaTocada === zonaYani ? 'yani' : zonaTocada === zonaMaya ? 'maya' : null;
    const lado = ladoDetectado === 'zonamuerta'
      ? (ultimaPosicionValida || ladoPorZona || 'zonamuerta')
      : ladoDetectado;
    ladoToquePendiente = ladoPorZona;
    if (ladoToquePendiente === ladoActual) {
      ladoToquePendiente = null;
    }
    if (lado !== 'zonamuerta') {
      ultimaPosicionValida = lado;
    }
    irHacia(lado === 'zonamuerta' ? (ultimaPosicionValida || 'none') : lado);
  }

  function onTouchMove(e) {
    if (!touchActivo || e.touches.length !== 1) return;
    const lado = detectarLado(e.touches[0].clientX, e.touches[0].clientY);
    if (lado !== 'zonamuerta') {
      ultimaPosicionValida = lado;
      irHacia(lado);
    }
    // En zona muerta: mantener último válido (irHacia no hace nada si mismo lado)
    e.preventDefault();
  }

  function onTouchEnd() {
    touchActivo = false;
    // No forzar neutro: el toque puede haber sido sobre el CTA (navegación nativa)
    // Si el usuario levanta fuera, mouseleave o siguiente touch lo manejará
  }

  function onTouchCancel() {
    touchActivo = false;
    ladoToquePendiente = null;
    irANeutro();
  }

  function onClick(e) {
    if (!ladoToquePendiente || e.detail === 0) return;
    const zonaClicada = e.target.closest('.zona');
    if ((zonaClicada === zonaYani && ladoToquePendiente === 'yani') ||
        (zonaClicada === zonaMaya && ladoToquePendiente === 'maya')) {
      e.preventDefault();
    }
    ladoToquePendiente = null;
  }

  // ==========================================================================
  // EVENTOS: TECLADO
  // ==========================================================================
  function onKeyDown(e) {
    const target = e.target;

    if (target === zonaYani || target === zonaMaya) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        target.click(); // navegación nativa del <a>
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        const otro = target === zonaYani ? zonaMaya : zonaYani;
        otro.focus();
        irHacia(otro === zonaYani ? 'yani' : 'maya');
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        const otro = target === zonaYani ? zonaMaya : zonaYani;
        otro.focus();
        irHacia(otro === zonaYani ? 'yani' : 'maya');
      }
    }
  }

  function onFocus(e) {
    if (e.target === zonaYani) {
      irHacia('yani');
    } else if (e.target === zonaMaya) {
      irHacia('maya');
    }
  }

  function onBlur() {
    // No volver a neutro aquí; mouseleave o siguiente focus lo maneja
  }

  // ==========================================================================
  // FALLBACK IMAGEN
  // ==========================================================================
  function verificarImagen() {
    const imgs = document.querySelectorAll('.capa');

    let cargadas = 0;
    let total = imgs.length;
    let error = false;

    function comprobar() {
      cargadas++;
      if (cargadas === total) {
        if (error) {
          portada.classList.add('portada--sin-imagen');
        } else {
          portada.classList.remove('portada--sin-imagen');
        }
      }
    }

    imgs.forEach(img => {
      if (img.complete) {
        if (img.naturalWidth === 0) error = true;
        comprobar();
      } else {
        img.addEventListener('load', comprobar, { once: true });
        img.addEventListener('error', () => { error = true; comprobar(); }, { once: true });
      }
    });
  }

  // ==========================================================================
  // RESIZE: recalcular diagonales base si cambian breakpoints
  // ==========================================================================
  let resizeTimeout;
  function onResize() {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      leerConfiguracionDiagonal();
    }, 100);
  }

  // ==========================================================================
  // INICIALIZACIÓN
  // ==========================================================================
  function init() {
    leerConfiguracionDiagonal();

    // Estado inicial neutro
    setProgreso(0, 0);
    portada.dataset.lado = 'none';

    // Verificar imágenes
    verificarImagen();

    // Eventos
    portada.addEventListener('mousemove', onMouseMove, { passive: true });
    portada.addEventListener('mouseleave', onMouseLeave, { passive: true });

    portada.addEventListener('touchstart', onTouchStart, { passive: false });
    portada.addEventListener('touchmove', onTouchMove, { passive: false });
    portada.addEventListener('touchend', onTouchEnd, { passive: true });
    portada.addEventListener('touchcancel', onTouchCancel, { passive: true });
    portada.addEventListener('click', onClick);

    document.addEventListener('keydown', onKeyDown);
    zonaYani.addEventListener('focus', onFocus);
    zonaMaya.addEventListener('focus', onFocus);
    zonaYani.addEventListener('blur', onBlur);
    zonaMaya.addEventListener('blur', onBlur);

    window.addEventListener('resize', onResize, { passive: true });

    // Debug API
    window.__portadaDebug = {
      getLado: () => ladoActual,
      getObjetivo: () => ladoObjetivo,
      getProgreso: () => ({
        yani: parseFloat(getComputedStyle(portada).getPropertyValue('--progreso-yani')),
        maya: parseFloat(getComputedStyle(portada).getPropertyValue('--progreso-maya'))
      }),
      forzar: (lado) => irHacia(lado)
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();