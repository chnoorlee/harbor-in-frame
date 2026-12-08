/** The first two delivery devices. No clocks, DOM, audio, or quest advancement. */
export const RADIO_CORRECT_CHANNEL = 2;
export const DEVICE_TIMING = Object.freeze({ tune: 0.8, bellGap: 3, bellRest: 1 });
export const RADIO_CHANNELS = Object.freeze([
  { id: 'weather', label: '天氣台', noise: '沙沙……海面吹東風，能見度良好。' },
  { id: 'neighbours', label: '街坊廣播', noise: '滋……街坊點唱，下首是今晚的晚安曲。' },
  { id: 'ferry', label: '船務台', noise: '沙沙……正在接通船務台。', response: '船務台收到。最後一班渡輪，替你留一個位。' },
  { id: 'tram', label: '電車台', noise: '滋滋……電車沿線，一切如常。' },
  { id: 'test', label: '測試訊號', noise: '沙沙……嘟……沙沙……' },
].map(Object.freeze));

const DEVICE_STEP = Object.freeze({ pier: 0, tram: 1 });
const own = (value, key) => value !== null && typeof value === 'object' && !Array.isArray(value)
  && Object.hasOwn(value, key) ? value[key] : undefined;
const validStep = (step) => Number.isSafeInteger(step) && step >= 0 && step <= 6;
const validChannel = (channel) => Number.isInteger(channel) && channel >= 0 && channel < RADIO_CHANNELS.length;
const validId = (id) => Object.hasOwn(DEVICE_STEP, id);

function normalizeEntry(raw, id, phaseOverride) {
  const savedPhase = own(raw, 'phase');
  let phase = phaseOverride ?? (['sealed', 'active', 'ready'].includes(savedPhase)
    ? savedPhase : savedPhase === 'complete' ? 'active' : 'sealed');
  let channel = validChannel(own(raw, 'channel')) ? raw.channel : 0;
  if (phase === 'sealed') channel = 0;
  if (id === 'pier' && phase === 'ready' && channel !== RADIO_CORRECT_CHANNEL) phase = 'active';
  return id === 'pier' ? { phase, channel } : { phase };
}

/** Global step is authoritative; old saves require no device fields. */
export function normalizeDeviceProgress(raw, step) {
  const currentStep = validStep(step) ? step : 0;
  return Object.fromEntries(Object.entries(DEVICE_STEP).map(([id, index]) => {
    const entry = own(raw, id);
    const phase = currentStep > index ? 'complete'
      : currentStep < index || !entry ? 'sealed' : undefined;
    return [id, normalizeEntry(entry, id, phase)];
  }));
}

/** Merge normalized same-run saves at their already-selected maximum quest step. */
export function mergeDeviceProgress(local, remote, step) {
  const left = normalizeDeviceProgress(local, step);
  const right = normalizeDeviceProgress(remote, step);
  const rank = { sealed: 0, active: 1, ready: 2, complete: 3 };
  return Object.fromEntries(Object.keys(DEVICE_STEP).map((id) => [
    id, rank[right[id].phase] > rank[left[id].phase] ? right[id] : left[id],
  ]));
}

/** Unlock only the current delivery. Returns a fresh, normalized aggregate. */
export function beginDevice(progress, id, step) {
  const next = normalizeDeviceProgress(progress, step);
  if (validId(id) && validStep(step) && DEVICE_STEP[id] === step && next[id].phase === 'sealed') {
    next[id].phase = 'active';
  }
  return next;
}

/** Caller must additionally match its current save/run token before advancing step. */
export function canCompleteDevice(id, step, phase) {
  return validId(id) && validStep(step) && DEVICE_STEP[id] === step && phase === 'ready';
}

/** Reject callbacks from an old run or a task already completed in another tab. */
export function canAcceptDeviceCompletion(current, saved, id, phase) {
  return typeof current?.run === 'string' && saved?.run === current.run
    && validStep(saved.step) && saved.step <= current.step
    && canCompleteDevice(id, current.step, phase);
}

/**
 * progress is ONE device entry, e.g. progress.pier. Create a fresh session when
 * reopening a device: channel/earned readiness survive, unfinished timings do not.
 * tick receives foreground simulation time only. Pass active:false while hidden;
 * discard the hidden interval rather than feeding it into the next foreground tick.
 */
export function createDeviceSession({ id, progress, assisted = false } = {}) {
  if (!validId(id)) throw new TypeError('Unknown delivery device');
  const savedPhase = own(progress, 'phase');
  const entry = normalizeEntry(progress, id,
    savedPhase === 'complete' ? 'complete' : !progress ? 'sealed' : undefined);
  let { phase } = entry;
  let channel = entry.channel ?? 0;
  let help = assisted === true;
  let tuneTime = 0;
  let hits = 0;
  let gapTime = 0;
  let restTime = 0;
  let status = phase === 'ready' ? 'ready' : 'idle';
  let feedback = '';

  function message() {
    if (phase === 'sealed') return '先和街坊聊聊，再試試這件小機器。';
    if (phase === 'complete') return '這一站的心意已經送到。';
    if (phase === 'ready') return id === 'pier' ? RADIO_CHANNELS[channel].response : '叮、叮——餘音輕輕落下，這就是熟悉的晚安。';
    if (feedback) return feedback;
    return id === 'pier' ? RADIO_CHANNELS[channel].noise : '輕敲兩下，然後讓餘音自然落下。';
  }

  function resetBell(isRetry = false) {
    hits = 0;
    gapTime = 0;
    restTime = 0;
    status = isRetry ? 'retry' : 'idle';
    feedback = isRetry ? '沒關係，再輕敲兩下，讓餘音慢慢落下。' : '';
  }

  const session = {
    get progress() {
      return id === 'pier' ? { phase, channel } : { phase };
    },
    get snapshot() {
      return Object.freeze({
        id, phase, channel: id === 'pier' ? channel : null, hits,
        waiting: id === 'tram' && phase === 'active' && hits === 2,
        status, feedback: message(), assisted: help, canConfirm: phase === 'ready',
        tuningProgress: id === 'pier' && channel === RADIO_CORRECT_CHANNEL
          ? (phase === 'ready' ? 1 : Math.min(1, tuneTime / DEVICE_TIMING.tune)) : 0,
        waitProgress: id === 'tram' ? (phase === 'ready' ? 1 : Math.min(1, restTime / DEVICE_TIMING.bellRest)) : 0,
      });
    },
    tune(nextChannel) {
      if (id !== 'pier' || !['active', 'ready'].includes(phase) || !validChannel(nextChannel) || channel === nextChannel) return false;
      channel = nextChannel;
      phase = 'active';
      tuneTime = 0;
      status = channel === RADIO_CORRECT_CHANNEL ? 'tuning' : 'noise';
      feedback = '';
      return true;
    },
    strike() {
      if (id !== 'tram' || phase !== 'active') return false;
      if (hits === 2) {
        resetBell(true);
        return true;
      }
      hits += 1;
      if (hits === 1) {
        gapTime = 0;
        status = 'first';
        feedback = '叮——再輕輕敲一下。';
      } else {
        restTime = 0;
        status = 'waiting';
        feedback = '叮、叮——讓餘音自然落下。';
      }
      return true;
    },
    tick(deltaSeconds, { active = true } = {}) {
      if (active !== true || phase !== 'active' || !Number.isFinite(deltaSeconds) || deltaSeconds <= 0) return false;
      if (id === 'pier') {
        if (channel !== RADIO_CORRECT_CHANNEL) return false;
        tuneTime = Math.min(DEVICE_TIMING.tune, tuneTime + deltaSeconds);
        status = 'tuning';
        if (tuneTime + 1e-9 >= DEVICE_TIMING.tune) {
          phase = 'ready';
          status = 'ready';
        }
        return true;
      }
      if (hits === 1) {
        gapTime = Math.min(DEVICE_TIMING.bellGap + 1, gapTime + deltaSeconds);
        if (!help && gapTime > DEVICE_TIMING.bellGap + 1e-9) resetBell(true);
        return true;
      }
      if (hits === 2) {
        restTime = Math.min(DEVICE_TIMING.bellRest, restTime + deltaSeconds);
        if (restTime + 1e-9 >= DEVICE_TIMING.bellRest) {
          phase = 'ready';
          status = 'ready';
          feedback = '';
        }
        return true;
      }
      return false;
    },
    retry() {
      if (phase !== 'active') return false;
      if (id === 'tram') resetBell();
      else {
        tuneTime = 0;
        feedback = '';
        status = channel === RADIO_CORRECT_CHANNEL ? 'tuning' : 'noise';
      }
      return true;
    },
    setAssisted(enabled) {
      help = enabled === true;
      if (id === 'tram' && phase === 'active' && hits === 1 && !help && gapTime > DEVICE_TIMING.bellGap + 1e-9) resetBell(true);
      return help;
    },
  };
  return Object.freeze(session);
}
