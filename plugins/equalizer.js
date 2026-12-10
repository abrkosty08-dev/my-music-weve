(() => {
  const state = {
    audio: null,
    context: null,
    source: null,
    low: null,
    mid: null,
    high: null
  };

  function prepareAudioGraph(audio) {
    if (state.source) {
      connectEqualizer();
      return;
    }

    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      throw new Error('Этот браузер не поддерживает Web Audio API.');
    }

    const context = new AudioContextClass();
    const source = context.createMediaElementSource(audio);

    const low = context.createBiquadFilter();
    low.type = 'lowshelf';
    low.frequency.value = 250;

    const mid = context.createBiquadFilter();
    mid.type = 'peaking';
    mid.frequency.value = 1000;
    mid.Q.value = 0.9;

    const high = context.createBiquadFilter();
    high.type = 'highshelf';
    high.frequency.value = 4000;

    state.audio = audio;
    state.context = context;
    state.source = source;
    state.low = low;
    state.mid = mid;
    state.high = high;

    connectEqualizer();
  }

  function connectEqualizer() {
    if (!state.source) return;
    state.source.disconnect();
    state.source.connect(state.low);
    state.low.connect(state.mid);
    state.mid.connect(state.high);
    state.high.connect(state.context.destination);
  }

  function bypassEqualizer() {
    if (!state.source || !state.context) return;
    state.source.disconnect();
    state.source.connect(state.context.destination);
  }

  function openEqualizer(api, setupError) {
    const dialog = api.openDialog({
      title: 'Эквалайзер',
      subtitle: 'Настрой звучание под себя'
    });

    if (setupError) {
      const error = document.createElement('p');
      error.className = 'plugin-dialog-message';
      error.textContent = setupError;
      dialog.body.append(error);
      return;
    }

    const resumeAudio = () => {
      if (state.context && state.context.state === 'suspended') {
        state.context.resume().catch(() => {});
      }
    };
    resumeAudio();

    const bands = [
      { key: 'low', label: 'Низкие частоты', hint: 'Бас', filter: state.low },
      { key: 'mid', label: 'Средние частоты', hint: 'Вокал', filter: state.mid },
      { key: 'high', label: 'Высокие частоты', hint: 'Детали', filter: state.high }
    ];

    bands.forEach((band) => {
      const row = document.createElement('label');
      row.className = 'plugin-eq-row';

      const top = document.createElement('span');
      top.className = 'plugin-eq-top';

      const name = document.createElement('span');
      name.className = 'plugin-eq-name';
      name.textContent = band.label;

      const value = document.createElement('span');
      value.className = 'plugin-eq-value';
      value.textContent = '0 dB';

      top.append(name, value);

      const slider = document.createElement('input');
      slider.className = 'plugin-eq-slider';
      slider.type = 'range';
      slider.min = '-12';
      slider.max = '12';
      slider.step = '1';
      slider.value = '0';
      slider.setAttribute('aria-label', band.label);

      slider.addEventListener('input', () => {
        band.filter.gain.value = Number(slider.value);
        value.textContent = `${slider.value > 0 ? '+' : ''}${slider.value} dB`;
        resumeAudio();
      });

      row.append(top, slider);
      dialog.body.append(row);
    });

    const reset = document.createElement('button');
    reset.className = 'plugin-eq-reset';
    reset.type = 'button';
    reset.textContent = 'Сбросить настройки';
    reset.addEventListener('click', () => {
      bands.forEach((band) => {
        band.filter.gain.value = 0;
      });
      dialog.body.querySelectorAll('.plugin-eq-slider').forEach((slider) => {
        slider.value = '0';
      });
      dialog.body.querySelectorAll('.plugin-eq-value').forEach((value) => {
        value.textContent = '0 dB';
      });
      resumeAudio();
    });

    dialog.body.append(reset);
  }

  window.MusicWavePluginAPI.register({
    id: 'equalizer',

    activate(api) {
      let setupError = '';

      try {
        prepareAudioGraph(api.getAudioElement());
      } catch (error) {
        setupError = error instanceof Error ? error.message : 'Не удалось включить эквалайзер.';
      }

      const audio = api.getAudioElement();
      const resumeOnPlay = () => {
        if (state.context && state.context.state === 'suspended') {
          state.context.resume().catch(() => {});
        }
      };

      if (!setupError) {
        audio.addEventListener('play', resumeOnPlay);
      }

      const removeAction = api.registerAction('open', () => {
        openEqualizer(api, setupError);
      });

      return () => {
        removeAction();
        audio.removeEventListener('play', resumeOnPlay);
        if (!setupError) bypassEqualizer();
      };
    }
  });
})();
