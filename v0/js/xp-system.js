/**
 * WINDOWS XP LUNA SYSTEM JAVASCRIPT
 * Start Menu, Taskbar, Boot Sequence, Shutdown & Log Off, and Welcome Screen
 * 100% Original Vector & Web Audio Implementation - Zero Copyright Issues
 */

(function () {
  'use strict';

  // Shared AudioContext helper (reused across the app)
  function getAudio() {
    if (typeof window.getSharedAudioCtx === 'function') {
      return window.getSharedAudioCtx();
    }
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return null;
    if (!window._xpAudioCtx) window._xpAudioCtx = new Ctx();
    if (window._xpAudioCtx.state === 'suspended') {
      window._xpAudioCtx.resume().catch(() => {});
    }
    return window._xpAudioCtx;
  }

  // Desbloqueo pasivo de AudioContext en el primer gesto del usuario (política de navegadores)
  function unlockAudio() {
    const ctx = getAudio();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
  }
  window.addEventListener('pointerdown', unlockAudio, { passive: true });
  window.addEventListener('keydown', unlockAudio, { passive: true });

  // Authentic Windows XP Startup / Logon Sound (Synthesized Harmonic Chime)
  window.playXpLogonSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime + 0.05;

      // Chord progression: Eb3 (155.56), Bb3 (233.08), Eb4 (311.13), G4 (392.00), Bb4 (466.16)
      const notes = [
        { f: 155.56, time: 0, dur: 1.8, vol: 0.08, type: 'triangle' },
        { f: 233.08, time: 0.12, dur: 1.8, vol: 0.09, type: 'sine' },
        { f: 311.13, time: 0.26, dur: 2.0, vol: 0.11, type: 'sine' },
        { f: 392.00, time: 0.40, dur: 2.2, vol: 0.12, type: 'sine' },
        { f: 466.16, time: 0.54, dur: 2.5, vol: 0.10, type: 'triangle' },
        { f: 622.25, time: 0.70, dur: 2.6, vol: 0.07, type: 'sine' } // Shimmer overtone
      ];

      notes.forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = n.type;
        osc.frequency.setValueAtTime(n.f, t0 + n.time);

        const startT = t0 + n.time;
        gain.gain.setValueAtTime(0.0001, startT);
        gain.gain.exponentialRampToValueAtTime(n.vol, startT + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, startT + n.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startT);
        osc.stop(startT + n.dur + 0.1);
      });
    } catch (e) {
      console.warn('Audio play error', e);
    }
  };

  // Authentic Windows XP Shutdown Sound (Synthesized Descending Arpeggio)
  window.playXpShutdownSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime + 0.05;

      // Descending sequence: G4 (392.0), Eb4 (311.13), Bb3 (233.08), Eb3 (155.56)
      const notes = [
        { f: 392.00, time: 0, dur: 0.6, vol: 0.12 },
        { f: 311.13, time: 0.16, dur: 0.7, vol: 0.13 },
        { f: 233.08, time: 0.32, dur: 0.9, vol: 0.14 },
        { f: 155.56, time: 0.52, dur: 1.4, vol: 0.16 }
      ];

      notes.forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, t0 + n.time);

        const startT = t0 + n.time;
        gain.gain.setValueAtTime(0.0001, startT);
        gain.gain.exponentialRampToValueAtTime(n.vol, startT + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, startT + n.dur);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(startT);
        osc.stop(startT + n.dur + 0.1);
      });
    } catch (e) {
      console.warn('Audio play error', e);
    }
  };

  // Mechanical Click for physical PC power button
  window.playXpClickSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(140, t0);
      osc.frequency.exponentialRampToValueAtTime(45, t0 + 0.05);
      gain.gain.setValueAtTime(0.25, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.06);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + 0.07);
    } catch (e) {}
  };

  // -------------------------------------------------------------------------
  // START MENU CONTROLS
  // -------------------------------------------------------------------------
  window.toggleStartMenu = function () {
    const sm = document.getElementById('start-menu');
    const btn = document.getElementById('start-btn') || document.querySelector('.taskbar .start');
    if (!sm) return;
    const isOpen = sm.classList.contains('open');
    if (isOpen) {
      sm.classList.remove('open');
      if (btn) btn.classList.remove('active');
    } else {
      sm.classList.add('open');
      if (btn) btn.classList.add('active');
    }
  };

  window.closeStartMenu = function () {
    const sm = document.getElementById('start-menu');
    const btn = document.getElementById('start-btn') || document.querySelector('.taskbar .start');
    if (sm) sm.classList.remove('open');
    if (btn) btn.classList.remove('active');
  };

  // Close when clicking outside
  document.addEventListener('click', function (e) {
    const sm = document.getElementById('start-menu');
    const btn = document.getElementById('start-btn') || document.querySelector('.taskbar .start');
    if (!sm || !sm.classList.contains('open')) return;
    if (!sm.contains(e.target) && (!btn || !btn.contains(e.target))) {
      sm.classList.remove('open');
      if (btn) btn.classList.remove('active');
    }
  });

  // -------------------------------------------------------------------------
  // QUICK LAUNCH: MINIMIZE ALL WINDOWS
  // -------------------------------------------------------------------------
  window.minimizeAllWindows = function () {
    const wins = window.windows || {};
    let anyVisible = false;

    Object.keys(wins).forEach(k => {
      const el = document.getElementById(wins[k]);
      if (el && el.style.display === 'flex' && !el.classList.contains('xp-minimizing')) {
        anyVisible = true;
      }
    });

    const msn = document.getElementById('msn');
    if (msn && msn.style.display === 'flex') anyVisible = true;
    const chat = document.getElementById('msn-chat');
    if (chat && chat.style.display === 'flex' && !chat.classList.contains('xp-minimizing')) anyVisible = true;
    const contact = document.getElementById('contact-modal');
    if (contact && contact.classList.contains('open')) anyVisible = true;

    if (anyVisible) {
      Object.keys(wins).forEach(k => {
        if (typeof window.minimizeWindow === 'function') window.minimizeWindow(k);
      });
      if (typeof window.minimizeMsn === 'function') window.minimizeMsn();
      if (typeof window.minimizeChat === 'function') window.minimizeChat();
      if (typeof window.minimizeContact === 'function') window.minimizeContact();
    } else {
      // Restore last active windows
      if (typeof window.openChat === 'function') window.openChat();
      Object.keys(wins).forEach(k => {
        if (window.minimized && window.minimized[k]) {
          if (typeof window.showWindow === 'function') window.showWindow(k);
        }
      });
    }
  };

  // -------------------------------------------------------------------------
  // VOLUME TRAY MUTE TOGGLE
  // -------------------------------------------------------------------------
  let isSystemMuted = false;
  window.toggleSystemMute = function () {
    isSystemMuted = !isSystemMuted;
    const trayVol = document.getElementById('tray-volume');
    if (trayVol) {
      trayVol.title = isSystemMuted ? 'Volumen: Silencio' : 'Volumen: 100%';
      trayVol.innerHTML = isSystemMuted
        ? '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06zM10.146 5.146a.5.5 0 0 1 .708 0L12 6.293l1.146-1.147a.5.5 0 1 1 .708.708L12.707 7l1.147 1.146a.5.5 0 0 1-.708.708L12 7.707l-1.146 1.147a.5.5 0 0 1-.708-.708L11.293 7l-1.147-1.146a.5.5 0 0 1 0-.708z"/></svg>'
        : '<svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M11.536 14.01A8.473 8.473 0 0 0 14.026 8a8.47 8.47 0 0 0-2.49-6.01l-.708.707A7.476 7.476 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303l.708.707z"/><path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.483 5.483 0 0 1 11.025 8a5.483 5.483 0 0 1-1.61 3.89l.706.706z"/><path d="M8.707 11.182A4.486 4.486 0 0 0 10.025 8a4.486 4.486 0 0 0-1.318-3.182L8 5.525A3.489 3.489 0 0 1 9.025 8 3.49 3.49 0 0 1 8 10.475l.707.707zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06z"/></svg>';
    }
    if (typeof window.showToast === 'function') {
      window.showToast(isSystemMuted ? 'Silencio activado' : 'Volumen activado');
    }
  };

  // -------------------------------------------------------------------------
  // SHUTDOWN & LOG OFF MODALS (Grayscale Desaturation Experience)
  // -------------------------------------------------------------------------
  window.openXpShutdownDialog = function () {
    window.closeStartMenu();
    const backdrop = document.getElementById('xp-dialog-backdrop');
    const shutModal = document.getElementById('xp-shutdown-modal');
    const logModal = document.getElementById('xp-logoff-modal');
    if (!backdrop || !shutModal) return;

    if (logModal) logModal.style.display = 'none';
    shutModal.style.display = 'block';
    backdrop.classList.add('show');
  };

  window.openXpLogoffDialog = function () {
    window.closeStartMenu();
    const backdrop = document.getElementById('xp-dialog-backdrop');
    const shutModal = document.getElementById('xp-shutdown-modal');
    const logModal = document.getElementById('xp-logoff-modal');
    if (!backdrop || !logModal) return;

    if (shutModal) shutModal.style.display = 'none';
    logModal.style.display = 'block';
    backdrop.classList.add('show');
  };

  window.closeXpDialogs = function () {
    const backdrop = document.getElementById('xp-dialog-backdrop');
    if (backdrop) backdrop.classList.remove('show');
  };

  // Compatibility aliases
  window.startShutdown = window.openXpShutdownDialog;
  window.startLogout = window.openXpLogoffDialog;

  // Action: Suspender (Stand by)
  window.xpStandby = function () {
    window.closeXpDialogs();
    const standbyScreen = document.getElementById('xp-standby-screen');
    if (!standbyScreen) return;
    standbyScreen.classList.add('show');

    // Wake up on any user interaction
    function wakeUp() {
      standbyScreen.classList.remove('show');
      window.removeEventListener('mousemove', wakeUp);
      window.removeEventListener('keydown', wakeUp);
      window.removeEventListener('click', wakeUp);
      window.playXpLogonSound();
      if (typeof window.showToast === 'function') {
        window.showToast('Sistema reanudado de la suspensión');
      }
    }

    setTimeout(() => {
      window.addEventListener('mousemove', wakeUp, { once: true });
      window.addEventListener('keydown', wakeUp, { once: true });
      window.addEventListener('click', wakeUp, { once: true });
    }, 400);
  };

  // Action: Apagar (Turn Off Computer)
  window.xpShutdownAction = function () {
    window.closeXpDialogs();
    window.playXpShutdownSound();

    const bootOverlay = document.getElementById('boot-overlay');
    const shutdownOff = document.getElementById('shutdown-off');

    // Smooth fade to black
    if (bootOverlay) {
      bootOverlay.style.display = 'flex';
      bootOverlay.style.opacity = '1';
      bootOverlay.classList.remove('done');
      const box = bootOverlay.querySelector('.boot-box');
      if (box) {
        box.innerHTML = '<div style="font-size:20px; font-weight:700; color:#fff; text-shadow:0 0 8px rgba(100,160,255,0.7)">Guardando su configuración...</div><div style="font-size:13px; color:#9fc3e0; margin-top:8px;">Cerrando el equipo de Ana Navarro</div>';
      }
    }

    setTimeout(() => {
      if (bootOverlay) bootOverlay.style.display = 'none';
      if (shutdownOff) shutdownOff.classList.add('show');
    }, 1800);
  };

  // Action: Reiniciar (Restart)
  window.xpRestartAction = function () {
    window.closeXpDialogs();
    window.playXpShutdownSound();

    const bootOverlay = document.getElementById('boot-overlay');
    if (bootOverlay) {
      bootOverlay.style.display = 'flex';
      bootOverlay.style.opacity = '1';
      bootOverlay.classList.remove('done');
      const box = bootOverlay.querySelector('.boot-box');
      if (box) {
        box.innerHTML = '<div style="font-size:20px; font-weight:700; color:#fff;">Reiniciando el sistema...</div>';
      }
    }

    setTimeout(() => {
      window.xpBootSequence(true);
    }, 1500);
  };

  // Action: Cerrar sesión o Cambiar de usuario -> Show Welcome Screen
  window.xpLogOffAction = function () {
    window.closeXpDialogs();
    window.playXpShutdownSound();

    const welcome = document.getElementById('xp-welcome-screen');
    if (!welcome) return;

    // Minimize windows while logged off
    if (typeof window.minimizeAllWindows === 'function') window.minimizeAllWindows();

    welcome.classList.add('show');
  };
  window.xpSwitchUserAction = window.xpLogOffAction;

  // Action: Log In from Welcome Screen
  let isLoggingIn = false;
  window.xpLoginAction = function () {
    if (isLoggingIn) return;
    isLoggingIn = true;

    const card = document.querySelector('.xp-user-card');
    if (card) card.classList.add('logging-in');

    const status = document.getElementById('xp-user-status-text');
    if (status) status.textContent = 'Cargando su configuración personal...';

    // Despertar contexto de audio si estuviera en estado suspendido
    const ctx = getAudio();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    window.playXpLogonSound();

    setTimeout(() => {
      const welcome = document.getElementById('xp-welcome-screen');
      if (welcome) welcome.classList.remove('show');
      if (status) status.textContent = '1 programa en ejecución';
      if (card) card.classList.remove('logging-in');
      isLoggingIn = false;

      // Iniciar parpadeo dinámico de Ana y tarea de MSN
      if (typeof window.startAvatarBlinkingLoop === 'function') window.startAvatarBlinkingLoop();
      if (typeof window.ensureMsnTask === 'function') window.ensureMsnTask();

      // Abrir ventana de chat de Ana
      setTimeout(() => {
        if (typeof window.openChat === 'function') {
          window.openChat();
        } else {
          const el = document.getElementById('msn-chat');
          if (el) el.style.display = 'flex';
        }
      }, 250);

      // Saludo inicial de Ana en el chat
      setTimeout(() => {
        if (typeof window.addChatMsg === 'function') {
          const chatLog = document.getElementById('chat-body') || document.getElementById('chat-log');
          if (chatLog && chatLog.querySelectorAll('.msg').length === 0) {
            window.addChatMsg('Ana', '¡Hola! Soy Ana. ¡Bienvenid@ a mi portfolio en Windows XP! Pregúntame sobre mi stack, experiencia, proyectos o pulsa en las preguntas frecuentes.');
            if (typeof window.playNotification === 'function') {
              window.playNotification();
            }
          }
        }
      }, 600);
    }, 1100);
  };

  // Soporte de tecla Enter en pantalla de bienvenida
  window.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      const welcome = document.getElementById('xp-welcome-screen');
      if (welcome && welcome.classList.contains('show') && !isLoggingIn) {
        window.xpLoginAction();
      }
    }
  });

  // Action: Power On after shutdown
  window.startPowerOn = function () {
    window.playXpClickSound();
    const shutdownOff = document.getElementById('shutdown-off');
    if (shutdownOff) shutdownOff.classList.remove('show');

    setTimeout(() => {
      window.xpBootSequence(false);
    }, 300);
  };

  // -------------------------------------------------------------------------
  // AUTHENTIC WINDOWS XP BOOT SEQUENCE
  // -------------------------------------------------------------------------
  window.xpBootSequence = function (isReboot) {
    const overlay = document.getElementById('boot-overlay');
    if (!overlay) return;

    // Reset boot overlay HTML to authentic XP screen
    overlay.innerHTML = `
      <div class="boot-box">
        <div class="boot-logo-xp">
          <svg viewBox="0 0 76 68" width="76" height="68">
            <defs>
              <linearGradient id="xpRed" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff7b6b"/><stop offset="100%" stop-color="#c92212"/></linearGradient>
              <linearGradient id="xpGreen" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#93e648"/><stop offset="100%" stop-color="#3b990e"/></linearGradient>
              <linearGradient id="xpBlue" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#5caeff"/><stop offset="100%" stop-color="#1458cc"/></linearGradient>
              <linearGradient id="xpYellow" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe26a"/><stop offset="100%" stop-color="#e09b0b"/></linearGradient>
            </defs>
            <path d="M 4,4 C 18,1 26,14 36,9 C 36,23 26,27 4,22 Z" fill="url(#xpRed)"/>
            <path d="M 40,8 C 50,4 62,15 72,10 C 72,24 60,26 40,23 Z" fill="url(#xpGreen)"/>
            <path d="M 4,26 C 26,31 36,27 36,41 C 26,46 18,33 4,36 Z" fill="url(#xpBlue)"/>
            <path d="M 40,27 C 60,30 72,28 72,42 C 62,47 50,36 40,40 Z" fill="url(#xpYellow)"/>
            <!-- Motion waves -->
            <path d="M 37,10 Q 38,26 38,42" stroke="rgba(255,255,255,0.4)" stroke-width="2" fill="none"/>
            <path d="M 5,24 Q 38,26 71,25" stroke="rgba(0,0,0,0.3)" stroke-width="2" fill="none"/>
          </svg>
        </div>
        <div class="boot-brand-title">Ana Navarro</div>
        <div class="boot-brand-badge">Portfolio <span>Edition</span></div>
        <div class="xp-boot-track">
          <div class="xp-boot-blocks-wrap">
            <div class="xp-boot-block"></div>
            <div class="xp-boot-block"></div>
            <div class="xp-boot-block"></div>
          </div>
        </div>
        <div class="boot-sub-text">Iniciando Sistema XP Professional...</div>
      </div>
    `;

    overlay.style.display = 'flex';
    overlay.style.opacity = '1';
    overlay.classList.remove('done');

    // Preparar pantalla de bienvenida (Welcome Screen) debajo de la pantalla de carga
    const welcome = document.getElementById('xp-welcome-screen');
    if (welcome) {
      welcome.classList.add('show');
      const status = document.getElementById('xp-user-status-text');
      if (status) status.textContent = '1 programa en ejecución';
    }

    // Run boot sequence for 1.8 seconds, then transition cleanly into Welcome Screen
    setTimeout(() => {
      overlay.classList.add('done');
      setTimeout(() => {
        overlay.style.display = 'none';
      }, 500);

      // El sistema permanece en la pantalla de bienvenida (Welcome Screen).
      // El usuario debe hacer clic en su tarjeta de usuario para iniciar sesión y entrar al escritorio.

      if (typeof window.msNewgame === 'function') window.msNewgame();
      if (typeof window.loadTwemoji === 'function') window.loadTwemoji();
      if (typeof window.exprRender === 'function') window.exprRender('ana');
      if (typeof window.resetScreensaverTimer === 'function') window.resetScreensaverTimer();
    }, 1800);
  };

  // -------------------------------------------------------------------------
  // INTERNET EXPLORER 6 (Simulación LinkedIn de Ana Navarro)
  // -------------------------------------------------------------------------
  window.openInternet = function (url) {
    if (typeof window.closeStartMenu === 'function') window.closeStartMenu();
    if (typeof window.showWindow === 'function') {
      window.showWindow('internet');
    }
    const addr = document.getElementById('ie-address-input');
    if (addr && url) addr.value = url;
  };

  // Protección del portfolio: forzar apertura en ventana/pestaña nueva (_blank) para cualquier enlace externo
  function initInternetExternalLinkProtection() {
    const winInternet = document.getElementById('win-internet');
    if (!winInternet) return;
    winInternet.addEventListener('click', function (e) {
      const a = e.target.closest('a');
      if (a && a.href && !a.href.startsWith('javascript:')) {
        a.setAttribute('target', '_blank');
        a.setAttribute('rel', 'noopener noreferrer');
      }
    }, true);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInternetExternalLinkProtection);
  } else {
    initInternetExternalLinkProtection();
  }

  // -------------------------------------------------------------------------
  // DIÁLOGO EJECUTAR XP (Run Dialog & Easter Eggs)
  // -------------------------------------------------------------------------
  window.openRunDialog = function () {
    if (typeof window.closeStartMenu === 'function') window.closeStartMenu();
    const modal = document.getElementById('modal-run');
    const input = document.getElementById('xp-run-input');
    if (!modal) return;
    modal.classList.add('open');
    if (input) {
      input.value = '';
      setTimeout(() => input.focus(), 50);
    }
  };

  window.closeRunDialog = function () {
    const modal = document.getElementById('modal-run');
    if (modal) modal.classList.remove('open');
  };

  window.fillRunCommand = function (cmd) {
    const input = document.getElementById('xp-run-input');
    if (input) {
      input.value = cmd;
      input.focus();
    }
  };

  window.xpRunCommand = function (customCmd) {
    const input = document.getElementById('xp-run-input');
    const cmd = (customCmd || (input ? input.value : '')).trim().toLowerCase();
    window.closeRunDialog();

    if (!cmd) return;

    switch (cmd) {
      case 'matrix':
        window.startMatrixRain();
        break;

      case 'kali':
      case 'cat':
      case 'gato':
      case 'gata':
        if (typeof window.callKali === 'function') {
          window.callKali();
        } else {
          window.playXpClickSound();
          alert('🐾 ¡Miau! Kali está supervisando el código de Ana con 100% de aprobación felina.');
        }
        break;

      case 'chat':
      case 'msn':
      case 'messenger':
        if (typeof window.openChat === 'function') window.openChat();
        break;

      case 'cv':
      case 'curriculum':
      case 'resume':
        if (typeof window.openCV === 'function') window.openCV();
        break;

      case 'proyectos':
      case 'works':
      case 'projects':
        if (typeof window.showWindow === 'function') window.showWindow('works');
        break;

      case 'perfil':
      case 'profile':
        if (typeof window.showWindow === 'function') window.showWindow('profile');
        break;

      case 'linkedin':
      case 'internet':
      case 'web':
      case 'ie':
      case 'explorer':
        window.openInternet();
        break;

      case 'buscar':
      case 'search':
        window.openSearchCompanion();
        break;

      case 'buscaminas':
      case 'mines':
        if (typeof window.showWindow === 'function') window.showWindow('mines');
        break;

      case 'reproductor':
      case 'ares':
      case 'musica':
        if (typeof window.showWindow === 'function') window.showWindow('ares');
        break;

      case 'contacto':
      case 'mail':
        if (typeof window.openContact === 'function') window.openContact();
        break;

      case 'secret':
      case 'secreto':
      case 'easteregg':
        window.playXpLogonSound();
        alert('✨ ¡Has descubierto el comando secreto del Sistema XP!\n\nAna Navarro: "¡Gracias por explorar mi portfolio con tanta curiosidad! Si estás buscando una ingeniera con pasión por HealthTech, IA y software robusto, me encantaría conversar contigo."');
        break;

      case 'help':
      case 'ayuda':
      case '?':
        alert('Comandos disponibles en Ejecutar:\n\n• matrix -> Lluvia de código digital Matrix\n• kali -> Saludo especial de la gata Kali\n• chat -> Abrir Mensajero MSN\n• cv -> Ver Currículum Vitae en PDF\n• proyectos -> Abrir Portfolio Explorer\n• linkedin -> Abrir LinkedIn en Internet Explorer\n• buscar -> Asistente de búsqueda\n• secret -> Mensaje secreto para reclutadores');
        break;

      default:
        // Mensaje de error auténtico de Windows XP
        alert(`No se puede encontrar el archivo '${cmd}'.\n\nAsegúrese de que el nombre esté escrito correctamente e inténtelo de nuevo.\nPruebe escribiendo: matrix, kali, chat, cv, proyectos, linkedin o secret.`);
        break;
    }
  };

  // -------------------------------------------------------------------------
  // ASISTENTE DE BÚSQUEDA XP (Search Companion)
  // -------------------------------------------------------------------------
  const XP_SEARCH_DATABASE = [
    { title: 'Radiant · Asistente Clínico Pediátrico', type: 'Proyecto HealthTech', desc: 'FastAPI, Transformers NLP, FHIR / HL7, AWS Comprehend Medical y SageMaker', action: () => window.showWindow('radiant') },
    { title: 'Catfeina · Coffee & Cat Social Platform', type: 'Proyecto E-Commerce', desc: 'Vue.js, Node.js, arquitectura fullstack, pasarela de pagos y ritual del café', action: () => window.showWindow('catfeina') },
    { title: 'EncuentraDos · NeuroMemory Game', type: 'Proyecto Frontend', desc: 'Vanilla JS, Web Audio API osciladores, optimización CSS 60 FPS y patrones de estado', action: () => window.showWindow('encuentrados') },
    { title: 'Currículum Vitae · Ana Navarro', type: 'Documento PDF', desc: 'Trayectoria técnica completa, stack, formación sanitaria e ingeniería de software', action: () => window.openCV() },
    { title: 'Perfil Profesional & Experiencia', type: 'Sistema', desc: 'Sobre mí, filosofía de código limpio, ética en IA de salud y retos profesionales', action: () => window.showWindow('profile') },
    { title: 'Conversación con Ana (Bot Messenger 2007)', type: 'Comunicación', desc: 'Chat interactivo estilo WLM 2007 con preguntas rápidas y respuestas contextuales', action: () => window.openChat() },
    { title: 'Buscaminas Clásico XP', type: 'Entretenimiento', desc: 'Recreación de Buscaminas con tres niveles de dificultad y tabla de mejores tiempos', action: () => window.showWindow('mines') },
    { title: 'Reproductor Multimedia (Ares / WMP)', type: 'Música', desc: 'Reproductor con visualizaciones de ondas y lista de temas retro', action: () => window.showWindow('ares') },
    { title: 'Formulario de Contacto Directo', type: 'Contacto', desc: 'Enviar mensaje directo a Ana Navarro con respuesta garantizada', action: () => window.openContact() }
  ];

  window.openSearchCompanion = function (initialQuery) {
    if (typeof window.closeStartMenu === 'function') window.closeStartMenu();
    if (typeof window.showWindow === 'function') {
      window.showWindow('search');
    }
    const input = document.getElementById('xp-search-input');
    if (input) {
      if (initialQuery) input.value = initialQuery;
      window.xpLiveSearch(input.value);
      setTimeout(() => input.focus(), 80);
    } else {
      window.xpLiveSearch('');
    }
  };

  window.xpSearchTag = function (tag) {
    const input = document.getElementById('xp-search-input');
    if (input) {
      input.value = tag;
      window.xpLiveSearch(tag);
    }
  };

  window.xpLiveSearch = function (query) {
    const listEl = document.getElementById('xp-search-results-list');
    const countEl = document.getElementById('xp-search-results-count');
    if (!listEl) return;

    const q = (query || '').toLowerCase().trim();
    const results = XP_SEARCH_DATABASE.filter(item => {
      if (!q) return true;
      return item.title.toLowerCase().includes(q) ||
             item.desc.toLowerCase().includes(q) ||
             item.type.toLowerCase().includes(q);
    });

    if (countEl) {
      countEl.textContent = `${results.length} elemento${results.length === 1 ? '' : 's'} encontrado${results.length === 1 ? '' : 's'}`;
    }

    if (results.length === 0) {
      listEl.innerHTML = `
        <div style="padding: 24px; text-align: center; color: #666; font-size: 11px;">
          <div style="font-size: 24px; margin-bottom: 8px;">🔍</div>
          <strong>No se encontraron resultados para "${query}".</strong>
          <div style="margin-top: 6px; color: #888;">Pruebe con términos como: Python, NLP, FHIR, Salud, Vue o CV.</div>
        </div>
      `;
      return;
    }

    listEl.innerHTML = results.map((item, idx) => `
      <div class="search-res-item" onclick="XP_SEARCH_EXEC(${idx})">
        <div class="search-res-icon">
          <svg viewBox="0 0 20 20" width="18" height="18"><path d="M2 4a1 1 0 0 1 1-1h5l1.5 2H17a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4z" fill="#f9cb43" stroke="#b88414" stroke-width="0.8"/></svg>
        </div>
        <div class="search-res-info">
          <div class="search-res-title">${item.title} <span style="font-weight:normal; font-size:10px; color:#0a66c2;">(${item.type})</span></div>
          <div class="search-res-sub">${item.desc}</div>
        </div>
        <button class="search-open-btn" onclick="event.stopPropagation(); XP_SEARCH_EXEC(${idx});">Abrir</button>
      </div>
    `).join('');

    window._currentSearchResults = results;
  };

  window.XP_SEARCH_EXEC = function (idx) {
    const list = window._currentSearchResults || XP_SEARCH_DATABASE;
    if (list && list[idx] && typeof list[idx].action === 'function') {
      list[idx].action();
    }
  };

  // -------------------------------------------------------------------------
  // MATRIX DIGITAL RAIN ENGINE
  // -------------------------------------------------------------------------
  let matrixInterval = null;
  window.startMatrixRain = function () {
    const overlay = document.getElementById('matrix-overlay');
    const canvas = document.getElementById('matrix-canvas');
    if (!overlay || !canvas) return;

    overlay.classList.add('show');
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲンABCDEFHIJKLMNOPQRSTUVWXYZ';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = [];
    for (let i = 0; i < columns; i++) {
      drops[i] = Math.floor(Math.random() * -50);
    }

    clearInterval(matrixInterval);
    matrixInterval = setInterval(() => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = '#00ff66';
      ctx.font = fontSize + 'px monospace';

      for (let i = 0; i < drops.length; i++) {
        const text = chars.charAt(Math.floor(Math.random() * chars.length));
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        // Leading character glow
        ctx.fillStyle = '#ffffff';
        ctx.fillText(text, x, y);
        ctx.fillStyle = '#00ff66';

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    }, 33);

    // Escape to exit
    function onEsc(e) {
      if (e.key === 'Escape') {
        window.stopMatrixRain();
        window.removeEventListener('keydown', onEsc);
      }
    }
    window.addEventListener('keydown', onEsc);
  };

  window.stopMatrixRain = function () {
    clearInterval(matrixInterval);
    const overlay = document.getElementById('matrix-overlay');
    if (overlay) overlay.classList.remove('show');
  };

  // -------------------------------------------------------------------------
  // PROCEDURAL WEB AUDIO EFFECTS (100% Zero Copyright)
  // -------------------------------------------------------------------------
  window.playNavSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(2200, t0);
      filter.Q.setValueAtTime(3, t0);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(800, t0);
      osc.frequency.exponentialRampToValueAtTime(300, t0 + 0.012);

      gain.gain.setValueAtTime(0.08, t0);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.015);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      osc.start(t0);
      osc.stop(t0 + 0.02);
    } catch (e) {}
  };

  window.playRecycleSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const bufferSize = Math.floor(ctx.sampleRate * 0.4);
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        output[i] = Math.random() * 2 - 1;
      }
      const whiteNoise = ctx.createBufferSource();
      whiteNoise.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1400, ctx.currentTime);
      filter.Q.setValueAtTime(1.5, ctx.currentTime);

      const gain = ctx.createGain();
      const t0 = ctx.currentTime;
      gain.gain.setValueAtTime(0.01, t0);
      gain.gain.linearRampToValueAtTime(0.12, t0 + 0.04);
      gain.gain.linearRampToValueAtTime(0.03, t0 + 0.12);
      gain.gain.linearRampToValueAtTime(0.15, t0 + 0.22);
      gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.4);

      whiteNoise.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);

      whiteNoise.start(t0);
      whiteNoise.stop(t0 + 0.4);
    } catch (e) {}
  };

  window.playAsteriskSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      [
        { f: 880, time: 0, dur: 0.15, vol: 0.08 },
        { f: 1760, time: 0.06, dur: 0.35, vol: 0.06 }
      ].forEach(n => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(n.f, t0 + n.time);
        gain.gain.setValueAtTime(n.vol, t0 + n.time);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + n.time + n.dur);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0 + n.time);
        osc.stop(t0 + n.time + n.dur);
      });
    } catch (e) {}
  };

  window.playErrorSound = function () {
    try {
      const ctx = getAudio();
      if (!ctx) return;
      const t0 = ctx.currentTime;
      [150, 225, 300].forEach(f => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(f, t0);
        gain.gain.setValueAtTime(0.05, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + 0.35);
      });
    } catch (e) {}
  };

  // -------------------------------------------------------------------------
  // SÍMBOLO DEL SISTEMA (cmd.exe)
  // -------------------------------------------------------------------------
  const cmdHistory = [];
  let cmdHistIdx = -1;

  window.openCmd = function () {
    if (typeof window.showWindow === 'function') {
      window.showWindow('cmd');
    }
    setTimeout(() => {
      const inp = document.getElementById('cmd-input');
      if (inp) inp.focus();
    }, 150);
  };

  function initCmd() {
    const inp = document.getElementById('cmd-input');
    const out = document.getElementById('cmd-output');
    const body = document.getElementById('cmd-body');
    if (!inp || !out) return;

    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const raw = inp.value;
        const val = raw.trim();
        inp.value = '';

        if (val) {
          cmdHistory.push(val);
          cmdHistIdx = cmdHistory.length;
        }

        const line = document.createElement('div');
        line.className = 'cmd-line';
        line.textContent = `C:\\Documents and Settings\\Ana> ${raw}`;
        out.appendChild(line);

        if (val) {
          handleCmd(val);
        }

        if (body) body.scrollTop = body.scrollHeight;
      } else if (e.key === 'ArrowUp') {
        if (cmdHistory.length > 0 && cmdHistIdx > 0) {
          cmdHistIdx--;
          inp.value = cmdHistory[cmdHistIdx];
        }
        e.preventDefault();
      } else if (e.key === 'ArrowDown') {
        if (cmdHistIdx < cmdHistory.length - 1) {
          cmdHistIdx++;
          inp.value = cmdHistory[cmdHistIdx];
        } else {
          cmdHistIdx = cmdHistory.length;
          inp.value = '';
        }
        e.preventDefault();
      }
    });

    function handleCmd(commandStr) {
      const parts = commandStr.split(' ');
      const cmd = parts[0].toLowerCase();
      const arg = parts.slice(1).join(' ');

      function print(text, isHl = false) {
        const el = document.createElement('div');
        el.className = 'cmd-line' + (isHl ? ' cmd-hl' : '');
        el.innerHTML = text;
        out.appendChild(el);
      }

      switch (cmd) {
        case 'help':
        case 'ayuda':
        case '?':
          print('Lista de comandos de la consola de Ana Navarro:');
          print('----------------------------------------------------');
          print('  <b>whoami</b>       - Información sobre Ana Navarro y su perfil');
          print('  <b>skills</b>       - Resumen del stack tecnológico y herramientas');
          print('  <b>projects</b>     - Listado de proyectos destacados');
          print('  <b>open &lt;prog&gt;</b>   - Abre una ventana (radiant, catfeina, cv, msn, etc.)');
          print('  <b>contact</b>      - Información de contacto directo');
          print('  <b>cv</b>           - Abre el Currículum Vitae');
          print('  <b>pipes</b>        - Ejecuta el protector de pantalla Tuberías 3D');
          print('  <b>matrix</b>       - Activa el easter egg de lluvia de código Matrix');
          print('  <b>color &lt;hex&gt;</b>   - Cambia el color del texto (ej: color 0a, color 0f, color 1f)');
          print('  <b>date</b> / <b>time</b> - Muestra la fecha y hora del sistema');
          print('  <b>cls</b> / <b>clear</b> - Limpia la pantalla');
          print('  <b>echo &lt;txt&gt;</b>   - Imprime un mensaje en la consola');
          print('  <b>exit</b>         - Cierra la consola');
          break;

        case 'whoami':
          print('<b>Ana Navarro</b> — Ingeniera Fullstack & IA.');
          print('Especializada en HealthTech, arquitectura cloud y modelos de NLP/Machine Learning.');
          print('Ubicación: España · Disponible para nuevos proyectos.');
          break;

        case 'skills':
        case 'stack':
          print('+---------------------+----------------------------------------------+');
          print('| Área                | Tecnologías principales                      |');
          print('+---------------------+----------------------------------------------+');
          print('| Backend &amp; Cloud     | Python, FastAPI, Django, Docker, AWS, SQL    |');
          print('| IA &amp; Data Science   | PyTorch, HuggingFace, Transformers, NLP, RAG |');
          print('| Frontend            | Vue.js, React, TypeScript, Tailwind, WebGL   |');
          print('| Estándares Salud    | HL7 / FHIR, Telemedicina, HIPAA compliance   |');
          print('+---------------------+----------------------------------------------+');
          break;

        case 'projects':
        case 'proyectos':
          print('Proyectos destacados en este portfolio:');
          print('  1. <b>radiant</b>      - Plataforma clínica pediátrica con FHIR y Transformers');
          print('  2. <b>catfeina</b>    - Café de especialidad y comunidad de gatos rescatados');
          print('  3. <b>encuentrados</b> - Algoritmo inteligente de emparejamiento de adopciones');
          print('&nbsp;');
          print('Escribe "<b>open &lt;nombre&gt;</b>" (ej: open radiant) para ver detalles.');
          break;

        case 'open':
          if (!arg) {
            print('Uso: open &lt;radiant | catfeina | encuentrados | cv | contact | msn | ares | mines | notepad&gt;');
            break;
          }
          const target = arg.toLowerCase().trim();
          if (target === 'radiant' || target === 'catfeina' || target === 'encuentrados') {
            if (typeof window.showWindow === 'function') window.showWindow(target);
            print(`Abriendo ventana de ${target}...`, true);
          } else if (target === 'cv') {
            if (typeof window.openCV === 'function') window.openCV(); else if (typeof window.showWindow === 'function') window.showWindow('cv');
            print('Abriendo Currículum Vitae...', true);
          } else if (target === 'contact' || target === 'contacto') {
            if (typeof window.openContact === 'function') window.openContact();
            print('Abriendo formulario de contacto...', true);
          } else if (target === 'msn' || target === 'messenger' || target === 'chat') {
            if (typeof window.openMsn === 'function') window.openMsn();
            print('Abriendo Windows Live Messenger...', true);
          } else if (target === 'notepad' || target === 'leeme' || target === 'readme') {
            window.openNotepad();
            print('Abriendo Bloc de notas...', true);
          } else if (target === 'mines' || target === 'buscaminas') {
            if (typeof window.showWindow === 'function') window.showWindow('mines');
            print('Iniciando Buscaminas...', true);
          } else if (target === 'ares' || target === 'reproductor' || target === 'wmp') {
            if (typeof window.showWindow === 'function') window.showWindow('ares');
            print('Abriendo Reproductor de Windows Media...', true);
          } else if (target === 'recycle' || target === 'papelera') {
            if (typeof window.showWindow === 'function') window.showWindow('recycle');
            print('Abriendo Papelera de reciclaje...', true);
          } else {
            print(`No se encontró el programa "${target}". Escribe "help" para ver las opciones.`);
          }
          break;

        case 'contact':
        case 'contacto':
          print('Datos de contacto de Ana Navarro:');
          print('  • Email:    <a href="mailto:a.navarro.jimenez@gmail.com" style="color:#60a5fa;">a.navarro.jimenez@gmail.com</a>');
          print('  • LinkedIn: <a href="https://www.linkedin.com/in/ana-isabel-navarro-jimenez" target="_blank" style="color:#60a5fa;">linkedin.com/in/ana-isabel-navarro-jimenez</a>');
          print('Escribe "open contact" para abrir el formulario interactivo.');
          break;

        case 'cv':
          if (typeof window.openCV === 'function') window.openCV(); else if (typeof window.showWindow === 'function') window.showWindow('cv');
          print('Abriendo visor de Currículum Vitae...', true);
          break;

        case 'pipes':
          print('Iniciando protector de pantalla 3D Pipes...', true);
          if (typeof window.previewScreensaver === 'function') window.previewScreensaver();
          break;

        case 'matrix':
          print('Despertando Matrix... (Pulsa Esc para salir)', true);
          if (typeof window.startMatrixRain === 'function') window.startMatrixRain();
          break;

        case 'cls':
        case 'clear':
          out.innerHTML = '';
          break;

        case 'date':
          print('Fecha actual: ' + new Date().toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }));
          break;

        case 'time':
          print('Hora del sistema: ' + new Date().toLocaleTimeString('es-ES'));
          break;

        case 'color':
          if (!arg) {
            print('Uso: color 0a (verde), color 0f (blanco), color 1f (azul clásico), color 0c (rojo)');
          } else {
            const code = arg.toLowerCase().trim();
            const colors = {
              '0a': { bg: '#000000', fg: '#22c55e' },
              '0f': { bg: '#000000', fg: '#ffffff' },
              '0c': { bg: '#000000', fg: '#ef4444' },
              '0e': { bg: '#000000', fg: '#eab308' },
              '1f': { bg: '#0000aa', fg: '#ffffff' },
              '2f': { bg: '#00aa00', fg: '#ffffff' }
            };
            if (colors[code]) {
              body.style.background = colors[code].bg;
              body.style.color = colors[code].fg;
              inp.style.color = colors[code].fg;
              const promptEl = document.getElementById('cmd-prompt-text');
              if (promptEl) promptEl.style.color = colors[code].fg;
              print(`Esquema de color configurado a [${code}].`);
            } else {
              print('Código de color no reconocido. Prueba: 0a, 0f, 0c, 0e, 1f');
            }
          }
          break;

        case 'echo':
          print(arg || '');
          break;

        case 'exit':
          if (typeof window.closeWindow === 'function') window.closeWindow('cmd');
          break;

        default:
          print(`"${cmd}" no se reconoce como un comando interno o externo, programa o archivo por lotes ejecutable.`);
          print('Escribe "help" para ver la lista de comandos disponibles.');
          break;
      }
    }
  }

  // -------------------------------------------------------------------------
  // BLOC DE NOTAS (notepad.exe)
  // -------------------------------------------------------------------------
  window.openNotepad = function (title, content) {
    if (typeof window.showWindow === 'function') {
      window.showWindow('notepad');
    }
    const t = document.getElementById('notepad-title');
    const area = document.getElementById('notepad-textarea');
    if (t && title) t.textContent = title + ' - Bloc de notas';
    if (area && content !== undefined) area.value = content;
    setTimeout(() => {
      if (area) { area.focus(); window.updateNotepadStatus(); }
    }, 150);
  };

  window.updateNotepadStatus = function () {
    const area = document.getElementById('notepad-textarea');
    const stat = document.getElementById('notepad-status-pos');
    if (!area || !stat) return;
    const text = area.value.substr(0, area.selectionStart);
    const lines = text.split('\n');
    const curLine = lines.length;
    const curCol = lines[lines.length - 1].length + 1;
    stat.textContent = `Lín ${curLine}, Col ${curCol}`;
  };

  window.notepadNew = function () {
    const area = document.getElementById('notepad-textarea');
    const t = document.getElementById('notepad-title');
    if (area) area.value = '';
    if (t) t.textContent = 'Sin título - Bloc de notas';
    window.updateNotepadStatus();
    if (typeof window.playNavSound === 'function') window.playNavSound();
  };

  window.notepadEdit = function () {
    if (typeof window.showToast === 'function') window.showToast('Función de edición rápida activa');
  };
  window.notepadFormat = function () {
    if (typeof window.showToast === 'function') window.showToast('Ajuste de línea automático habilitado');
  };
  window.notepadView = function () {
    if (typeof window.showToast === 'function') window.showToast('Barra de estado visible');
  };
  window.notepadAbout = function () {
    if (typeof window.playAsteriskSound === 'function') window.playAsteriskSound();
    if (typeof window.showToast === 'function') window.showToast('Bloc de notas de Windows XP · Portfolio de Ana Navarro');
  };

  // -------------------------------------------------------------------------
  // PAPELERA DE RECICLAJE
  // -------------------------------------------------------------------------
  window.selectRecycleRow = function (row) {
    document.querySelectorAll('.recycle-item-row').forEach(r => r.classList.remove('selected'));
    if (row) row.classList.add('selected');
    if (typeof window.playNavSound === 'function') window.playNavSound();
  };

  window.emptyRecycleBin = function () {
    if (!confirm('¿Confirma que desea eliminar permanentemente estos 4 elementos?')) return;
    const tbody = document.getElementById('recycle-tbody');
    const container = document.getElementById('recycle-list-container');
    const countEl = document.getElementById('recycle-status-count');
    const sizeEl = document.getElementById('recycle-status-size');

    if (tbody) tbody.innerHTML = '';
    if (container) {
      container.innerHTML = '<div class="recycle-empty-msg">La papelera de reciclaje está vacía.</div>';
    }
    if (countEl) countEl.textContent = '0 objetos';
    if (sizeEl) sizeEl.textContent = '0 bytes';

    if (typeof window.playRecycleSound === 'function') {
      window.playRecycleSound();
    }
    if (typeof window.showToast === 'function') {
      window.showToast('Papelera de reciclaje vaciada.');
    }

    // Actualiza icono del escritorio a papelera vacía
    const recycleIcon = document.querySelector('.d-icon[data-action="recycle"] .ico');
    if (recycleIcon) {
      recycleIcon.innerHTML = `
        <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
          <ellipse cx="24" cy="43" rx="16" ry="3" fill="#000" opacity="0.25"/>
          <ellipse cx="24" cy="14" rx="14" ry="4" fill="#93c5fd" stroke="#1d4ed8" stroke-width="1"/>
          <ellipse cx="24" cy="14" rx="11" ry="2.5" fill="#1e40af"/>
          <path d="M10 14L13 40C13 41.5 18 42.5 24 42.5C30 42.5 35 41.5 35 40L38 14" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1" opacity="0.6"/>
          <line x1="16" y1="16" x2="18" y2="40" stroke="#bfdbfe" stroke-width="0.8" opacity="0.7"/>
          <line x1="21" y1="16.5" x2="22" y2="41.5" stroke="#bfdbfe" stroke-width="0.8" opacity="0.7"/>
          <line x1="27" y1="16.5" x2="26" y2="41.5" stroke="#bfdbfe" stroke-width="0.8" opacity="0.7"/>
          <line x1="32" y1="16" x2="30" y2="40" stroke="#bfdbfe" stroke-width="0.8" opacity="0.7"/>
        </svg>
      `;
    }
  };

  window.restoreRecycleBin = function () {
    if (typeof window.playAsteriskSound === 'function') window.playAsteriskSound();
    if (typeof window.showToast === 'function') {
      window.showToast('Los bugs y el código legado prefieren quedarse en la papelera.');
    }
  };

  // -------------------------------------------------------------------------
  // PROPIEDADES DE PANTALLA (desk.cpl)
  // -------------------------------------------------------------------------
  let selectedWallpaper = 'bliss';

  window.openDeskProps = function () {
    if (typeof window.showWindow === 'function') {
      window.showWindow('deskprops');
    }
  };

  window.switchDeskTab = function (tabId) {
    document.querySelectorAll('.xp-deskprops-window .xp-tab').forEach(b => {
      b.classList.toggle('active', b.dataset.dtab === tabId);
    });
    document.querySelectorAll('.xp-deskprops-window .xp-tab-content').forEach(c => {
      c.style.display = (c.id === 'dtab-' + tabId) ? 'block' : 'none';
    });
    if (typeof window.playNavSound === 'function') window.playNavSound();
  };

  window.previewWallpaper = function (wpId, el) {
    selectedWallpaper = wpId;
    document.querySelectorAll('#deskprops-bg-list .deskprops-option').forEach(o => o.classList.remove('selected'));
    if (el) el.classList.add('selected');

    const screen = document.getElementById('crt-preview-screen');
    if (!screen) return;
    if (wpId === 'bliss') {
      screen.style.backgroundImage = "url('assets/images/portada/bliss.jpg')";
      screen.style.backgroundColor = '';
    } else if (wpId === 'blue') {
      screen.style.backgroundImage = 'none';
      screen.style.backgroundColor = '#004e98';
    } else if (wpId === 'royale') {
      screen.style.backgroundImage = 'linear-gradient(180deg, #1b3a6b 0%, #08214d 100%)';
    } else if (wpId === 'dark') {
      screen.style.backgroundImage = 'none';
      screen.style.backgroundColor = '#0b1120';
    }
    if (typeof window.playNavSound === 'function') window.playNavSound();
  };

  window.applyDeskProps = function (closeAfter) {
    const desktopBg = document.getElementById('bg') || document.getElementById('desktop');
    if (desktopBg) {
      if (selectedWallpaper === 'bliss') {
        desktopBg.style.backgroundImage = "url('assets/images/portada/bliss.jpg')";
        desktopBg.style.backgroundColor = '';
      } else if (selectedWallpaper === 'blue') {
        desktopBg.style.backgroundImage = 'none';
        desktopBg.style.backgroundColor = '#004e98';
      } else if (selectedWallpaper === 'royale') {
        desktopBg.style.backgroundImage = 'linear-gradient(180deg, #1b3a6b 0%, #08214d 100%)';
      } else if (selectedWallpaper === 'dark') {
        desktopBg.style.backgroundImage = 'none';
        desktopBg.style.backgroundColor = '#0b1120';
      }
    }
    if (typeof window.playNavSound === 'function') window.playNavSound();
    if (typeof window.showToast === 'function') window.showToast('Configuración de pantalla aplicada.');
    if (closeAfter && typeof window.closeWindow === 'function') {
      window.closeWindow('deskprops');
    }
  };

  // -------------------------------------------------------------------------
  // MENÚ CONTEXTUAL DEL ESCRITORIO
  // -------------------------------------------------------------------------
  function initDesktopContextMenu() {
    const desktop = document.getElementById('desktop');
    const cmenu = document.getElementById('desktop-cmenu');
    if (!desktop || !cmenu) return;

    desktop.addEventListener('contextmenu', (e) => {
      if (e.target.closest('.window, .modal-window, .msn, .msn-chat, .taskbar, .start-menu, .d-icon')) {
        return;
      }
      e.preventDefault();
      const x = Math.min(e.clientX, window.innerWidth - 195);
      const y = Math.min(e.clientY, window.innerHeight - 210);
      cmenu.style.left = x + 'px';
      cmenu.style.top = y + 'px';
      cmenu.style.display = 'block';
      if (typeof window.playNavSound === 'function') window.playNavSound();
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.xp-desktop-cmenu')) {
        cmenu.style.display = 'none';
      }
      const tvp = document.getElementById('tray-volume-popup');
      if (tvp && !e.target.closest('#tray-volume-popup') && !e.target.closest('#tray-volume')) {
        tvp.style.display = 'none';
      }
    });
  }

  window.desktopRefresh = function () {
    const cmenu = document.getElementById('desktop-cmenu');
    if (cmenu) cmenu.style.display = 'none';
    const icons = document.querySelectorAll('.d-icon');
    icons.forEach(i => {
      i.style.opacity = '0.3';
    });
    setTimeout(() => {
      icons.forEach(i => i.style.opacity = '1');
    }, 120);
    if (typeof window.playNavSound === 'function') window.playNavSound();
    if (typeof window.showToast === 'function') window.showToast('Escritorio actualizado');
  };

  window.desktopOrganizeIcons = function () {
    const cmenu = document.getElementById('desktop-cmenu');
    if (cmenu) cmenu.style.display = 'none';
    if (typeof window.playNavSound === 'function') window.playNavSound();
    if (typeof window.showToast === 'function') window.showToast('Iconos organizados por nombre');
  };

  window.desktopNewTextDoc = function () {
    const cmenu = document.getElementById('desktop-cmenu');
    if (cmenu) cmenu.style.display = 'none';
    window.openNotepad('Nuevo documento de texto.txt', '');
  };

  // -------------------------------------------------------------------------
  // POPUP DE VOLUMEN DE LA BANDEJA
  // -------------------------------------------------------------------------
  window.toggleTrayVolumePopup = function (e) {
    if (e) e.stopPropagation();
    const popup = document.getElementById('tray-volume-popup');
    if (!popup) return;
    const isShown = popup.style.display === 'flex';
    popup.style.display = isShown ? 'none' : 'flex';
    if (!isShown && typeof window.playNavSound === 'function') {
      window.playNavSound();
    }
  };

  window.setSystemVolume = function (val) {
    const v = parseInt(val, 10);
    const trayIcon = document.getElementById('tray-volume');
    if (trayIcon) trayIcon.title = `Volumen: ${v}%`;
    const check = document.getElementById('tvp-mute-check');
    if (check && v > 0) check.checked = false;
    if (typeof window.wmpSetVolume === 'function') {
      window.wmpSetVolume(v / 100);
    }
  };

  window.toggleSystemMuteCheckbox = function (isMuted) {
    const range = document.getElementById('tvp-range');
    const trayIcon = document.getElementById('tray-volume');
    if (isMuted) {
      if (trayIcon) trayIcon.title = 'Volumen: Silenciado';
    } else {
      const v = range ? range.value : 100;
      if (trayIcon) trayIcon.title = `Volumen: ${v}%`;
    }
    if (typeof window.wmpToggleMute === 'function') {
      window.wmpToggleMute();
    }
  };

  // Update clock tooltip with formatted date
  function updateClockTooltip() {
    const clock = document.getElementById('task-clock');
    if (!clock) return;
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = now.toLocaleDateString('es-ES', options);
    clock.title = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
  }
  setInterval(updateClockTooltip, 10000);
  setTimeout(updateClockTooltip, 1000);

  // Inicialización de componentes interactivos del sistema
  initCmd();
  initDesktopContextMenu();

})();

