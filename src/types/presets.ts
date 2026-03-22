export interface Preset {
  id: string;
  name: string;
  plugin: 'MOTUFLOW' | 'VOXCELIS' | 'CHAOS_SYNTH' | 'SACRED_SPACES' | 'MASTERING_ORACLE';
  category: string;
  params: Record<string, any>;
  isCustom?: boolean;
  glyph?: string;
}

export type PluginType = Preset['plugin'];
