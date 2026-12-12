import { useState } from "react";
import { RATIOS } from "./data.js";
import { useBrewTimer } from "./useBrewTimer.js";
import Recipe from "./components/Recipe.jsx";
import Brewer from "./components/Brewer.jsx";
import Stages from "./components/Stages.jsx";
import TasteFixer from "./components/TasteFixer.jsx";

export default function App() {
  const [grams, setGrams] = useState(18);
  const [mode, setMode] = useState(1);
  const timer = useBrewTimer();
  const water = grams * RATIOS[mode][1];

  return (
    <main className="mx-auto max-w-5xl px-5 pt-10 pb-16">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Recipe {...{ grams, setGrams, mode, setMode, water }} />
        <Brewer {...timer} />
      </div>
      <Stages t={timer.t} water={water} />
      <TasteFixer />
    </main>
  );
}
