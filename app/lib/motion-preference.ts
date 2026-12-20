const media = "(prefers-reduced-motion: reduce)";

export const getMotionSnapshot = () => window.matchMedia(media).matches;
export const getServerMotionSnapshot = () => true;

export function subscribeMotion(update: () => void) {
  const query = window.matchMedia(media);
  const synchronize = () => {
    document.documentElement.dataset.motion = query.matches ? "reduced" : "full";
    update();
  };
  query.addEventListener("change", synchronize);
  synchronize();
  return () => query.removeEventListener("change", synchronize);
}

// Match the browser preference before first paint, including on direct page loads.
export const motionInitScript = `document.documentElement.dataset.motion=window.matchMedia("${media}").matches?"reduced":"full";`;
