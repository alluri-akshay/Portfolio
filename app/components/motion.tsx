import type { ReactNode } from "react";

type Content = { children: ReactNode; className?: string };

export function Reveal({ children, className }: Content) {
  return <div className={className} data-reveal="">{children}</div>;
}

export function HeroEntrance({ children, className, step = 0 }: Content & { step?: number }) {
  return <div className={className} data-intro={step}>{children}</div>;
}

export function HeroLine({ children, step = 0 }: Content & { step?: number }) {
  return <span className="heroLine"><span data-intro={step + 1}>{children}</span></span>;
}

export function PageArrival({ children, identity, as: Component = "div" }: Content & { identity: string; as?: "div" | "header" }) {
  return <Component key={identity} data-intro="0">{children}</Component>;
}
