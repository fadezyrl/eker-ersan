"use client";

import type { CSSProperties, RefCallback } from "react";
import { useRevealAttrs } from "@/components/ScrollReveal";
import { PHOTOS, type PhotoId } from "@/lib/site";

type PhotoSlotProps = {
  id: PhotoId;
  label: string;
  className?: string;
  buttonId?: string;
  revealDelay?: number;
  onClick?: () => void;
};

export function PhotoSlot({
  id,
  label,
  className,
  buttonId,
  revealDelay,
  onClick,
}: PhotoSlotProps) {
  const src = PHOTOS[id];
  const { revealRef, revealKind, revealedAttr, revealStyle } = useRevealAttrs(
    "photo",
    revealDelay,
  );
  const style = {
    ...(src ? { backgroundImage: `url("${src}")` } : {}),
    ...revealStyle,
  } as CSSProperties;
  const classes = ["ph", src ? "has" : "", className].filter(Boolean).join(" ");

  return (
    <button
      type="button"
      id={buttonId}
      ref={revealRef as RefCallback<HTMLButtonElement> | undefined}
      className={classes}
      style={Object.keys(style).length ? style : undefined}
      aria-label={label}
      data-reveal={revealKind}
      data-revealed={revealedAttr}
      onClick={onClick}
    >
      {src ? "" : label}
    </button>
  );
}
