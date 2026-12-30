"use client";

import { useEffect, useRef } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { PHOTOS, PHOTO_ORDER, type PhotoId } from "@/lib/site";

const PHOTO_LABEL_KEYS = {
  about: "photoAbout",
  workBrunette: "photoWorkBrunette",
  workBlonde: "photoWorkBlonde",
  workDetail: "photoWorkDetail",
  workStyle: "photoWorkStyle",
  salon: "photoSalon",
  qos: "photoQos",
} as const;

type PhotoLightboxProps = {
  index: number | null;
  onIndexChange: (index: number | null) => void;
};

export function PhotoLightbox({ index, onIndexChange }: PhotoLightboxProps) {
  const { t } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const open = index !== null;
  const currentId: PhotoId | null = open ? PHOTO_ORDER[index] : null;
  const src = currentId ? PHOTOS[currentId] : "";
  const label = currentId ? t[PHOTO_LABEL_KEYS[currentId]] : "";

  useEffect(() => {
    const dialog = dialogRef.current;
    return () => dialog?.close();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

  const show = (next: number) => {
    const length = PHOTO_ORDER.length;
    onIndexChange(((next % length) + length) % length);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label={t.lightboxLabel}
      onClose={() => onIndexChange(null)}
      onKeyDown={(event) => {
        if (index === null) return;
        if (event.key === "ArrowRight") show(index + 1);
        if (event.key === "ArrowLeft") show(index - 1);
      }}
    >
      <div
        className={`ph${src ? " has" : ""}`}
        style={src ? { backgroundImage: `url("${src}")` } : undefined}
        aria-label={label}
      >
        {src ? "" : label}
      </div>
      <button type="button" onClick={() => index !== null && show(index - 1)}>
        {t.lightboxPrev}
      </button>
      <button type="button" onClick={() => index !== null && show(index + 1)}>
        {t.lightboxNext}
      </button>
      <button type="button" onClick={() => onIndexChange(null)}>
        {t.lightboxClose}
      </button>
    </dialog>
  );
}
