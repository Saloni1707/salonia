"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type Pen = "blue" | "red" | "pink";
export const PENS: Record<Pen, string> = { blue: "#4f7cf0", red: "#ee4b52", pink: "#f06cae" };

// A small hand-drawn squiggle tile. Two strokes of different weight plus a little
// noise displacement give it the uneven look of a pen.
const scribble = (color: string) => {
  const svg =
    `<svg xmlns='http://www.w3.org/2000/svg' width='64' height='12' viewBox='0 0 64 12'>` +
    `<defs><filter id='r' x='-5%' y='-30%' width='110%' height='160%'>` +
    `<feTurbulence type='fractalNoise' baseFrequency='.8' numOctaves='2' seed='4'/>` +
    `<feDisplacementMap in='SourceGraphic' scale='1.8'/></filter></defs>` +
    `<g fill='none' stroke='${color}' stroke-linecap='round' stroke-linejoin='round' filter='url(#r)'>` +
    `<path d='M1 7 Q6 2 11 7 T21 6 T31 8 T41 5 T51 7 T63 6' stroke-width='2.2'/>` +
    `<path d='M0 8.5 Q9 5 18 8 T36 7 T54 8.5 T64 7.5' stroke-width='1.2' opacity='.6'/>` +
    `</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

export default function RichText({ text }: { text: string }) {
  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [smallTouchScreen, setSmallTouchScreen] = useState(false);
  const [armedImage, setArmedImage] = useState<string | null>(null);
  const lastTap = useRef<{ url: string; at: number } | null>(null);
  const tapTimer = useRef<number | null>(null);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1024px) and (pointer: coarse)");
    const update = () => setSmallTouchScreen(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => () => {
    if (tapTimer.current !== null) window.clearTimeout(tapTimer.current);
  }, []);

  function openImage(url: string, event: React.MouseEvent<HTMLButtonElement>) {
    if (!smallTouchScreen || event.detail === 0) {
      setZoomedImage(url);
      return;
    }

    const now = Date.now();
    if (lastTap.current?.url === url && now - lastTap.current.at < 750) {
      if (tapTimer.current !== null) window.clearTimeout(tapTimer.current);
      lastTap.current = null;
      setArmedImage(null);
      setZoomedImage(url);
      return;
    }

    lastTap.current = { url, at: now };
    setArmedImage(url);
    if (tapTimer.current !== null) window.clearTimeout(tapTimer.current);
    tapTimer.current = window.setTimeout(() => {
      lastTap.current = null;
      setArmedImage((current) => current === url ? null : current);
      tapTimer.current = null;
    }, 750);
  }
  const parts: ReactNode[] = [];
  const re = /\[\[(blue|red|pink):([\s\S]*?)\]\]|\[\[image:(https?:\/\/[^\]\s]+)\]\]/g;
  let last = 0, i = 0, m: RegExpExecArray | null;

  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[3]) {
      const imageUrl = m[3];
      parts.push(
        <figure key={i++} className="my-8">
          <button
            type="button"
            onClick={(event) => openImage(imageUrl, event)}
            aria-label={smallTouchScreen ? (armedImage === imageUrl ? "Tap again to enlarge image" : "Double-tap to enlarge image") : "Open image closer look"}
            className="block w-full cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="" className="max-h-[70vh] w-full object-contain" />
          </button>
          <figcaption className="mt-2 text-center text-xs text-neutral-400">
            {smallTouchScreen ? (armedImage === imageUrl ? "Tap again to enlarge" : "Double-tap to enlarge") : "Click for a closer look"}
          </figcaption>
        </figure>
      );
    } else parts.push(
      <span
        key={i++}
        style={{
          backgroundImage: scribble(PENS[m[1] as Pen]),
          backgroundRepeat: "repeat-x",
          backgroundPosition: "0 100%",
          backgroundSize: "64px 12px",
          paddingBottom: 5,
          boxDecorationBreak: "clone",          // keeps the underline when a phrase wraps onto a second line
          WebkitBoxDecorationBreak: "clone",
        }}
      >
        {m[2]}
      </span>
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return <>
    {parts}
    {zoomedImage && (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Enlarged article image"
        onClick={() => setZoomedImage(null)}
        className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-black/90 p-4"
      >
        <button
          type="button"
          onClick={() => setZoomedImage(null)}
          aria-label="Close enlarged image"
          className="absolute right-3 top-3 grid h-11 w-11 place-items-center text-white transition-opacity hover:opacity-70 sm:right-5 sm:top-5"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 sm:h-6 sm:w-6">
            <path d="m5 5 14 14M19 5 5 19" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.4" />
          </svg>
        </button>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={zoomedImage}
          alt=""
          onClick={(event) => event.stopPropagation()}
          className="max-h-full max-w-full cursor-default object-contain"
        />
      </div>
    )}
  </>;
}
