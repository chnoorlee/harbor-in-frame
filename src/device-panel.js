import { RADIO_CHANNELS, createDeviceSession } from './delivery-devices.js';

/** Accessible controls operate the same scene device on touch, mouse and keyboard. */
export function createDevicePanel({ id, progress, onProgress, onEffect, onConfirm, onExit }) {
  const session = createDeviceSession({ id, progress });
  const element = document.createElement('div');
  element.className = 'device-controls';
  const clue = document.createElement('p');
  clue.className = 'device-clue';
  clue.textContent = id === 'pier' ? '周伯指了指機旁的小牌：「刻度 2，船務台。」' : '舊車票上畫着兩個短記號，後面留了一小段空白。';
  const status = document.createElement('p');
  status.className = 'device-status';
  status.setAttribute('role', 'status');
  status.setAttribute('aria-live', 'polite');
  const meter = document.createElement('progress');
  meter.max = 1;
  meter.setAttribute('aria-label', id === 'pier' ? '訊號接通' : '車鈴餘音');
  const controls = document.createElement('div');
  controls.className = 'device-inputs';
  const makeButton = (label, action, css = 'quiet') => {
    const node = document.createElement('button');
    node.type = 'button'; node.textContent = label; node.className = css;
    node.addEventListener('click', action);
    return node;
  };
  let dial, channel, strike, marks;
  if (id === 'pier') {
    channel = document.createElement('output');
    channel.id = 'radio-channel';
    dial = document.createElement('input');
    dial.type = 'range'; dial.min = '0'; dial.max = '4'; dial.step = '1';
    dial.setAttribute('aria-label', '對講機頻道');
    dial.setAttribute('aria-describedby', 'radio-channel');
    const tune = value => {
      if (session.tune(value)) { onEffect('tune'); render(); }
    };
    dial.addEventListener('input', () => tune(Number(dial.value)));
    controls.append(makeButton('上一格', () => tune(Math.max(0, session.snapshot.channel - 1))), dial,
      makeButton('下一格', () => tune(Math.min(4, session.snapshot.channel + 1))));
    element.append(clue, channel, controls);
  } else {
    strike = makeButton('輕敲車鈴', () => {
      if (session.strike()) { onEffect('strike'); render(); }
    }, 'primary device-strike');
    marks = document.createElement('div');
    marks.className = 'bell-marks';
    marks.setAttribute('aria-hidden', 'true');
    const assist = document.createElement('label');
    assist.className = 'device-assist';
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('change', () => { session.setAssisted(checkbox.checked); render(); });
    assist.append(checkbox, document.createTextNode('慢慢來 · 兩次敲擊之間不限時'));
    controls.append(strike);
    element.append(clue, controls, marks, assist);
  }
  element.append(meter, status);
  const confirm = makeButton(id === 'pier' ? '把回音帶給周伯' : '把晚安交給阿澄', () => {
    if (session.snapshot.canConfirm) onConfirm(session.progress);
  }, 'primary');
  const retry = makeButton('重新試試', () => { session.retry(); render(); });
  const exit = makeButton('先放下', onExit);
  let saved = '';
  let previousPhase = progress.phase;
  function render() {
    const view = session.snapshot;
    if (status.textContent !== view.feedback) status.textContent = view.feedback;
    if (dial) {
      for (const control of controls.children) control.disabled = view.canConfirm;
      dial.value = String(view.channel);
      dial.setAttribute('aria-valuetext', `${view.channel} · ${RADIO_CHANNELS[view.channel].label}`);
      channel.textContent = `${view.channel} · ${RADIO_CHANNELS[view.channel].label}`;
      meter.value = view.tuningProgress;
    } else {
      strike.disabled = view.canConfirm;
      marks.textContent = view.canConfirm ? '●  ●  —' : `${view.hits > 0 ? '●' : '○'}  ${view.hits > 1 ? '●' : '○'}  ${view.waiting ? '…' : ''}`;
      meter.value = view.waitProgress;
    }
    confirm.disabled = !view.canConfirm;
    retry.hidden = view.canConfirm;
    const value = JSON.stringify(session.progress);
    if (value !== saved) { saved = value; onProgress(session.progress); }
    if (view.phase === 'ready' && previousPhase !== 'ready') onEffect('receive');
    previousPhase = view.phase;
  }
  render();
  return { content: element, actions: [confirm, retry, exit],
    focus() { (dial ?? strike).focus({ preventScroll: true }); },
    tick(delta, active) { if (session.tick(delta, { active })) render(); } };
}
