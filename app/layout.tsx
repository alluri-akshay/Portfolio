import { MotionPreferences } from "./components/motion-preferences";
import { PageFocus } from "./components/page-focus";
import { ThemePreferences } from "./components/theme-preferences";
import { themeInitScript } from "./lib/theme";
import { motionInitScript } from "./lib/motion-preference";
import "@fontsource-variable/manrope";
import "./globals.css";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><head><meta name="google-site-verification" content="UHpwb5eexSvUJSpV4bzwW8HDCUgf9LL9cuGU2c2-FMA" /><script id="portfolio-theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} /><script id="portfolio-motion-init" dangerouslySetInnerHTML={{ __html: motionInitScript }} /></head><body><ThemePreferences><MotionPreferences><PageFocus /><a className="skipLink" href="#main-content">Skip to content</a>{children}</MotionPreferences></ThemePreferences></body></html>;
}
