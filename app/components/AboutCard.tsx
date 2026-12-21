"use client";

import { useEffect, useState } from "react";

export default function AboutCard() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className="hover:italic">
        About me
      </button>
      {open && (
        <div
          className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/35 px-5 py-8"
          onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
        >
          <section
            id="about-card"
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-title"
            className="about-paper relative my-auto w-[min(100%,25rem)] px-8 py-10 text-foreground sm:px-12 sm:py-14"
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close about card"
              className="absolute right-7 top-5 text-xl text-muted hover:text-foreground"
            >
              ×
            </button>
            <p className="mb-5 text-xs uppercase tracking-[0.22em] text-muted">A little about me</p>
            <h2 id="about-title" className="sr-only">About Saloni</h2>
            <p className="max-w-sm whitespace-pre-line text-sm leading-7 text-muted">
              {"hi, I'm saloni !\nI make little projects where tech meets art or my curiosity :)\nSometimes, the two happen at the same time.\nRemoving one abstraction layer at a time as I understand tech and more."}
            </p>
            <a href="mailto:saloniatolelnkd@gmail.com" className="mt-5 inline-block text-sm underline decoration-current underline-offset-4 hover:italic">
              say hi :)
            </a>
          </section>
        </div>
      )}
    </>
  );
}
