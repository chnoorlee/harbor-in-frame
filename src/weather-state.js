const TIMES = new Set(['story', 'day', 'dusk', 'night']);
const WEATHER = new Set(['clear', 'rain']);

export function normalizeWeather(value) {
  return {
    time: TIMES.has(value?.time) ? value.time : 'story',
    weather: WEATHER.has(value?.weather) ? value.weather : 'clear',
  };
}

/** The six existing letters take the harbour from late afternoon into night. */
export function weatherTarget(value, delivered = 0) {
  const preference = normalizeWeather(value);
  const night = preference.time === 'night' ? 1 : preference.time === 'day' ? 0
    : preference.time === 'dusk' ? .28 : [.20, .32, .48, .66, .84, 1, 1][Math.max(0, Math.min(6, Math.floor(Number(delivered) || 0)))];
  return { night, rain: Number(preference.weather === 'rain'), dusk: Math.max(0, 1 - Math.abs(night - .28) / .28) };
}
