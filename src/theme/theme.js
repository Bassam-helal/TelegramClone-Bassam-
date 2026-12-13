export const ACCENTS = [
  { name: 'Blue', color: '#2AABEE' },
  { name: 'Green', color: '#4CAF50' },
  { name: 'Purple', color: '#8E5CF0' },
  { name: 'Orange', color: '#F28C28' },
  { name: 'Pink', color: '#E5538F' },
  { name: 'Red', color: '#E5534B' },
];

// Text-size steps (multiplier applied by fs() in AppContext).
export const TEXT_SCALES = [0.8, 0.9, 1, 1.15, 1.3];

const parse = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// mix(a, b, t): t = share of colour a (0..1).
export const mix = (a, b, t) => {
  const A = parse(a);
  const B = parse(b);
  return (
    '#' +
    A.map((v, i) =>
      Math.round(v * t + B[i] * (1 - t))
        .toString(16)
        .padStart(2, '0')
    ).join('')
  );
};

export function buildColors(dark, accent) {
  if (dark) {
    return {
      dark: true,
      accent,
      header: '#212D3B',
      bg: '#17212B',
      bg2: '#0E1621',
      text: '#FFFFFF',
      sub: '#7F91A4',
      border: '#0E1621',
      bubbleIn: '#182533',
      bubbleOut: mix(accent, '#17212B', 0.45),
      chatBg: '#0E1621',
      tick: mix(accent, '#FFFFFF', 0.7),
      meta: '#8FA2B5',
      composer: '#17212B',
      badgeMuted: '#3E4C5A',
      danger: '#FF6B6B',
    };
  }
  return {
    dark: false,
    accent,
    header: accent,
    bg: '#FFFFFF',
    bg2: '#F0F2F5',
    text: '#000000',
    sub: '#8E8E93',
    border: '#E7E8EC',
    bubbleIn: '#FFFFFF',
    bubbleOut: mix(accent, '#FFFFFF', 0.2),
    chatBg: mix(accent, '#FFFFFF', 0.1),
    tick: accent,
    meta: '#8E8E93',
    composer: '#FFFFFF',
    badgeMuted: '#C4C9CC',
    danger: '#E53935',
  };
}