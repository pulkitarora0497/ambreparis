"use client";

import type React from "react";
import { useCallback, useEffect, useRef, useState } from "react";

interface UseHorizontalCarouselOptions {
  itemCount: number;
  autoPlayMs?: number;
}

/**
 * Shared scroll-snap carousel state and gesture handlers supporting native
 * touch scrolling, desktop mouse dragging, keyboard arrows, and optional auto-advance.
 */
export function useHorizontalCarousel({
  itemCount,
  autoPlayMs,
}: UseHorizontalCarouselOptions) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDraggingMouse, setIsDraggingMouse] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const scrollTargetRef = useRef<number | null>(null);
  const mouseDragRef = useRef<{
    startX: number;
    startScrollLeft: number;
    pointerId: number;
  } | null>(null);

  const clampIndex = useCallback(
    (idx: number) => Math.min(Math.max(0, itemCount - 1), Math.max(0, idx)),
    [itemCount]
  );

  const scrollToIndex = useCallback(
    (idx: number, behavior: ScrollBehavior = "smooth") => {
      if (itemCount <= 0) return;
      const clamped = clampIndex(idx);
      setActiveIndex(clamped);
      const el = trackRef.current;
      if (!el || el.clientWidth === 0) return;
      scrollTargetRef.current = behavior === "smooth" ? clamped : null;
      el.scrollTo({ left: clamped * el.clientWidth, behavior });
    },
    [clampIndex, itemCount]
  );

  const resetToStart = useCallback(() => {
    setActiveIndex(0);
    scrollTargetRef.current = null;
    trackRef.current?.scrollTo({ left: 0, behavior: "auto" });
  }, []);

  useEffect(() => {
    if (!autoPlayMs || itemCount <= 1 || isInteracting) return;
    const timer = window.setTimeout(() => {
      scrollToIndex(
        (activeIndex + 1) % itemCount,
        document.hidden ? "auto" : "smooth"
      );
    }, autoPlayMs);
    return () => window.clearTimeout(timer);
  }, [activeIndex, autoPlayMs, isInteracting, itemCount, scrollToIndex]);

  useEffect(() => {
    const onResize = () => {
      const el = trackRef.current;
      if (!el || el.clientWidth === 0) return;
      el.scrollTo({ left: activeIndex * el.clientWidth, behavior: "auto" });
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeIndex]);

  const handleScroll = useCallback(() => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const idx = clampIndex(Math.round(el.scrollLeft / el.clientWidth));
    if (scrollTargetRef.current !== null) {
      if (idx === scrollTargetRef.current) {
        scrollTargetRef.current = null;
      }
      return;
    }
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  }, [activeIndex, clampIndex]);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (e.pointerType !== "mouse" || itemCount <= 1) return;
      const el = trackRef.current;
      if (!el) return;
      scrollTargetRef.current = null;
      mouseDragRef.current = {
        startX: e.clientX,
        startScrollLeft: el.scrollLeft,
        pointerId: e.pointerId,
      };
      setIsDraggingMouse(true);
      setIsInteracting(true);
      el.setPointerCapture(e.pointerId);
    },
    [itemCount]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const drag = mouseDragRef.current;
      const el = trackRef.current;
      if (!drag || !el) return;
      el.scrollLeft = drag.startScrollLeft - (e.clientX - drag.startX);
    },
    []
  );

  const finishMouseDrag = useCallback(() => {
    const drag = mouseDragRef.current;
    const el = trackRef.current;
    if (!drag || !el) return;
    mouseDragRef.current = null;
    setIsDraggingMouse(false);
    setIsInteracting(false);
    if (el.hasPointerCapture(drag.pointerId)) {
      el.releasePointerCapture(drag.pointerId);
    }
    if (el.clientWidth > 0) {
      scrollToIndex(Math.round(el.scrollLeft / el.clientWidth));
    }
  }, [scrollToIndex]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (itemCount <= 1) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        scrollToIndex(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        scrollToIndex(activeIndex - 1);
      }
    },
    [activeIndex, itemCount, scrollToIndex]
  );

  const trackProps = {
    tabIndex: itemCount > 1 ? 0 : undefined,
    onScroll: handleScroll,
    onTouchStart: () => {
      scrollTargetRef.current = null;
      setIsInteracting(true);
    },
    onTouchEnd: () => setIsInteracting(false),
    onTouchCancel: () => setIsInteracting(false),
    onWheel: () => {
      scrollTargetRef.current = null;
    },
    onPointerDown: handlePointerDown,
    onPointerMove: handlePointerMove,
    onPointerUp: finishMouseDrag,
    onPointerCancel: finishMouseDrag,
    onKeyDown: handleKeyDown,
  };

  const trackSnapClass = isDraggingMouse
    ? "snap-none cursor-grabbing"
    : itemCount > 1
    ? "snap-x snap-mandatory cursor-grab"
    : "";

  return {
    activeIndex,
    trackRef,
    trackProps,
    trackSnapClass,
    scrollToIndex,
    resetToStart,
  };
}
