import { STAGES, clamp, time } from "../data.js";
import Button from "./Button.jsx";

export default function Brewer({ t, done, running, fast, toggle, reset, toggleFast }) {
  const stage = STAGES.find((s) => t < s.end) ?? STAGES.at(-1);
  const fill = clamp(t / 200);
  const pouring = running && t < 135;

  return (
    <div className="flex flex-col items-center">
      <div className="flex flex-col items-center ease-out motion-safe:transition-[opacity,translate] motion-safe:duration-600 starting:-translate-y-8 starting:opacity-0">
        <div className="h-26 w-44 bg-blue [clip-path:polygon(0_0,100%_0,66%_100%,34%_100%)]" />
      </div>
      <div className="h-3 w-28 rounded bg-blue" />
      <div className={`h-14 w-1.5 origin-top bg-coffee ease-out motion-safe:transition-[scale] motion-safe:duration-300 ${pouring ? "scale-y-100" : "scale-y-0"}`} />

      <div role="img" aria-label={`Cup ${Math.round(fill * 100)}% full`}
        className="relative h-44 w-48 rounded-t-lg rounded-b-[3.5rem] border-[7px] border-t-[3px] border-ink after:absolute after:top-8 after:-right-13 after:h-18 after:w-11 after:rounded-r-full after:border-[7px] after:border-l-0 after:border-ink">
        <div className="absolute inset-0 overflow-hidden rounded-b-[3rem]">
          <div className="absolute inset-0 border-t-[10px] border-crema bg-coffee motion-safe:transition-transform motion-safe:duration-300 ease-linear"
            style={{ transform: `translateY(${(1 - fill * 0.85) * 100}%)` }} />
        </div>
      </div>

      <div className="mt-4 font-display text-6xl font-bold tabular-nums">{time(t)}</div>
      <p aria-live="polite" className="text-center text-soft">
        {done ? "Your cup is ready. Swirl and taste."
          : t === 0 ? "Rinse the filter, then add the coffee."
          : `${stage.name}. ${stage.tip}`}
      </p>

      <div className="mt-3 flex flex-wrap justify-center gap-2.5">
        <Button onClick={toggle} className="min-w-36 border-blue bg-blue text-on">
          {done ? "Brew again" : running ? "Pause" : t ? "Resume" : "Start brewing"}
        </Button>
        <Button onClick={reset}>Reset</Button>
        <Button onClick={toggleFast} aria-pressed={fast}>Speed: {fast ? "10×" : "1×"}</Button>
      </div>
    </div>
  );
}
