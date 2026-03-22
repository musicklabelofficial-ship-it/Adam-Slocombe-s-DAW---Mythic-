import { useState, useEffect } from 'react';

class AudioEngine {
  private ctx: AudioContext | null = null;
  private oscillator: OscillatorNode | null = null;
  private gainNode: GainNode | null = null;

  init() {
    if (this.ctx) return;
    this.ctx = new AudioContext();
    this.gainNode = this.ctx.createGain();
    this.gainNode.gain.value = 0;
    this.gainNode.connect(this.ctx.destination);
  }

  startChaos() {
    if (!this.ctx || !this.gainNode) return;
    this.oscillator = this.ctx.createOscillator();
    this.oscillator.type = 'sawtooth';
    this.oscillator.frequency.setValueAtTime(440, this.ctx.currentTime);
    this.oscillator.connect(this.gainNode);
    this.oscillator.start();
    this.gainNode.gain.setTargetAtTime(0.1, this.ctx.currentTime, 0.1);
  }

  stopChaos() {
    if (this.gainNode && this.ctx) {
      this.gainNode.gain.setTargetAtTime(0, this.ctx.currentTime, 0.1);
      setTimeout(() => {
        this.oscillator?.stop();
        this.oscillator?.disconnect();
      }, 200);
    }
  }

  updateFrequency(freq: number) {
    if (this.oscillator && this.ctx) {
      this.oscillator.frequency.setTargetAtTime(freq, this.ctx.currentTime, 0.1);
    }
  }
}

export const engine = new AudioEngine();
