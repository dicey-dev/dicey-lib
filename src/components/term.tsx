"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import type { ResolvedTerm } from "@/lib/catalog";

const GlossaryContext = createContext<Record<string, ResolvedTerm>>({});
const TERM_OPEN_EVENT = "dicey-term-open";

export function GlossaryProvider({
  terms,
  children,
}: {
  terms: Record<string, ResolvedTerm>;
  children: ReactNode;
}) {
  return (
    <GlossaryContext.Provider value={terms}>
      {children}
    </GlossaryContext.Provider>
  );
}

type TermProps = {
  id?: string;
  term?: string;
  summary?: string;
  formula?: string;
  href?: string;
  linkLabel?: string;
  children?: ReactNode;
};

export function Term({
  id,
  term,
  summary,
  formula,
  href,
  linkLabel,
  children,
}: TermProps) {
  const glossary = useContext(GlossaryContext);
  const pathname = usePathname();
  const entry = id ? glossary[id] : undefined;

  const title = term ?? entry?.term ?? (typeof children === "string" ? children : "");
  const definition = summary ?? entry?.summary;
  const expr = formula ?? entry?.formula;
  const rawHref = href ?? entry?.href;
  const label = linkLabel ?? entry?.linkLabel ?? "Explore visually";
  const isGlossaryPage = !href && Boolean(entry?.isGlossaryPage);

  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [coords, setCoords] = useState<{ top: number; left: number } | null>(null);

  const instanceId = useId();
  const cardId = `${instanceId}-card`;
  const triggerRef = useRef<HTMLButtonElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const keyboardOpenRef = useRef(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const openCard = useCallback(
    (pin: boolean) => {
      clearCloseTimer();
      window.dispatchEvent(
        new CustomEvent(TERM_OPEN_EVENT, { detail: instanceId }),
      );
      setOpen(true);
      if (pin) setPinned(true);
    },
    [clearCloseTimer, instanceId],
  );

  const closeCard = useCallback(() => {
    clearCloseTimer();
    setOpen(false);
    setPinned(false);
  }, [clearCloseTimer]);

  const scheduleClose = useCallback(() => {
    if (pinned) return;
    clearCloseTimer();
    closeTimer.current = setTimeout(() => {
      setOpen(false);
    }, 150);
  }, [clearCloseTimer, pinned]);

  const positionCard = useCallback(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const margin = 12;
    const cardWidth =
      cardRef.current?.offsetWidth ?? Math.min(348, window.innerWidth - margin * 2);
    const cardHeight = cardRef.current?.offsetHeight ?? 140;

    const idealLeft = rect.left + rect.width / 2 - cardWidth / 2;
    const left = Math.max(
      margin,
      Math.min(idealLeft, window.innerWidth - cardWidth - margin),
    );

    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const placeAbove = spaceBelow < cardHeight + 16 && spaceAbove > spaceBelow;
    const rawTop = placeAbove ? rect.top - cardHeight - 8 : rect.bottom + 8;
    const top = Math.max(
      margin,
      Math.min(rawTop, window.innerHeight - cardHeight - margin),
    );

    setCoords({ top, left });
  }, []);

  useLayoutEffect(() => {
    if (!open) return;
    positionCard();
    if (keyboardOpenRef.current) {
      keyboardOpenRef.current = false;
      cardRef.current?.focus({ preventScroll: true });
    }
  }, [open, pinned, positionCard]);

  useEffect(() => {
    const onOtherOpen = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail !== instanceId) closeCard();
    };
    window.addEventListener(TERM_OPEN_EVENT, onOtherOpen);
    return () => {
      window.removeEventListener(TERM_OPEN_EVENT, onOtherOpen);
      clearCloseTimer();
    };
  }, [clearCloseTimer, closeCard, instanceId]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (
        target &&
        (triggerRef.current?.contains(target) || cardRef.current?.contains(target))
      )
        return;
      closeCard();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCard();
        triggerRef.current?.focus();
      }
    };
    const onViewportChange = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect || rect.bottom < 0 || rect.top > window.innerHeight) {
        closeCard();
        return;
      }
      positionCard();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onViewportChange, true);
    window.addEventListener("resize", onViewportChange);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onViewportChange, true);
      window.removeEventListener("resize", onViewportChange);
    };
  }, [closeCard, open, positionCard]);

  if (!definition) {
    return <strong>{children ?? title}</strong>;
  }

  const samePage = rawHref === pathname;
  const linkHref =
    rawHref && !samePage
      ? isGlossaryPage && pathname?.startsWith("/library/")
        ? `${rawHref}?from=${encodeURIComponent(pathname)}`
        : rawHref
      : undefined;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="term"
        aria-expanded={open}
        aria-controls={open ? cardId : undefined}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") openCard(false);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") scheduleClose();
        }}
        onClick={(event) => {
          if (open && pinned) {
            closeCard();
          } else {
            keyboardOpenRef.current = event.detail === 0;
            openCard(true);
          }
        }}
      >
        {children ?? title}
      </button>
      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            ref={cardRef}
            id={cardId}
            role="dialog"
            aria-label={title}
            tabIndex={-1}
            className="term-card"
            style={
              coords
                ? { top: coords.top, left: coords.left }
                : { top: -9999, left: -9999 }
            }
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") clearCloseTimer();
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "mouse") scheduleClose();
            }}
          >
            <div className="term-card-head">
              <strong>{title}</strong>
              <button
                type="button"
                className="term-close"
                aria-label={`Close ${title} definition`}
                onClick={() => {
                  closeCard();
                  triggerRef.current?.focus();
                }}
              >
                <X size={15} aria-hidden="true" />
              </button>
            </div>
            <p className="term-card-summary">{definition}</p>
            {expr && <code className="term-card-formula">{expr}</code>}
            {linkHref && (
              <Link
                href={linkHref}
                className="term-card-link"
                onClick={closeCard}
              >
                {label} →
              </Link>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}
