(() => {
  const button = document.getElementById('music');
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) {
    button.hidden = true;
    return;
  }

  // Eight bars of a tiny waltz. Each bar has a bass, a fifth and six melody beats.
  const score = [
    [48,55, 76, 0,79, 84, 0, 0],
    [43,50, 83, 0,79, 74, 0, 0],
    [45,52, 76, 0,72, 76,79,81],
    [41,48, 79, 0, 0, 77, 0, 0],
    [48,55, 76, 0,79, 84, 0,86],
    [45,52, 88, 0,84, 81, 0, 0],
    [43,50, 79, 0,76, 74, 0,71],
    [48,55, 72, 0, 0,  0, 0, 0]
  ];
  let context, volume, timer, sleep, next, beat = 0, enabled = false;

  function bell(note, time, level, decay) {
    const hz = 440 * 2 ** ((note - 69) / 12);
    for (const ratio of [1, 2.005, 3.97]) {
      const tone = context.createOscillator();
      const envelope = context.createGain();
      const end = time + decay / ratio;
      tone.frequency.value = hz * ratio;
      envelope.gain.setValueAtTime(0, time);
      envelope.gain.linearRampToValueAtTime(level / (ratio ** 2.7), time + .012);
      envelope.gain.exponentialRampToValueAtTime(.00001, end);
      tone.connect(envelope).connect(volume);
      tone.start(time);
      tone.stop(end);
    }
  }

  function schedule() {
    next = Math.max(next, context.currentTime);
    while (next < context.currentTime + .16) {
      const bar = score[Math.floor(beat / 6)];
      const i = beat % 6;
      if (i % 3 === 0) bell(bar[i / 3], next, .05, 2.8);
      if (bar[i + 2]) bell(bar[i + 2], next, i ? .065 : .08, 2.2);
      beat = (beat + 1) % (6 * score.length);
      next += .305;
    }
  }

  function update() {
    if (!context) return;
    clearInterval(timer);
    clearTimeout(sleep);
    const playing = enabled && !document.hidden;
    volume.gain.setTargetAtTime(playing ? .65 : 0, context.currentTime, .025);
    if (playing) {
      context.resume().catch(() => { enabled = false; update(); });
      schedule();
      timer = setInterval(schedule, 85);
    } else {
      sleep = setTimeout(() => context.suspend(), 170);
    }
    button.setAttribute('aria-pressed', String(enabled));
    button.setAttribute('aria-label', enabled ? 'Pause music' : 'Play music');
  }

  button.addEventListener('click', () => {
    if (!context) {
      context = new Context();
      volume = context.createGain();
      volume.gain.value = 0;
      volume.connect(context.destination);
      next = context.currentTime + .03;
    }
    enabled = !enabled;
    update();
  });
  document.addEventListener('visibilitychange', update);
  window.chime = (index = 0) => {
    if (!enabled || document.hidden) return;
    const keys = [72, 76, 79, 84, 88, 91, 96];
    const first = Math.min(4, Math.max(0, index | 0));
    keys.slice(first, first + 3).forEach((n, i) => {
      bell(n, context.currentTime + .1 * i, .055, 1.5);
    });
  };
})();
