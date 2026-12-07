// An original, quiet four-chord sketch. All notes are synthesized locally.
export function createAmbientAudio() {
  const chords = [[48, 52, 55, 59], [45, 48, 52, 55], [41, 45, 48, 52], [43, 47, 50, 55]];
  const melody = [7, 2, 4, 0, 9, 4, 2, 7];
  let context, master, timer, enabled = false, disposed = false;
  let revision = 0, beat = 0, nextBeat = 0;
  const voices = new Set();
  const frequency = midi => 440 * 2 ** ((midi - 69) / 12);

  function getContext() {
    if (disposed) return null;
    if (!context) {
      const Audio = window.AudioContext ?? window.webkitAudioContext;
      if (!Audio) return null;
      context = new Audio();
      master = context.createGain();
      master.gain.value = 0;
      master.connect(context.destination);
    }
    return context;
  }

  function note(midi, at, duration, gain, type = 'sine') {
    const voice = context.createOscillator();
    const envelope = context.createGain();
    voice.type = type;
    voice.frequency.value = frequency(midi);
    envelope.gain.setValueAtTime(0, at);
    envelope.gain.linearRampToValueAtTime(gain, at + .18);
    envelope.gain.exponentialRampToValueAtTime(.0001, at + duration);
    voice.connect(envelope).connect(master);
    voices.add(voice);
    voice.onended = () => { voices.delete(voice); voice.disconnect(); envelope.disconnect(); };
    voice.start(at);
    voice.stop(at + duration + .03);
  }

  function schedule() {
    if (!enabled || disposed || document.hidden || context.state !== 'running') return;
    while (nextBeat < context.currentTime + .45) {
      const chord = chords[Math.floor(beat / 4) % chords.length];
      if (beat % 4 === 0) for (const midi of chord) note(midi, nextBeat, 7.7, .025);
      if (beat % 2 === 1) note(60 + melody[Math.floor(beat / 2) % melody.length], nextBeat, 2.4, .035, 'triangle');
      nextBeat += 2;
      beat += 1;
    }
    timer = setTimeout(schedule, 200);
  }

  function pause() {
    revision += 1;
    clearTimeout(timer);
    timer = null;
    if (!context) return;
    master.gain.cancelScheduledValues(context.currentTime);
    master.gain.setValueAtTime(0, context.currentTime);
    for (const voice of voices) { try { voice.stop(); } catch {} }
    voices.clear();
    if (context.state !== 'closed') void context.suspend().catch(() => {});
  }

  function setEnabled(value) {
    enabled = Boolean(value);
    pause();
    if (!enabled || disposed || document.hidden) return;
    try {
      if (!getContext()) return;
      const token = revision;
      void context.resume().then(() => {
        if (token !== revision || !enabled || disposed || document.hidden) return;
        master.gain.setValueAtTime(.32, context.currentTime);
        nextBeat = context.currentTime + .08;
        schedule();
      }).catch(() => {});
    } catch { /* Audio remains optional when the browser blocks it. */ }
  }

  const visibilityChanged = () => document.hidden ? pause() : setEnabled(enabled);
  document.addEventListener('visibilitychange', visibilityChanged);
  function dispose() {
    pause();
    disposed = true;
    document.removeEventListener('visibilitychange', visibilityChanged);
    if (context && context.state !== 'closed') void context.close().catch(() => {});
  }
  return { getContext, setEnabled, pause, dispose };
}
