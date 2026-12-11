/**
 * EncuentraDos Pixel - Web Edition Engine
 * Incorpora animaciones 3D, control de audio/silencio total, confeti y mejores puntuaciones.
 */

class JuegoMemoriaWeb {
    constructor() {
        this.tematicas = ["leagueoflegends", "comidas", "memes", "obrasdearte"];
        this.tipo = "leagueoflegends";
        this.tablero = [];
        this.numParejas = 8;
    }

    iniciarJuego(tematicaSeleccionada = "random", dificultad = "4x4") {
        if (tematicaSeleccionada === "random" || !this.tematicas.includes(tematicaSeleccionada)) {
            this.tipo = this.tematicas[Math.floor(Math.random() * this.tematicas.length)];
        } else {
            this.tipo = tematicaSeleccionada;
        }

        this.numParejas = (dificultad === "3x4") ? 6 : 8;
        this.parejasDescubiertas = 0;

        // 16 posibles cartas
        const cartasDisponibles = Array.from({ length: 16 }, (_, i) => String(i + 1));
        cartasDisponibles.sort(() => Math.random() - 0.5);

        const cartasElegidas = cartasDisponibles.slice(0, this.numParejas);

        // Crear parejas duplicadas
        this.tablero = [];
        cartasElegidas.forEach(id => {
            this.tablero.push(id);
            this.tablero.push(id);
        });

        // Barajar tablero
        this.tablero.sort(() => Math.random() - 0.5);
    }

    compruebaJugada(indice1, indice2) {
        if (this.tablero[indice1] === this.tablero[indice2]) {
            this.tablero[indice1] = "-";
            this.tablero[indice2] = "-";
            this.parejasDescubiertas++;
            return true;
        }
        return false;
    }

    compruebaFin() {
        return this.parejasDescubiertas === this.numParejas;
    }
}

// Generador de Confeti
class ConfettiEffect {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas ? this.canvas.getContext('2d') : null;
        this.particles = [];
        this.animating = false;
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        if (!this.canvas) return;
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    start() {
        if (!this.ctx) return;
        this.particles = [];
        const colors = ['#ffd700', '#ff0055', '#00e5ff', '#6bfc7f', '#ff9100', '#ffffff'];
        for (let i = 0; i < 120; i++) {
            this.particles.push({
                x: window.innerWidth / 2,
                y: window.innerHeight / 2,
                vx: (Math.random() - 0.5) * 16,
                vy: (Math.random() - 0.7) * 16,
                size: Math.random() * 8 + 4,
                color: colors[Math.floor(Math.random() * colors.length)],
                rotation: Math.random() * 360,
                vRot: (Math.random() - 0.5) * 10,
                alpha: 1.0
            });
        }
        this.animating = true;
        this.animate();
    }

    animate() {
        if (!this.animating || !this.ctx) return;
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        let activeCount = 0;
        this.particles.forEach(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.35; // Gravedad
            p.rotation += p.vRot;
            p.alpha -= 0.007;

            if (p.alpha > 0) {
                activeCount++;
                this.ctx.save();
                this.ctx.translate(p.x, p.y);
                this.ctx.rotate((p.rotation * Math.PI) / 180);
                this.ctx.fillStyle = p.color;
                this.ctx.globalAlpha = Math.max(0, p.alpha);
                this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
                this.ctx.restore();
            }
        });

        if (activeCount > 0) {
            requestAnimationFrame(() => this.animate());
        } else {
            this.stop();
        }
    }

    stop() {
        this.animating = false;
        if (this.ctx) {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
}

// Controlador Principal
class MemoriaControllerWeb {
    constructor() {
        this.juego = new JuegoMemoriaWeb();
        this.confetti = new ConfettiEffect("confetti-canvas");
        this.cartasDOM = [];
        this.segundos = 0;
        this.intervaloTiempo = null;
        this.intentos = 0;

        this.primerBotonPulsado = false;
        this.segundoBotonPulsado = false;
        this.idBoton1 = -1;
        this.idBoton2 = -1;
        this.bloqueoTablero = false;
        this.esPareja = false;

        // Estado de audio independiente
        this.musicaActiva = true;
        this.efectosActivos = true;

        // Elementos DOM
        this.boardElement = document.getElementById("board");
        this.contadorIntentos = document.getElementById("contador-intentos");
        this.contadorTiempo = document.getElementById("contador-tiempo");
        this.themeSelect = document.getElementById("theme-select");
        this.difficultySelect = document.getElementById("difficulty-select");
        this.btnComenzar = document.getElementById("btn-comenzar");
        this.btnMusica = document.getElementById("btn-musica");
        this.btnEfectos = document.getElementById("btn-efectos");
        this.btnMutearTodo = document.getElementById("btn-mutear-todo");
        this.btnSalir = document.getElementById("btn-salir");
        this.bestScoreText = document.getElementById("best-score-text");

        // Modales y Pantalla de Inicio
        this.screenInicio = document.getElementById("screen-inicio");
        this.btnIniciarPartida = document.getElementById("btn-iniciar-partida");
        this.welcomeThemeSelect = document.getElementById("welcome-theme-select");
        this.welcomeDifficultySelect = document.getElementById("welcome-difficulty-select");

        this.modalVictoria = document.getElementById("modal-victoria");
        this.victoriaTiempo = document.getElementById("victoria-tiempo");
        this.victoriaIntentos = document.getElementById("victoria-intentos");
        this.nuevoRecordMsg = document.getElementById("nuevo-record-msg");
        this.btnModalReiniciar = document.getElementById("btn-modal-reiniciar");

        this.modalDespedida = document.getElementById("modal-despedida");
        this.btnModalCerrar = document.getElementById("btn-modal-cerrar");

        // Audios (Música sin copyright estilo cozy puzzle)
        this.audioMusica = document.getElementById("audio-musica");
        this.audioPareja = document.getElementById("audio-pareja");
        this.audioNoPareja = document.getElementById("audio-no-pareja");
        this.audioVictoria = document.getElementById("audio-victoria");
        this.audioByebye = document.getElementById("audio-byebye");

        this.initEvents();
        this.actualizarRecordDisplay();
        
        // Inicializar tablero visualmente sin arrancar el temporizador todavía
        this.prepararTableroInicial();
    }

    prepararTableroInicial() {
        this.segundos = 0;
        this.intentos = 0;
        this.contadorIntentos.textContent = "0";
        this.contadorTiempo.textContent = "0";
        this.renderTablero();
    }

    renderTablero() {
        const dificultad = this.difficultySelect.value;
        this.juego.iniciarJuego(this.themeSelect.value, dificultad);

        if (dificultad === "3x4") {
            this.boardElement.className = "grid-board mode-3x4";
        } else {
            this.boardElement.className = "grid-board";
        }

        this.boardElement.innerHTML = "";
        this.cartasDOM = [];
        const totalCartas = this.juego.tablero.length;

        for (let i = 0; i < totalCartas; i++) {
            const wrapper = document.createElement("div");
            wrapper.className = "card-wrapper";

            const card = document.createElement("div");
            card.className = "card";
            card.dataset.index = i;

            const backFace = document.createElement("div");
            backFace.className = "card-face card-back";

            const frontFace = document.createElement("div");
            frontFace.className = "card-face card-front";
            const img = document.createElement("img");
            img.src = `assets/cartas/${this.juego.tipo}/${this.juego.tablero[i]}.png`;
            img.alt = `Carta ${this.juego.tablero[i]}`;
            frontFace.appendChild(img);

            card.appendChild(backFace);
            card.appendChild(frontFace);
            wrapper.appendChild(card);

            card.addEventListener("click", () => this.mostrarContenidoCasilla(i, card));
            this.boardElement.appendChild(wrapper);
            this.cartasDOM.push(card);
        }
    }

    initEvents() {
        if (this.btnIniciarPartida) {
            this.btnIniciarPartida.addEventListener("click", () => {
                if (this.welcomeThemeSelect) this.themeSelect.value = this.welcomeThemeSelect.value;
                if (this.welcomeDifficultySelect) this.difficultySelect.value = this.welcomeDifficultySelect.value;
                if (this.screenInicio) this.screenInicio.classList.add("hidden");
                this.actualizarRecordDisplay();
                this.reiniciarJuego();
                if (this.musicaActiva && this.audioMusica) {
                    this.audioMusica.play().catch(() => {});
                }
            });
        }

        this.btnComenzar.addEventListener("click", () => this.reiniciarJuego());
        this.btnModalReiniciar.addEventListener("click", () => {
            this.modalVictoria.classList.add("hidden");
            this.confetti.stop();
            this.reiniciarJuego();
        });

        this.btnMusica.addEventListener("click", () => this.toggleMusica());
        this.btnEfectos.addEventListener("click", () => this.toggleEfectos());
        this.btnMutearTodo.addEventListener("click", () => this.toggleSilenciarTodo());
        this.btnSalir.addEventListener("click", () => this.salir());
        this.btnModalCerrar.addEventListener("click", () => {
            this.modalDespedida.classList.add("hidden");
        });

        this.themeSelect.addEventListener("change", () => {
            if (this.welcomeThemeSelect) this.welcomeThemeSelect.value = this.themeSelect.value;
            this.actualizarRecordDisplay();
            this.reiniciarJuego();
        });

        this.difficultySelect.addEventListener("change", () => {
            if (this.welcomeDifficultySelect) this.welcomeDifficultySelect.value = this.difficultySelect.value;
            this.actualizarRecordDisplay();
            this.reiniciarJuego();
        });

        // Autoplay tras primera interacción del usuario
        const startAudio = () => {
            if (this.musicaActiva && this.audioMusica) {
                this.audioMusica.play().catch(() => {});
            }
            window.removeEventListener("click", startAudio);
            window.removeEventListener("keydown", startAudio);
        };
        window.addEventListener("click", startAudio);
        window.addEventListener("keydown", startAudio);
    }

    reproducirSonido(audioElement) {
        if (!this.efectosActivos || !audioElement) return;
        try {
            audioElement.currentTime = 0;
            audioElement.play().catch(() => {});
        } catch (e) {
            console.warn("Error reproduciendo sonido:", e);
        }
    }

    toggleMusica() {
        this.musicaActiva = !this.musicaActiva;
        this.setMusicaUI();
        if (this.musicaActiva) {
            if (this.audioMusica) this.audioMusica.play().catch(() => {});
        } else if (this.audioMusica) {
            this.audioMusica.pause();
        }
        this.actualizarBotonMuteTodo();
    }

    toggleEfectos() {
        this.efectosActivos = !this.efectosActivos;
        this.setEfectosUI();
        this.actualizarBotonMuteTodo();
    }

    setMusicaUI() {
        this.btnMusica.textContent = this.musicaActiva ? "Música: ON" : "Música: OFF";
        this.btnMusica.classList.toggle("is-off", !this.musicaActiva);
    }

    setEfectosUI() {
        this.btnEfectos.textContent = this.efectosActivos ? "Sonidos: ON" : "Sonidos: OFF";
        this.btnEfectos.classList.toggle("is-off", !this.efectosActivos);
    }

    toggleSilenciarTodo() {
        const algunActivo = this.musicaActiva || this.efectosActivos;
        this.musicaActiva = !algunActivo;
        this.efectosActivos = !algunActivo;

        if (this.audioMusica) {
            if (this.musicaActiva) {
                this.audioMusica.play().catch(() => {});
            } else {
                this.audioMusica.pause();
            }
        }

        this.setMusicaUI();
        this.setEfectosUI();
        this.actualizarBotonMuteTodo();
    }

    actualizarBotonMuteTodo() {
        const todoSilenciado = !this.musicaActiva && !this.efectosActivos;
        if (todoSilenciado) {
            this.btnMutearTodo.textContent = "Reactivar Todo";
            this.btnMutearTodo.classList.add("is-muted");
        } else {
            this.btnMutearTodo.textContent = "Silenciar Todo";
            this.btnMutearTodo.classList.remove("is-muted");
        }
    }

    actualizarRecordDisplay() {
        const key = `record_${this.themeSelect.value}_${this.difficultySelect.value}`;
        const record = localStorage.getItem(key);
        if (record) {
            const data = JSON.parse(record);
            this.bestScoreText.textContent = `${data.intentos} intentos (${data.tiempo}s)`;
        } else {
            this.bestScoreText.textContent = "Sin récord aún";
        }
    }

    guardarRecordSiMejor(intentos, tiempo) {
        const key = `record_${this.themeSelect.value}_${this.difficultySelect.value}`;
        const record = localStorage.getItem(key);
        let esNuevoRecord = false;

        if (!record) {
            esNuevoRecord = true;
        } else {
            const data = JSON.parse(record);
            if (intentos < data.intentos || (intentos === data.intentos && tiempo < data.tiempo)) {
                esNuevoRecord = true;
            }
        }

        if (esNuevoRecord) {
            localStorage.setItem(key, JSON.stringify({ intentos, tiempo }));
            this.actualizarRecordDisplay();
        }
        return esNuevoRecord;
    }

    reiniciarJuego() {
        if (this.intervaloTiempo) clearInterval(this.intervaloTiempo);

        this.segundos = 0;
        this.intentos = 0;
        this.primerBotonPulsado = false;
        this.segundoBotonPulsado = false;
        this.bloqueoTablero = false;
        this.idBoton1 = -1;
        this.idBoton2 = -1;

        this.contadorIntentos.textContent = "0";
        this.contadorTiempo.textContent = "0";

        this.renderTablero();

        // Iniciar temporizador
        this.intervaloTiempo = setInterval(() => {
            this.segundos++;
            this.contadorTiempo.textContent = this.segundos;
        }, 1000);

        if (this.musicaActiva && this.audioMusica) {
            this.audioMusica.play().catch(() => {});
        }
    }

    mostrarContenidoCasilla(indiceCarta, cardElement) {
        if (this.bloqueoTablero) return;
        if (cardElement.classList.contains("revealed") || cardElement.classList.contains("matched")) return;

        if (!this.primerBotonPulsado) {
            this.idBoton1 = indiceCarta;
            this.primerBotonPulsado = true;
            cardElement.classList.add("revealed");
        } else {
            if (indiceCarta === this.idBoton1) return;

            this.idBoton2 = indiceCarta;
            this.segundoBotonPulsado = true;
            this.bloqueoTablero = true;
            cardElement.classList.add("revealed");

            this.esPareja = this.juego.compruebaJugada(this.idBoton1, this.idBoton2);

            if (this.esPareja) {
                this.reproducirSonido(this.audioPareja);
            } else {
                this.reproducirSonido(this.audioNoPareja);
            }

            setTimeout(() => this.finalizarIntento(), 1200);
        }
    }

    finalizarIntento() {
        const card1 = this.cartasDOM[this.idBoton1];
        const card2 = this.cartasDOM[this.idBoton2];

        if (this.esPareja && this.bloqueoTablero) {
            card1.classList.remove("revealed");
            card2.classList.remove("revealed");
            card1.classList.add("matched");
            card2.classList.add("matched");
        } else {
            card1.classList.remove("revealed");
            card2.classList.remove("revealed");
        }

        this.intentos++;
        this.contadorIntentos.textContent = this.intentos;

        if (this.juego.compruebaFin()) {
            clearInterval(this.intervaloTiempo);
            if (this.audioMusica) this.audioMusica.pause();
            this.reproducirSonido(this.audioVictoria);

            this.victoriaTiempo.textContent = this.segundos;
            this.victoriaIntentos.textContent = this.intentos;

            const esRecord = this.guardarRecordSiMejor(this.intentos, this.segundos);
            if (esRecord) {
                this.nuevoRecordMsg.classList.remove("hidden");
            } else {
                this.nuevoRecordMsg.classList.add("hidden");
            }

            this.confetti.start();

            setTimeout(() => {
                this.modalVictoria.classList.remove("hidden");
            }, 400);
        }

        this.primerBotonPulsado = false;
        this.segundoBotonPulsado = false;
        this.bloqueoTablero = false;
    }

    salir() {
        if (this.audioMusica) this.audioMusica.pause();
        this.reproducirSonido(this.audioByebye);
        this.modalDespedida.classList.remove("hidden");
    }
}

document.addEventListener("DOMContentLoaded", () => {
    new MemoriaControllerWeb();
});
