"use client";

import { useState, type ReactNode } from "react";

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
            onClick={() => setZoomedImage(imageUrl)}
            aria-label="Open image closer look"
            className="block w-full cursor-zoom-in"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl} alt="" className="max-h-[70vh] w-full object-contain" />
          </button>
          <figcaption className="mt-2 text-center text-xs text-neutral-400">
            Tap or click for a closer look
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
          className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-2 text-sm text-white"
        >
          ×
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
