// Web Audio API Retro Sound Effects Service
class AudioSynthService {
  private ctx: AudioContext | null = null;
  public isMuted: boolean = false;

  private initCtx() {
    if (this.isMuted) return null;
    if (!this.ctx) {
      // Create audio context on user interaction
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play a simple retro bleep/bloop
  private playTone(
    freq: number,
    type: OscillatorType,
    duration: number,
    volume: number,
    freqEnd?: number
  ) {
    if (this.isMuted) return;
    const context = this.initCtx();
    if (!context) return;

    const osc = context.createOscillator();
    const gainNode = context.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, context.currentTime);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(freqEnd, context.currentTime + duration);
    }

    gainNode.gain.setValueAtTime(volume, context.currentTime);
    // Exponential decay of volume
    gainNode.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + duration);

    osc.connect(gainNode);
    gainNode.connect(context.destination);

    osc.start(context.currentTime);
    osc.stop(context.currentTime + duration);
  }

  // Bleep for general clicks
  public playClick() {
    this.playTone(600, 'triangle', 0.05, 0.2, 150);
  }

  // Retro coin insertion sound
  public playCoin() {
    if (this.isMuted) return;
    const context = this.initCtx();
    if (!context) return;

    // Coin sound is typically a short note, then a higher note
    const now = context.currentTime;
    
    // Note 1 (B5, 988 Hz)
    const osc1 = context.createOscillator();
    const gain1 = context.createGain();
    osc1.type = 'square';
    osc1.frequency.setValueAtTime(988, now);
    gain1.gain.setValueAtTime(0.15, now);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
    osc1.connect(gain1);
    gain1.connect(context.destination);
    osc1.start(now);
    osc1.stop(now + 0.08);

    // Note 2 (E6, 1319 Hz) after 80ms
    setTimeout(() => {
      if (this.isMuted) return;
      const context2 = this.initCtx();
      if (!context2) return;
      const now2 = context2.currentTime;
      const osc2 = context2.createOscillator();
      const gain2 = context2.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(1319, now2);
      gain2.gain.setValueAtTime(0.15, now2);
      gain2.gain.exponentialRampToValueAtTime(0.0001, now2 + 0.25);
      osc2.connect(gain2);
      gain2.connect(context2.destination);
      osc2.start(now2);
      osc2.stop(now2 + 0.25);
    }, 80);
  }

  // Short bleep for game moves (e.g. Chess / Tic Tac Toe)
  public playMove() {
    this.playTone(300, 'square', 0.08, 0.1, 200);
  }

  // Falling tone for errors or invalid actions
  public playError() {
    this.playTone(150, 'sawtooth', 0.25, 0.15, 60);
  }

  // Retro Game Win Sound (Rising arpeggio)
  public playWin() {
    if (this.isMuted) return;
    const context = this.initCtx();
    if (!context) return;

    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // C4, E4, G4, C5, E5, G5, C6
    
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        if (this.isMuted) return;
        const ctx2 = this.initCtx();
        if (!ctx2) return;
        const t = ctx2.currentTime;
        const osc = ctx2.createOscillator();
        const gainNode = ctx2.createGain();
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, t);
        
        gainNode.gain.setValueAtTime(0.15, t);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
        
        osc.connect(gainNode);
        gainNode.connect(ctx2.destination);
        
        osc.start(t);
        osc.stop(t + 0.3);
      }, idx * 60);
    });
  }

  // Retro Level Up Sound
  public playLevelUp() {
    if (this.isMuted) return;
    const context = this.initCtx();
    if (!context) return;

    // C5, G5, C6
    const notes = [523.25, 783.99, 1046.50];
    
    notes.forEach((freq, idx) => {
      setTimeout(() => {
        if (this.isMuted) return;
        const ctx2 = this.initCtx();
        if (!ctx2) return;
        const t = ctx2.currentTime;
        
        const osc = ctx2.createOscillator();
        const gainNode = ctx2.createGain();
        
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, t);
        
        gainNode.gain.setValueAtTime(0.1, t);
        gainNode.gain.exponentialRampToValueAtTime(0.0001, t + 0.4);
        
        osc.connect(gainNode);
        gainNode.connect(ctx2.destination);
        
        osc.start(t);
        osc.stop(t + 0.4);
      }, idx * 100);
    });
  }

  // Descending sad block for losing
  public playLose() {
    this.playTone(220, 'sawtooth', 0.5, 0.15, 55);
  }
}

export const audioSynth = new AudioSynthService();
