/**
 * Classifies game shortcuts without consuming browser/native control keys.
 * The DOM caller excludes text-entry targets before forwarding KeyE; Enter and
 * Space belong to focused controls, and Tab always belongs to an open dialog.
 */
export function panelKeyAction({
  code, repeat = false, active = false, panelOpen = false, kind,
  ferryRide = false, interactiveTarget = false, hasAdvance = false,
} = {}) {
  if (repeat) return null;
  if (code === 'Tab' && active && !panelOpen && !ferryRide) return 'journal';
  if (panelOpen && kind === 'dialogue' && hasAdvance
    && (code === 'KeyE' || (!interactiveTarget && (code === 'Enter' || code === 'Space')))) return 'advance';
  return null;
}
