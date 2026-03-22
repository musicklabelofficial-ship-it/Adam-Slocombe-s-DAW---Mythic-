import { Preset } from '../types/presets';

export const DEFAULT_PRESETS: Preset[] = [
  // MOTUFLOW
  {
    id: 'motu-1',
    name: 'Obsidian Stream',
    plugin: 'MOTUFLOW',
    category: 'Motion',
    glyph: '≋',
    params: { flowRate: 45, inertia: 20, turbulence: 65, gravity: 12 }
  },
  {
    id: 'motu-2',
    name: 'Void Surge',
    plugin: 'MOTUFLOW',
    category: 'Aggressive',
    glyph: '⚡',
    params: { flowRate: 85, inertia: 10, turbulence: 95, gravity: 40 }
  },
  // VOXCELIS
  {
    id: 'vox-1',
    name: 'Ancient Oracle',
    plugin: 'VOXCELIS',
    category: 'Ethereal',
    glyph: '𓁴',
    params: { formant: 2, precision: 90, bloom: 60, breath: 80 }
  },
  {
    id: 'vox-2',
    name: 'Crystalline Choir',
    plugin: 'VOXCELIS',
    category: 'Harmonic',
    glyph: '𓋹',
    params: { formant: -2, precision: 95, bloom: 85, breath: 40 }
  },
  // CHAOS SYNTH
  {
    id: 'chaos-1',
    name: 'Entropy Swarm',
    plugin: 'CHAOS_SYNTH',
    category: 'Generative',
    glyph: '🌀',
    params: { entropy: 90, probability: 80, jitter: 70, morph: 50 }
  },
  // SACRED SPACES
  {
    id: 'sacred-1',
    name: 'Void Chamber',
    plugin: 'SACRED_SPACES',
    category: 'Ritual',
    glyph: '𓋴',
    params: { decay: 12, size: 100, diffusion: 85, mix: 50 }
  },
  // MASTERING ORACLE
  {
    id: 'oracle-1',
    name: 'Final Judgment',
    plugin: 'MASTERING_ORACLE',
    category: 'Mastering',
    glyph: '𓁹',
    params: { loudness: -9, punch: 60, glue: 40, clarity: 75 }
  }
];
