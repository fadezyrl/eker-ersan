"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
  type RefCallback,
} from "react";

type RevealKind = "text" | "photo";

type RevealContextValue = {
  register: (id: string, node: HTMLElement | null) => void;
  revealedIds: ReadonlySet<string>;
  reduceMotion: boolean;
};

const RevealContext = createContext<RevealContextValue | null>(null);

function revealDelay(seconds: number): CSSProperties {
  return { "--reveal-delay": `${seconds}s` } as CSSProperties;
}

function isInView(item: HTMLElement) {
  const rect = item.getBoundingClientRect();
  return (
    (rect.bottom > 24 && rect.top < window.innerHeight - 24) ||
    rect.bottom <= 0
  );
}

export function ScrollReveal({ children }: { children: ReactNode }) {
  const nodesRef = useRef(new Map<string, HTMLElement>());
  const checkRef = useRef<() => void>(() => {});
  const [revealedIds, setRevealedIds] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const [reduceMotion, setReduceMotion] = useState(false);

  const register = useCallback((id: string, node: HTMLElement | null) => {
    if (node) {
      nodesRef.current.set(id, node);
    } else {
      nodesRef.current.delete(id);
    }
    checkRef.current();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    const applyMotionPreference = () => {
      if (media.matches) {
        setReduceMotion(true);
        root.classList.remove("reveal-ready");
        return;
      }
      setReduceMotion(false);
      root.classList.add("reveal-ready");
    };

    const revealVisible = () => {
      if (media.matches) return;

      const newlyVisible: string[] = [];
      for (const [id, item] of nodesRef.current) {
        if (isInView(item)) newlyVisible.push(id);
      }
      if (!newlyVisible.length) return;

      setRevealedIds((current) => {
        let changed = false;
        const next = new Set(current);
        for (const id of newlyVisible) {
          if (!next.has(id)) {
            next.add(id);
            changed = true;
          }
        }
        return changed ? next : current;
      });
    };

    checkRef.current = revealVisible;
    applyMotionPreference();
    revealVisible();

    const onMotionChange = () => {
      applyMotionPreference();
      revealVisible();
    };

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("resize", revealVisible);
    media.addEventListener("change", onMotionChange);

    return () => {
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("resize", revealVisible);
      media.removeEventListener("change", onMotionChange);
      checkRef.current = () => {};
    };
  }, []);

  const value = useMemo(
    () => ({ register, revealedIds, reduceMotion }),
    [register, revealedIds, reduceMotion],
  );

  return (
    <RevealContext.Provider value={value}>{children}</RevealContext.Provider>
  );
}

function useRevealContext() {
  const context = useContext(RevealContext);
  if (!context) {
    throw new Error("Reveal components must be used within ScrollReveal");
  }
  return context;
}

export function useRevealAttrs(kind: RevealKind, delay?: number) {
  const id = useId();
  const { register, revealedIds, reduceMotion } = useRevealContext();
  const revealed = reduceMotion || revealedIds.has(id);

  const revealRef = useCallback<RefCallback<HTMLElement>>(
    (node) => {
      register(id, node);
    },
    [id, register],
  );

  return {
    revealRef,
    revealKind: kind,
    revealedAttr: revealed ? "true" : undefined,
    revealStyle: delay != null ? revealDelay(delay) : undefined,
  };
}

type RevealTag = "div" | "h2" | "p" | "a";

type RevealProps = {
  as?: RevealTag;
  delay?: number;
  className?: string;
  href?: string;
  target?: string;
  rel?: string;
  role?: string;
  "aria-label"?: string;
  children?: ReactNode;
};

export function Reveal({
  as: Tag = "div",
  delay,
  className,
  href,
  target,
  rel,
  role,
  "aria-label": ariaLabel,
  children,
}: RevealProps) {
  const { revealRef, revealKind, revealedAttr, revealStyle } = useRevealAttrs(
    "text",
    delay,
  );

  return (
    <Tag
      ref={revealRef as RefCallback<HTMLDivElement & HTMLAnchorElement>}
      className={className}
      href={href}
      target={target}
      rel={rel}
      role={role}
      aria-label={ariaLabel}
      data-reveal={revealKind}
      data-revealed={revealedAttr}
      style={revealStyle}
    >
      {children}
    </Tag>
  );
}
