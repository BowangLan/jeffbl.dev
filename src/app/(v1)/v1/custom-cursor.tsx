"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue } from "motion/react";
import { MousePointer2 } from "lucide-react";

const INTERACTIVE = "a, button, [role='button'], input, textarea, select, summary";

export function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [overInteractive, setOverInteractive] = useState(false);

  useEffect(() => {
    const pointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const reset = () => {
      setVisible(false);
      setPressed(false);
      setOverInteractive(false);
    };
    const syncPreferences = () => {
      setEnabled(pointer.matches && !reducedMotion.matches);
      reset();
    };
    syncPreferences();

    const handleMove = (e: PointerEvent) => {
      if (e.pointerType === "touch" || !pointer.matches || reducedMotion.matches) {
        return;
      }
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
      handleOver(e);
    };
    const handleDown = (e: PointerEvent) => {
      if (e.pointerType !== "touch" && e.button === 0) setPressed(true);
    };
    const handleUp = () => setPressed(false);
    const handleOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const interactive = target?.closest?.(INTERACTIVE);
      setOverInteractive(
        !!interactive && !interactive.matches(":disabled, [aria-disabled='true']")
      );
    };
    const handleOut = (e: PointerEvent) => {
      if (!e.relatedTarget) reset();
    };

    pointer.addEventListener("change", syncPreferences);
    reducedMotion.addEventListener("change", syncPreferences);
    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    window.addEventListener("pointerover", handleOver, { passive: true });
    window.addEventListener("pointerout", handleOut);
    window.addEventListener("pointercancel", reset);
    window.addEventListener("blur", reset);

    return () => {
      pointer.removeEventListener("change", syncPreferences);
      reducedMotion.removeEventListener("change", syncPreferences);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      window.removeEventListener("pointerover", handleOver);
      window.removeEventListener("pointerout", handleOut);
      window.removeEventListener("pointercancel", reset);
      window.removeEventListener("blur", reset);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      className="custom-cursor"
      data-visible={visible}
      style={{ x, y, transformOrigin: "0 0" }}
      animate={{ scale: pressed ? 0.95 : 1 }}
      transition={{ duration: pressed ? 0.16 : 0.1, ease: [0.23, 1, 0.32, 1] }}
      aria-hidden
    >
      <MousePointer2
        className="custom-cursor-shape"
        data-interactive={overInteractive}
        size={24}
        fill="currentColor"
        strokeWidth={0}
        strokeLinejoin="miter"
        strokeLinecap="butt"
      />
    </motion.div>
  );
}
