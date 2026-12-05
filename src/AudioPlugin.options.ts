import { toObject } from '@igrajs/core/array.js';
import { AudioAnalyserOptions } from './analyser/index.js';
import { AudioMappingMode, AudioMappingOptions, AudioMappingStrategy } from './mapping/index.js';
import { d } from '@igrajs/core/defaults.js';
import { PluginOptions } from '@igrajs/core/internal/types/plugins/index.js';
import { SketchPaths } from '@igrajs/core/types/sketch/SketchPaths.js';

export type AudioAnalysisOptions = PluginOptions &
  AudioAnalyserOptions & {
    mapping?: AudioMappingOptions;
  };

export const AudioAnalysisOptions: AudioAnalysisOptions = {
  ...AudioAnalyserOptions,
  mapping: d(AudioMappingOptions),
};

export const AudioAnalysisPluginOptionsPaths: SketchPaths<AudioAnalysisOptions> = {
  bindings: {
    frequency: { label: 'Analyze frequency' },
    waveform: { label: 'Analyze waveform' },
    bpm: { label: 'Analyze BPM' },
    resource: {
      options: null,
    },
    binCount: {
      options: toObject([32, 64, 128, 256, 512, 1024, 2048, 4096, 8192]),
    },
    interval: {
      min: 0,
      max: 1000,
    },
    advanced: {
      volume: {
        algorithm: { options: toObject(['amplitude', 'average']) },
        threshold: { min: 0, max: 1, step: 0.01 },
      },
      smoothingTimeConstant: {
        min: 0,
        max: 1,
        step: 0.01,
      },
      decibel: {
        min: { min: -100, max: 0, step: 1 },
        max: { min: -100, max: 0, step: 1 },
      },
      frequency: {
        min: { min: 0, max: 20000, step: 10 },
        max: { min: 0, max: 20000, step: 10 },
      },
      onset: {
        sensitivity: { min: 0, max: 5, step: 0.1 },
        windowSize: { min: 1, max: 256, step: 1 },
        refractoryMs: { min: 0, max: 1000, step: 10 },
        minEnergy: { min: 0, max: 1, step: 0.01 },
      },
    },
    mapping: {
      mode: {
        options: toObject(AudioMappingMode),
      },
      strategy: {
        options: toObject(AudioMappingStrategy),
      },
    },
  },
};
