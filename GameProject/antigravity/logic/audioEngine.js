/**
 * 🎵 Sistema de Áudio e Efeitos Sonoros
 * Folclore RPG - Audio Engine
 */

class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.masterGain = null;
        this.isMuted = false;
        this.soundSettings = {
            masterVolume: 0.7,
            sfxVolume: 0.8,
            musicVolume: 0.6,
            ambienceVolume: 0.5
        };

        this.initialize();
    }

    initialize() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.masterGain = this.audioContext.createGain();
            this.masterGain.gain.value = this.soundSettings.masterVolume;
            this.masterGain.connect(this.audioContext.destination);
        } catch (e) {
            console.warn('AudioContext não disponível:', e);
        }
    }

    // Efeitos de som sintetizados (sem arquivo de áudio necessário)
    playSoundEffect(type, duration = 0.3) {
        if (!this.audioContext || this.isMuted) return;

        const now = this.audioContext.currentTime;
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.connect(gain);
        gain.connect(this.masterGain);

        // Diferentes frequências para diferentes sons
        const sounds = {
            'attack': { freq: 440, type: 'sine', duration: 0.1 },
            'hit': { freq: 220, type: 'sine', duration: 0.2 },
            'crit': { freq: 880, type: 'sine', duration: 0.3 },
            'heal': { freq: 600, type: 'sine', duration: 0.25 },
            'level-up': { freq: 800, type: 'sine', duration: 0.5 },
            'error': { freq: 100, type: 'square', duration: 0.2 },
            'success': { freq: 523, type: 'sine', duration: 0.3 },
            'click': { freq: 1000, type: 'sine', duration: 0.05 },
            'death': { freq: 50, type: 'square', duration: 0.8 },
            'victory': { freq: 700, type: 'sine', duration: 0.5 }
        };

        const sound = sounds[type] || sounds['click'];
        osc.type = sound.type;
        osc.frequency.value = sound.freq;

        // Envelope ADSR
        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + sound.duration);

        osc.start(now);
        osc.stop(now + sound.duration);
    }

    playMelody(notes, tempo = 500) {
        if (!this.audioContext || this.isMuted) return;

        const now = this.audioContext.currentTime;
        let time = now;

        notes.forEach((note, index) => {
            this.playNoteAtTime(note, time, this.noteToFreq(note));
            time += tempo / 1000;
        });
    }

    playNoteAtTime(noteStr, time, freq) {
        const osc = this.audioContext.createOscillator();
        const gain = this.audioContext.createGain();

        osc.connect(gain);
        gain.connect(this.masterGain);

        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.2, time);
        gain.gain.exponentialRampToValueAtTime(0.01, time + 0.4);

        osc.start(time);
        osc.stop(time + 0.4);
    }

    noteToFreq(note) {
        const notes = {
            'C4': 262, 'D4': 294, 'E4': 330, 'F4': 349, 'G4': 392, 'A4': 440, 'B4': 494,
            'C5': 523, 'D5': 587, 'E5': 659, 'F5': 698, 'G5': 784, 'A5': 880, 'B5': 988
        };
        return notes[note] || 440;
    }

    // Padrões de som pré-definidos
    playCombatHit() {
        this.playSoundEffect('hit');
        setTimeout(() => this.playSoundEffect('hit', 0.15), 50);
    }

    playCritical() {
        this.playSoundEffect('crit');
        this.playMelody(['E5', 'G5', 'E5']);
    }

    playLevelUp() {
        this.playMelody(['C5', 'E5', 'G5', 'C5', 'D5', 'E5', 'F5', 'G5']);
    }

    playVictory() {
        this.playMelody(['G5', 'G5', 'A5', 'B5', 'C5']);
    }

    playDefeat() {
        this.playMelody(['C5', 'B4', 'A4', 'G4', 'F4', 'E4']);
    }

    setMasterVolume(value) {
        this.soundSettings.masterVolume = Math.max(0, Math.min(1, value));
        if (this.masterGain) {
            this.masterGain.gain.value = this.soundSettings.masterVolume;
        }
    }

    toggleMute() {
        this.isMuted = !this.isMuted;
        if (this.masterGain) {
            this.masterGain.gain.value = this.isMuted ? 0 : this.soundSettings.masterVolume;
        }
        return this.isMuted;
    }
}

// Instância global
const audioEngine = new AudioEngine();

// Exportar para uso em outros arquivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = AudioEngine;
}
