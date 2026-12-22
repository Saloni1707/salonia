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
            className="about-paper relative my-auto w-[min(100%,25rem)] px-8 py-10 text-foreground sm:w-[min(100%,34rem)] sm:px-16 sm:py-16 lg:w-[min(100%,40rem)] lg:px-20 lg:py-20"
          >
            <div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close about card"
                className="absolute right-7 top-5 font-mono text-sm text-muted hover:text-foreground"
              >
                Close
              </button>
              <h2 id="about-title" className="sr-only">About Saloni</h2>
              <p className="max-w-xl whitespace-pre-line font-mono text-base leading-8 text-muted sm:text-lg sm:leading-9">
                hi, I&apos;m <span className="underline decoration-sky-500 decoration-wavy underline-offset-4">saloni</span> !{"\nI make little projects where tech meets art or my curiosity :)\nSometimes, the two happen at the same time.\nRemoving one abstraction layer at a time as I understand tech and more."}
              </p>
              <a href="mailto:saloniatolelnkd@gmail.com" className="mt-6 inline-block font-mono text-base underline decoration-red-500 underline-offset-4 hover:italic sm:text-lg">
                say hello
              </a>
            </div>
          </section>
        </div>
      )}
    </>
  );
}
