"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { focusStyle, type Focus } from "@/lib/focus";

export type GalleryItem = { url: string; caption?: string; focus?: Focus };

/** Opens the viewer at `index`. Used by the cover image, which lives outside the grid. */
export function CoverImage({ item, index = 0 }: { item: GalleryItem; index?: number }) {
  return (
    <button
      type="button"
      className="zoom-btn"
      aria-label={item.caption || "Open photo"}
      onClick={() => window.dispatchEvent(new CustomEvent("kmun-open", { detail: index }))}
    >
      <img src={item.url} alt={item.caption || ""} style={focusStyle(item.focus)} />
    </button>
  );
}

/** Photo grid with an in-page viewer. `items` is the full list; the grid shows items from `from`. */
export default function Gallery({ items, from = 0, closeLabel = "Close" }: { items: GalleryItem[]; from?: number; closeLabel?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const prevFocusRef = useRef<HTMLElement | null>(null);
  const n = items.length;

  const openAt = useCallback((idx: number) => {
    prevFocusRef.current = document.activeElement as HTMLElement | null;
    setOpen(idx);
  }, []);

  const closeViewer = useCallback(() => {
    setOpen(null);
    prevFocusRef.current?.focus();
    prevFocusRef.current = null;
  }, []);

  const go = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);

  useEffect(() => {
    const onOpen = (e: Event) => openAt((e as CustomEvent<number>).detail);
    window.addEventListener("kmun-open", onOpen);
    return () => window.removeEventListener("kmun-open", onOpen);
  }, [openAt]);

  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeViewer();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", key);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = prev;
    };
  }, [open, go, closeViewer]);

  const cur = open === null ? null : items[open];

  return (
    <>
      <div className="gallery">
        {items.slice(from).map((im, k) => (
          <button type="button" className="zoom-btn" key={im.url + k} onClick={() => openAt(from + k)} aria-label={im.caption || "Open photo"}>
            <img src={im.url} alt={im.caption || ""} loading="lazy" style={focusStyle(im.focus)} />
            {im.caption && <span>{im.caption}</span>}
          </button>
        ))}
      </div>
      {cur && open !== null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={cur.caption || "Photo viewer"} onClick={closeViewer}>
          <button ref={closeRef} type="button" className="lb-close" aria-label={closeLabel} onClick={closeViewer}>×</button>
          {n > 1 && <button type="button" className="lb-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); go(-1); }}>‹</button>}
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={cur.url} alt={cur.caption || ""} />
            {(cur.caption || n > 1) && (
              <figcaption>
                {cur.caption}
                {cur.caption && n > 1 ? " · " : ""}
                {n > 1 ? `${open + 1} / ${n}` : ""}
              </figcaption>
            )}
          </figure>
          {n > 1 && <button type="button" className="lb-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); go(1); }}>›</button>}
        </div>
      )}
    </>
  );
}
