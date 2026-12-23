"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import type { KeyboardEvent, MouseEvent } from "react";
import { LIBRARY_PHOTOS, neighbourPhoto } from "src/lib/library";

const VIEWER_BUTTON =
  "min-h-11 min-w-11 px-3 text-white underline-offset-4 hover:underline cursor-pointer";

export const LibraryItems = () => {
  const viewer = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState<number | null>(null);

  const open = (index: number) => {
    setShown(index);
    viewer.current?.showModal();
  };
  const move = (step: number) =>
    setShown((index) =>
      index === null ? null : neighbourPhoto(index, step, LIBRARY_PHOTOS.length),
    );
  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  };
  // The dialog fills the screen, so a click that reaches it directly missed the photo and buttons.
  const onBackgroundClick = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) viewer.current?.close();
  };

  return (
    <>
      <article
        className={
          "px-2 mb-20 motion-safe:animate-fade-in columns-1 sm:columns-2 lg:columns-3 gap-2"
        }
      >
        {LIBRARY_PHOTOS.map(({ src, alt }, index) => {
          const isFirst = index === 0;
          return (
            <figure key={src} className="mb-2 break-inside-avoid">
              <button
                type="button"
                aria-haspopup="dialog"
                onClick={() => open(index)}
                className="block w-full cursor-zoom-in"
              >
                <Image
                  src={src}
                  alt={alt}
                  width={1024}
                  height={682}
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  priority={isFirst}
                  loading={isFirst ? "eager" : "lazy"}
                  className="w-full h-auto"
                />
              </button>
            </figure>
          );
        })}
      </article>
      <dialog
        ref={viewer}
        aria-label="写真の拡大表示"
        onClose={() => setShown(null)}
        onKeyDown={onKeyDown}
        onClick={onBackgroundClick}
        className="fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none bg-black/90 text-white open:flex flex-col items-center justify-center gap-2 p-2"
      >
        {shown !== null && (
          <>
            <Image
              src={LIBRARY_PHOTOS[shown].src}
              alt={LIBRARY_PHOTOS[shown].alt}
              width={1024}
              height={682}
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="min-h-0 w-auto h-auto max-w-full object-contain"
            />
            <div className="flex shrink-0 items-center justify-center gap-2">
              <button type="button" onClick={() => move(-1)} className={VIEWER_BUTTON}>
                前へ
              </button>
              <p aria-live="polite" className="px-2 tabular-nums">
                {shown + 1} / {LIBRARY_PHOTOS.length}
              </p>
              <button type="button" onClick={() => move(1)} className={VIEWER_BUTTON}>
                次へ
              </button>
              <button
                type="button"
                onClick={() => viewer.current?.close()}
                className={VIEWER_BUTTON}
              >
                閉じる
              </button>
            </div>
          </>
        )}
      </dialog>
    </>
  );
};
