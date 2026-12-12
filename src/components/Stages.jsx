import { STAGES, clamp, time } from "../data.js";

export default function Stages({ t, water }) {
  return (
    <section className="mt-20">
      <h2 className="mb-4 font-display text-3xl font-bold">Four stages, three and a half minutes</h2>
      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {STAGES.map((s, i) => (
          <li key={s.name}>
            <div className="mb-3 h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full origin-left bg-blue motion-safe:transition-transform ease-linear"
                style={{ transform: `scaleX(${clamp((t - s.at) / (s.end - s.at))})` }} />
            </div>
            <strong className="tabular-nums">{i + 1}. {s.name}, {time(s.at)}</strong>
            <p className="text-soft">{i < 3 && `Pour to ${Math.round(water * s.to)} g. `}{s.tip}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
