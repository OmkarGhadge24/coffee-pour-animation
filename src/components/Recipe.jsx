import { RATIOS } from "../data.js";

export default function Recipe({ grams, setGrams, mode, setMode, water }) {
  return (
    <div>
      <h1 className="max-w-[12ch] font-display text-[clamp(2.6rem,8vw,5rem)] font-bold leading-[1.05] tracking-tight text-balance">
        Make one slow, good cup.
      </h1>
      <p className="mt-4 mb-8 max-w-prose text-soft">
        Choose your coffee and strength, start the clock, and pour when the guide tells you to.
      </p>

      <label htmlFor="grams">Coffee: <strong>{grams} g</strong></label>
      <input id="grams" type="range" min="12" max="32" value={grams}
        onChange={(e) => setGrams(+e.target.value)} className="h-8 w-full accent-blue" />

      <div role="group" aria-label="Strength" className="relative mt-2 mb-5 grid grid-cols-3 rounded-full bg-panel p-1">
        <span aria-hidden="true"
          className="absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-ink ease-in-out motion-safe:transition-transform motion-safe:duration-250"
          style={{ transform: `translateX(${mode * 100}%)` }} />
        {RATIOS.map(([name], i) => (
          <button key={name} type="button" aria-pressed={mode === i} onClick={() => setMode(i)}
            className="relative rounded-full py-2.5 font-semibold transition-colors aria-pressed:text-bg">
            {name}
          </button>
        ))}
      </div>

      <dl className="flex gap-10 tabular-nums">
        {[["water", `${water} g`], ["ratio", `1:${RATIOS[mode][1]}`]].map(([label, value]) => (
          <div key={label} className="flex flex-col-reverse">
            <dt className="text-soft">{label}</dt>
            <dd className="font-display text-4xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
