import { BackToTop } from "./back-to-top";
import type { Profile } from "../content/portfolio";

export function SiteFooter({ profile }: { profile: Profile }) {
  return <footer className="footer"><div className="shell">
    <span>© {profile.year} {profile.name}</span>
    <BackToTop />
  </div></footer>;
}
