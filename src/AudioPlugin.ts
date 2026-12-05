import { AudioAnalyser } from '#analyser/index';
import { Plugin } from '@igrajs/core/internal/types/plugins/index';
import { AudioAnalysisOptions, AudioAnalysisPluginOptionsPaths } from './AudioPlugin.options.js';
import { AudioResource, AudioResourceInstance } from '@igrajs/core/resources/audio/index';
import { SketchContext } from '@igrajs/core';
import { SketchPaths } from '@igrajs/core/types/sketch/SketchPaths.js';
import { toObject } from '@igrajs/core/array.js';
import _ from 'lodash';

export class AudioPlugin extends Plugin<AudioAnalyser, AudioAnalysisOptions> {
  name = 'audio';
  resourceType = AudioResource;

  defaults = AudioAnalysisOptions;

  paths: SketchPaths<AudioAnalysisOptions> = {
    ..._.cloneDeep(AudioAnalysisPluginOptionsPaths),
    breaking: '*',
  };

  async init(context: SketchContext) {
    this.paths.bindings.resource.options = toObject(
      context.runtime.getResourceNames(AudioResource),
    );
  }

  async createInstance(context: SketchContext) {
    const audio = context.runtime.getResourceInstance<AudioResourceInstance>(
      AudioResource,
      this.options.resource,
    );

    return this.createAudioAnalyser(audio, this.options);
  }

  async createAudioAnalyser(audio: AudioResourceInstance, options: AudioAnalysisOptions) {
    const { mapping } = options;

    const analyser = new AudioAnalyser(audio, options, mapping);

    await analyser.init();

    return analyser;
  }
}
