import { useEffect, useState } from "react";
import { TOTAL } from "./data.js";

export function useBrewTimer() {
  const [t, setT] = useState(0);
  const [running, setRunning] = useState(false);
  const [fast, setFast] = useState(false);
  const done = t >= TOTAL;

  useEffect(() => {
    if (!running || done) return;
    let last = performance.now();
    const id = setInterval(() => {
      const now = performance.now();
      const step = ((now - last) / 1000) * (fast ? 10 : 1);
      last = now;
      setT((v) => Math.min(TOTAL, v + step));
    }, 100);
    return () => clearInterval(id);
  }, [running, fast, done]);

  const toggle = () => {
    if (done) {
      setT(0);
      setRunning(true);
    } else setRunning((r) => !r);
  };
  const reset = () => {
    setRunning(false);
    setT(0);
  };

  return { t, done, fast, running: running && !done, toggle, reset, toggleFast: () => setFast((f) => !f) };
}
