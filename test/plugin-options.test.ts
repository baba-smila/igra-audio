import { describe, expect, it } from 'vitest';
import { SketchPaths } from '@igrajs/core/types/sketch/SketchPaths.js';
import { AudioAnalysisPluginOptionsPaths } from '../src/AudioPlugin.options.js';

describe('audio control bindings', () => {
  it('exposes algorithm choices and meaningful numeric ranges at their actual paths', () => {
    const paths = new SketchPaths(AudioAnalysisPluginOptionsPaths);
    expect(paths.getPathBindingParams('frequency').label).toBe('Analyze frequency');
    expect(paths.getPathBindingParams('waveform').label).toBe('Analyze waveform');
    expect(paths.getPathBindingParams('bpm').label).toBe('Analyze BPM');
    expect(paths.getPathBindingParams('advanced.volume.algorithm').options).toEqual({
      amplitude: 'amplitude',
      average: 'average',
    });
    expect(paths.getPathBindingParams('advanced.volume.threshold')).toMatchObject({
      min: 0,
      max: 1,
      step: 0.01,
    });
    expect(paths.getPathBindingParams('advanced.frequency.max')).toMatchObject({
      min: 0,
      max: 20000,
    });
    expect(paths.getPathBindingParams('advanced.onset.windowSize')).toMatchObject({
      min: 1,
      max: 256,
      step: 1,
    });
  });
});
