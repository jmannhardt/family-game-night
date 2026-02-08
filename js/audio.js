// audio.js — Retro sound effects via Web Audio API
const Audio = (() => {
    let ctx = null;

    function getCtx() {
        if (!ctx) {
            ctx = new (window.AudioContext || window.webkitAudioContext)();
        }
        return ctx;
    }

    function playTone(freq, duration, type = 'square', volume = 0.15, delay = 0) {
        const c = getCtx();
        const osc = c.createOscillator();
        const gain = c.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(volume, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        osc.connect(gain);
        gain.connect(c.destination);
        osc.start(c.currentTime + delay);
        osc.stop(c.currentTime + delay + duration);
    }

    function playNoise(duration, volume = 0.1, delay = 0) {
        const c = getCtx();
        const bufferSize = c.sampleRate * duration;
        const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = c.createBufferSource();
        noise.buffer = buffer;
        const gain = c.createGain();
        gain.gain.setValueAtTime(volume, c.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + delay + duration);
        noise.connect(gain);
        gain.connect(c.destination);
        noise.start(c.currentTime + delay);
    }

    return {
        init() {
            getCtx();
        },

        jump() {
            playTone(200, 0.15, 'square', 0.12);
            playTone(400, 0.1, 'square', 0.12, 0.05);
            playTone(600, 0.08, 'square', 0.08, 0.1);
        },

        fireball() {
            playTone(800, 0.08, 'sawtooth', 0.1);
            playTone(600, 0.08, 'sawtooth', 0.08, 0.04);
            playTone(400, 0.12, 'sawtooth', 0.06, 0.08);
            playNoise(0.05, 0.06, 0.02);
        },

        collect() {
            playTone(523, 0.08, 'square', 0.12);
            playTone(659, 0.08, 'square', 0.12, 0.08);
            playTone(784, 0.12, 'square', 0.15, 0.16);
        },

        hit() {
            playTone(200, 0.2, 'sawtooth', 0.15);
            playTone(100, 0.3, 'sawtooth', 0.1, 0.1);
            playNoise(0.15, 0.08);
        },

        enemyDeath() {
            playTone(400, 0.06, 'square', 0.1);
            playTone(300, 0.06, 'square', 0.08, 0.05);
            playTone(200, 0.08, 'square', 0.06, 0.1);
            playTone(100, 0.12, 'square', 0.04, 0.15);
        },

        bossHit() {
            playTone(150, 0.15, 'sawtooth', 0.15);
            playTone(120, 0.2, 'sawtooth', 0.12, 0.1);
            playNoise(0.1, 0.1);
        },

        gameOver() {
            const notes = [392, 349, 330, 294, 262];
            notes.forEach((n, i) => {
                playTone(n, 0.3, 'square', 0.12, i * 0.25);
            });
            playTone(131, 0.8, 'triangle', 0.1, notes.length * 0.25);
        },

        win() {
            const notes = [262, 330, 392, 523, 392, 523, 659, 784];
            notes.forEach((n, i) => {
                playTone(n, 0.15, 'square', 0.12, i * 0.12);
            });
            playTone(784, 0.6, 'triangle', 0.1, notes.length * 0.12);
        },

        levelComplete() {
            const notes = [392, 440, 494, 523, 587, 659];
            notes.forEach((n, i) => {
                playTone(n, 0.12, 'square', 0.1, i * 0.1);
            });
        },

        secretFound() {
            const notes = [262, 330, 392, 523, 659, 784, 1047];
            notes.forEach((n, i) => {
                playTone(n, 0.1, 'triangle', 0.12, i * 0.08);
            });
            playNoise(0.05, 0.04, 0.5);
        },

        menuSelect() {
            playTone(440, 0.08, 'square', 0.08);
        }
    };
})();
