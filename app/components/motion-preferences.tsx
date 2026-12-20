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
    // Wait for the browser's first layout after navigation and scroll restoration.
    const offscreen = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) {
          offscreen.add(entry.target);
          continue;
        }
        observer.unobserve(entry.target);
        if (offscreen.has(entry.target)) entry.target.setAttribute("data-entered", "");
      }
    });
    for (const element of document.querySelectorAll("[data-reveal]:not([data-entered])")) {
      observer.observe(element);
    }
    return () => observer.disconnect();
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
