"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { X, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import type { ChapterPhoto } from "@/data/chapter";

interface PhotoShowcaseProps {
  photos: ChapterPhoto[];
  featuredLayout?: boolean;
}

export function PhotoShowcase({ photos, featuredLayout = false }: PhotoShowcaseProps) {
  const [index, setIndex] = useState<number | null>(null);
  const preview = useRef<HTMLDialogElement>(null);
  const photo = index === null ? null : photos[index];
  function move(delta: number) {
    setIndex(current => current === null ? null : (current + delta + photos.length) % photos.length);
  }
  useEffect(() => {
    if (photo && !preview.current?.open) preview.current?.showModal();
  }, [photo]);

  return <>
    <div className={featuredLayout ? "album featured" : "album"}>
      {photos.map((p,i) =>
        <button key={p.id} type="button" data-photo={p.id} aria-haspopup="dialog" onClick={() => setIndex(i)}>
          <span className="print">
            <Image fill src={p.src} alt={p.alt} loading={!featuredLayout && i < 2 ? "eager" : "lazy"}
              sizes={i === 0 || p.id === "awards-stage" ? "(min-width: 900px) 840px, 100vw" : "(min-width: 900px) 460px, 100vw"}
              className={p.objectPosition}/>
          </span>
          <span className="photo-line"><strong>{p.title}</strong>{p.date && <small>{p.date}</small>}</span>
        </button>)}
    </div>
    {photo && index !== null && <dialog ref={preview} aria-labelledby="photo-title" className="viewer"
      onClose={() => setIndex(null)}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
      }}
      onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <div>
        <div className="between viewer-bar">
          <div className="flow">
            <button aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
            <span aria-live="polite">{index + 1} of {photos.length}</span>
            <button aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
          </div>
          <button aria-label="Close photo preview" onClick={() => preview.current?.close()}><X /></button>
        </div>
        <div className="original"><Image fill loading="eager" sizes="(min-width: 960px) 920px, 100vw" src={photo.src} alt={photo.alt}/></div>
        <div className="viewer-details">
          <small>{photo.category}{photo.date && ` · ${photo.date}`}</small>
          <h3 id="photo-title">{photo.title}</h3>
          <p>{photo.caption}</p>
          {photo.instagramUrl && <a className="text-link" href={photo.instagramUrl} rel="noreferrer" target="_blank">View on Instagram <ArrowUpRight /></a>}
        </div>
      </div>
    </dialog>}
  </>;
}
