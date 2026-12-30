"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import { createContext, useContext, useEffect, useSyncExternalStore, type CSSProperties, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { motionTokens } from "../lib/motion-tokens";
import { getMotionSnapshot, getServerMotionSnapshot, subscribeMotion } from "../lib/motion-preference";

interface MotionPreference { reduced: boolean }
const PreferenceContext = createContext<MotionPreference | null>(null);

export function MotionPreferences({ children }: { children: ReactNode }) {
  const reduced = useSyncExternalStore(subscribeMotion, getMotionSnapshot, getServerMotionSnapshot);
  const pathname = usePathname();

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const targets = [...document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-entered])")];
    if (!targets.length) return;

    // Only stage elements that start strictly below the current viewport so
    // initial paint, anchor jumps, and section routes never flicker or hide content.
    const vh = window.innerHeight;
    for (const element of targets) {
      if (element.getBoundingClientRect().top > vh * 0.96) {
        element.setAttribute("data-reveal-pending", "");
      }
    }

    const observer = new IntersectionObserver(
      entries => {
        let step = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          observer.unobserve(el);
          if (el.hasAttribute("data-reveal-pending")) {
            el.style.setProperty("--reveal-delay", `${Math.min(step, 3) * 70}ms`);
            el.removeAttribute("data-reveal-pending");
            el.setAttribute("data-entered", "");
            step += 1;
          }
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
    );

    for (const element of targets) {
      if (element.hasAttribute("data-reveal-pending")) observer.observe(element);
    }

    // Safety net: if a user scrolls rapidly past something or jumps via hash,
    // ensure no element above the viewport bottom ever stays hidden.
    const revealPassed = () => {
      const limit = window.innerHeight;
      for (const element of targets) {
        if (element.hasAttribute("data-reveal-pending") && element.getBoundingClientRect().bottom <= limit) {
          element.removeAttribute("data-reveal-pending");
          element.setAttribute("data-entered", "");
          observer.unobserve(element);
        }
      }
    };
    window.addEventListener("scroll", revealPassed, { passive: true });
    window.addEventListener("hashchange", revealPassed);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", revealPassed);
      window.removeEventListener("hashchange", revealPassed);
    };
  }, [pathname]);

  const timings = {
    "--motion-feedback": `${motionTokens.duration.feedback}s`,
    "--motion-navigation": `${motionTokens.duration.navigation}s`,
    "--motion-entrance": `${motionTokens.duration.entrance}s`,
    "--motion-hero": `${motionTokens.duration.hero}s`,
    "--motion-page": `${motionTokens.duration.page}s`,
    "--motion-handoff": `${motionTokens.duration.handoff}s`,
    "--motion-theme": `${motionTokens.duration.theme}s`,
    "--motion-ease-out": `cubic-bezier(${motionTokens.easeOut.join(",")})`,
  } as CSSProperties;

  return (
    <PreferenceContext.Provider value={{ reduced }}>
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion={reduced ? "always" : "never"} transition={{ duration: motionTokens.duration.entrance, ease: motionTokens.easeOut }}>
          <div className="motionRoot" data-motion={reduced ? "reduced" : "full"} style={timings}>{children}</div>
        </MotionConfig>
      </LazyMotion>
    </PreferenceContext.Provider>
  );
}

export function useMotionPreference() {
  const preference = useContext(PreferenceContext);
  if (!preference) throw new Error("Motion components require MotionPreferences.");
  return preference;
}
