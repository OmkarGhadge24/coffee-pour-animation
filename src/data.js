export const RATIOS = [["Light", 17], ["Balanced", 16], ["Strong", 14]];

export const TOTAL = 210;

export const STAGES = [
  { name: "Bloom", at: 0, end: 45, to: 0.15, tip: "Wet all the grounds and let the gas escape." },
  { name: "First pour", at: 45, end: 90, to: 0.6, tip: "Pour in slow circles from the centre outward." },
  { name: "Second pour", at: 90, end: 135, to: 1, tip: "Top up gently and keep the bed level." },
  { name: "Drawdown", at: 135, end: TOTAL, to: 1, tip: "Put the kettle down and let it drain." },
];

export const FIXES = {
  Sour: "Grind a little finer, or use hotter water. Sourness usually means too little was extracted.",
  Bitter: "Grind a little coarser, or let the water cool for a minute. Too much was extracted.",
  Weak: "Use more coffee for the same water. Change one thing at a time so you know what worked.",
};

export const time = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
export const clamp = (n) => Math.max(0, Math.min(1, n));
