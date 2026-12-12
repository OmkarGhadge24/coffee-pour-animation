import { useState } from "react";
import { FIXES } from "../data.js";
import Button from "./Button.jsx";

export default function TasteFixer() {
  const [taste, setTaste] = useState("Sour");

  return (
    <section className="mt-20 rounded-3xl bg-panel p-6">
      <h2 className="mb-4 font-display text-3xl font-bold">How did it taste?</h2>
      <div role="group" aria-label="Taste" className="mb-5 flex gap-2.5">
        {Object.keys(FIXES).map((name) => (
          <Button key={name} aria-pressed={taste === name} onClick={() => setTaste(name)}
            className="aria-pressed:bg-ink aria-pressed:text-bg">
            {name}
          </Button>
        ))}
      </div>
      <p key={taste} className="min-h-20 max-w-prose text-soft ease-out transition-[opacity,translate] duration-200 starting:opacity-0 motion-safe:starting:translate-y-1.5">
        {FIXES[taste]}
      </p>
    </section>
  );
}
