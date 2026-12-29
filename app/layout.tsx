import type { Metadata } from "next";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import { Header } from "@/components/header";
import { ThemePicker } from "@/components/theme-picker";
import { defaultTheme, site, themes } from "@/lib/site";

const live = process.env.NEXT_PUBLIC_SITE_LIVE === "true";
const showPicker = process.env.NEXT_PUBLIC_HIDE_THEME_PICKER !== "true";

export const metadata: Metadata = {
  title: { default: `${site.name} | Pond building and care in Laurel, DE`, template: `%s | ${site.name}` },
  description: "Pond and waterfall building, cleaning and repair from Laurel, Delaware. Call or text 302-265-8062.",
  robots: live ? undefined : { index: false, follow: false },
};

// Applies the saved theme before the page paints.
const restoreTheme = `try{var t=localStorage.getItem("theme");if(${JSON.stringify(themes.map((t) => t.id))}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;

const business = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: site.name,
  telephone: "+1-302-265-8062",
  email: site.email,
  address: { "@type": "PostalAddress", addressLocality: "Laurel", addressRegion: "DE", addressCountry: "US" },
  sameAs: [site.facebook, site.instagram],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme={defaultTheme} suppressHydrationWarning>
      <head>
        {showPicker && <script dangerouslySetInnerHTML={{ __html: restoreTheme }} />}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        {showPicker && <ThemePicker />}
      </body>
    </html>
  );
}
