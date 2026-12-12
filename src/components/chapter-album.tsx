"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { heroPhoto, aboutPhoto } from "@/data/photos";

const photos = [
  { ...heroPhoto, caption: "ICDC · Atlanta" },
  { ...aboutPhoto, caption: "Chapter awards" },
];

export default function ChapterAlbum() {
  const [index, setIndex] = useState(0);
  const photo = photos[index];
  function turn(step: number) {
    setIndex(current => (current + step + photos.length) % photos.length);
  }

  return (
    <figure className="album" aria-label="Chapter photos">
      <a key={photo.src} href={photo.permalink || photo.src} target="_blank" rel="noopener noreferrer">
        <Image src={photo.src} alt={photo.alt} width={1000} height={1000}
          preload={index === 0} sizes="(min-width: 900px) 50vw, 94vw" />
      </a>
      <figcaption>
        <a href={photo.permalink || photo.src} target="_blank" rel="noopener noreferrer" aria-live="polite">
          {photo.caption} <ArrowUpRight size={16} aria-hidden />
        </a>
        <button type="button" aria-label="Previous photo" onClick={() => turn(-1)}><ArrowLeft size={19} /></button>
        <button type="button" aria-label="Next photo" onClick={() => turn(1)}><ArrowRight size={19} /></button>
      </figcaption>
    </figure>
  );
}
