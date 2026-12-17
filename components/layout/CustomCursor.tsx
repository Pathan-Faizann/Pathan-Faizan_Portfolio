"use client";

import React, { useEffect, useRef } from "react";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], label, select, summary, input, textarea, [tabindex]:not([tabindex="-1"])';

function isOverInteractive(el: Element | null): boolean {
  if (!el) return false;
  if (el.tagName === "IMG" || el.tagName === "VIDEO") return false;
  return Boolean(el.closest(INTERACTIVE_SELECTOR));
}

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    const finePointerMq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointerMq.matches) return;

    const reducedMotionMq = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let reduceMotion = reducedMotionMq.matches;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let isVisible = false;
    let isHover = false;
    let isDown = false;
    let rafId: number | null = null;
    let scrollRafId: number | null = null;
    let lastTime = 0;

    const tick = (now: number) => {
      const dt = lastTime ? now - lastTime : 16.67;
      lastTime = now;

      const frames = Math.min(dt, 64) / 16.67;
      const k = reduceMotion ? 1 : 1 - Math.pow(1 - 0.3, frames);

      currentX += (targetX - currentX) * k;
      currentY += (targetY - currentY) * k;

      const dx = targetX - currentX;
      const dy = targetY - currentY;

      if (Math.hypot(dx, dy) < 0.1) {
        currentX = targetX;
        currentY = targetY;
        cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
        rafId = null;
        lastTime = 0;
        return;
      }

      cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    const updateHoverState = (el: Element | null) => {
      const nextHover = isOverInteractive(el);
      if (nextHover !== isHover) {
        isHover = nextHover;
        cursor.dataset.hover = String(isHover);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      const targetEl =
        e.target instanceof Element
          ? e.target
          : document.elementFromPoint(targetX, targetY);
      updateHoverState(targetEl);

      if (!isVisible) {
        isVisible = true;
        currentX = targetX;
        currentY = targetY;
        cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
        cursor.dataset.visible = "true";
        return;
      }

      if (reduceMotion) {
        currentX = targetX;
        currentY = targetY;
        cursor.style.transform = `translate(${currentX}px, ${currentY}px)`;
        return;
      }

      startLoop();
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button !== 0) return;
      isDown = true;
      cursor.dataset.down = "true";
    };

    const handleMouseUp = () => {
      if (!isDown) return;
      isDown = false;
      cursor.dataset.down = "false";
    };

    const hideCursor = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
        lastTime = 0;
      }
      isVisible = false;
      isDown = false;
      cursor.dataset.visible = "false";
      cursor.dataset.down = "false";
    };

    const handleMouseOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        hideCursor();
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        hideCursor();
      }
    };

    const handleScroll = () => {
      if (!isVisible || scrollRafId !== null) return;
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null;
        if (!isVisible) return;
        updateHoverState(document.elementFromPoint(targetX, targetY));
      });
    };

    const handleReducedMotionChange = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches;
    };

    const syncDialogPopover = () => {
      const hasOpenDialog = Boolean(document.querySelector("dialog[open]"));
      try {
        const isPopoverOpen = cursor.matches(":popover-open");
        if (
          hasOpenDialog &&
          !isPopoverOpen &&
          typeof cursor.showPopover === "function"
        ) {
          cursor.showPopover();
        } else if (
          !hasOpenDialog &&
          isPopoverOpen &&
          typeof cursor.hidePopover === "function"
        ) {
          cursor.hidePopover();
        }
      } catch {
        // Ignore in browsers where Popover API or :popover-open is unsupported
      }
    };

    syncDialogPopover();

    const dialogObserver = new MutationObserver(syncDialogPopover);
    dialogObserver.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["open"],
    });

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("visibilitychange", handleVisibilityChange);
    reducedMotionMq.addEventListener("change", handleReducedMotionChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      if (scrollRafId !== null) cancelAnimationFrame(scrollRafId);
      dialogObserver.disconnect();
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      reducedMotionMq.removeEventListener("change", handleReducedMotionChange);
      try {
        if (cursor.matches(":popover-open")) {
          cursor.hidePopover?.();
        }
      } catch {
        // Ignore
      }
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      popover="manual"
      aria-hidden="true"
      data-visible="false"
      data-hover="false"
      data-down="false"
    >
      <span className="custom-cursor-dot" />
    </div>
  );
}
