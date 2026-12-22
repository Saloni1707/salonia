"use client";

import { useEffect, useState } from "react";

const title = "my internet vault";
const alphabet = "0123456789#$%&*+=?";

export default function VaultTitle() {
  const [display, setDisplay] = useState(title);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1024px)").matches) return;
    const started = performance.now();
    const duration = 1500;
    const timer = window.setInterval(() => {
      const progress = Math.min((performance.now() - started) / duration, 1);
      const settled = Math.floor(progress * title.length);
      setDisplay(title.split("").map((character, index) => {
        if (character === " " || index < settled || progress === 1) return character;
        return alphabet[Math.floor(Math.random() * alphabet.length)];
      }).join(""));
      if (progress === 1) window.clearInterval(timer);
    }, 55);

    return () => window.clearInterval(timer);
  }, []);

  return (
    <span aria-label={title}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
