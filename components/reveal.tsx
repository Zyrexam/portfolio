"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const motion = window.matchMedia(MOTION_QUERY);
  motion.addEventListener("change", onChange);
  return () => motion.removeEventListener("change", onChange);
}

function getMotionSnapshot() {
  return window.matchMedia(MOTION_QUERY).matches;
}

function getMotionServerSnapshot() {
  return false;
}

export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const reduceMotion = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getMotionServerSnapshot);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (reduceMotion || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      ([e]) => {
        setReady(true);
        if (e.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduceMotion, delay]);

  const isVisible = reduceMotion || !ready || visible;

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(18px)",
        transition: reduceMotion ? "none" : `opacity 600ms ease ${delay}ms, transform 600ms cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}
