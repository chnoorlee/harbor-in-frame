import { installReviewCapture } from './review-capture.js';
// Local review tooling. This module is loaded only by the DEV + ?review branch.
const PRESETS = [
  { id: 'pier-start', label: '碼頭起點 · 0 封', location: [-8.6, -17.6], step: 0 },
  { id: 'pier-neighbour', label: '周伯附近 · 0 封', location: [2.744322047885397, -12.022907746472661], step: 0 },
  { id: 'pier-safe-approach', label: '新增樣本 · 周伯南側安全入口', location: [2.609183273044691, -18.944022948523674], step: 0 },
  { id: 'tram-entrance', label: '電車街入口 · 1 封', location: [22, -33], step: 1 },
  { id: 'tram-safe-approach', label: '新增樣本 · 電車站南側安全入口', location: [21.99110819994345, -23.945192601370945], step: 1 },
  { id: 'boc-corner', label: '中銀轉角 · 遮擋案例', location: [14, -23.5], step: 1 },
];

export function installBaselineReview({ getState, applyPreset, setReview }) {
  const panel = document.createElement('details');
  panel.id = 'baseline-review';
  panel.open = true;
  panel.style.cssText = 'position:fixed;z-index:20;left:8px;top:8px;width:min(420px,calc(100vw - 16px));color:#eef5ef;background:#203c3eea;padding:8px;font:12px/1.4 monospace;border-radius:4px;max-height:85vh;overflow:auto';
  const title = document.createElement('summary');
  title.textContent = '基線採集 · DEV · 獨立測試存檔';
  const note = document.createElement('p');
  note.textContent = '預設只建立取景條件，不代表已走完路線或完成任務。收起後正常遊玩；F8 可在對話中記錄機位，關閉對話後展開查看。';
  const presets = document.createElement('div');
  let currentPreset = 'existing-review-save';
  for (const preset of PRESETS) {
    const button = document.createElement('button');
    button.type = 'button';
    button.style.cssText = 'margin:3px;padding:7px;min-height:36px';
    button.textContent = preset.label;
    button.addEventListener('click', () => { currentPreset = preset.id; applyPreset(preset); });
    presets.append(button);
  }
  const record = document.createElement('button');
  record.type = 'button';
  record.textContent = '記錄目前機位';
  record.style.cssText = 'margin:3px;padding:7px;min-height:36px';
  const output = document.createElement('pre');
  output.id = 'baseline-metadata';
  output.style.cssText = 'white-space:pre-wrap;overflow-wrap:anywhere;font:10px/1.3 monospace;max-height:45vh;overflow:auto';
  let frame;
  const capture = () => {
    output.textContent = JSON.stringify({ capturedAt: new Date().toISOString(), preset: currentPreset,
      state: getState(), ...frame }, null, 2);
  };
  record.addEventListener('click', capture);
  window.addEventListener('keydown', event => {
    if (event.code !== 'F8' || event.repeat) return;
    event.preventDefault();
    capture();
  });
  panel.append(title, note, presets, record, output);
  document.body.append(panel);
  const captureTools = installReviewCapture({panel,canvas:document.getElementById('world'),setReview,getState});
  return { update(value) { frame = value; captureTools.update(value); } };
}
