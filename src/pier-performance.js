const IDS = ['pier', 'tram', 'blue', 'market', 'peak', 'lighthouse'];
const LENGTHS = { notice: .65, retrieve: .9, unfold: .8, read: 1.8, putaway: .55, collect: .65, offer: 1.25, receive: .55, stow: .6 };

/** A single source of truth for the six physical letters. No quest rewards here. */
export function createPierPerformance() {
  let run = null, accepted = false, phase = 'idle', elapsed = 0, page = 0, revision = 0;
  let owners = {}, delivered = new Set();
  let settled = null;
  const resetOwners = () => { owners = Object.fromEntries(IDS.map(id => [id, id === 'pier' ? 'tray' : delivered.has(id) ? 'recipient-'+id : accepted ? 'bag' : 'bundle-tray'])); };
  resetOwners();
  function settle(result) { const callback = settled; settled = null; callback?.(result); }
  function finishHandoff() {
    accepted = true;
    for (const id of IDS.slice(1)) owners[id] = 'bag';
    owners.pier = 'tray'; phase = 'idle'; elapsed = 0; revision++;
    settle(true);
  }
  function cancel() {
    phase = 'idle'; elapsed = 0; resetOwners(); revision++; settle(false);
  }
  return {
    sync(next) {
      delivered = new Set(next.completed ?? []);
      if (next.run !== run) { cancel(); run = next.run; accepted = Boolean(next.accepted); resetOwners(); }
      else if (next.accepted && !accepted) { accepted = true; resetOwners(); if (phase !== 'idle') { phase = 'idle'; settle(true); } }
      else if (phase === 'idle') resetOwners();
    },
    begin() { if (accepted || phase !== 'idle') return false; phase = 'notice'; elapsed = 0; page = 0; revision++; return true; },
    setPage(value) { page = value; },
    accept() {
      if (accepted) return Promise.resolve(true);
      if (settled) return Promise.resolve(false);
      phase = 'putaway'; elapsed = 0;
      revision++;
      return new Promise(resolve => { settled = resolve; });
    },
    skip() { if (!settled) return false; finishHandoff(); return true; },
    cancel,
    update(delta, active = true) {
      if (!active || !Number.isFinite(delta) || delta <= 0) return;
      let remaining = Math.min(delta, .25);
      while (remaining > 0 && LENGTHS[phase]) {
        const slice = Math.min(remaining, LENGTHS[phase] - elapsed);
        elapsed += slice; remaining -= slice;
        if (elapsed + 1e-9 < LENGTHS[phase]) break;
        elapsed = 0; revision++;
        if (phase === 'notice') phase = 'retrieve';
        else if (phase === 'retrieve') { phase = 'unfold'; owners.pier = 'npc-left'; }
        else if (phase === 'unfold') phase = 'read';
        else if (phase === 'read') phase = 'respond';
        else if (phase === 'putaway') {phase='collect';owners.pier='tray';}
        else if (phase === 'collect') {phase='offer';for(const id of IDS.slice(1)) owners[id]='npc-right';}
        else if (phase === 'offer') {
          phase = 'receive'; for (const id of IDS.slice(1)) owners[id] = 'hero-right';
        } else if (phase === 'receive') phase = 'stow';
        else if (phase === 'stow') finishHandoff();
      }
    },
    get snapshot() {
      return { phase, elapsed, fraction: LENGTHS[phase] ? elapsed / LENGTHS[phase] : 0, page,
        accepted, pending: Boolean(settled), run, revision, owners: { ...owners } };
    },
  };
}
