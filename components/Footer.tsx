import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { SocialLinks } from "@/components/social-icons";

const socialsRecord = Object.fromEntries(
  siteConfig.socials.map((s) => [s.platform, s.url])
) as Record<string, string>;

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="hairline-t bg-surface">
      <div className="mx-auto max-w-content px-5 py-16 md:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-md">
            <div className="font-display text-2xl font-semibold tracking-tightest text-contrast">
              {siteConfig.brandName}
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">
              {siteConfig.tagline} Built in {siteConfig.contact.location}.
            </p>
            <a
              href={siteConfig.cta.href}
              className="mt-6 inline-flex rounded-full bg-contrast px-5 py-2.5 text-sm font-medium text-paper transition-opacity hover:opacity-85"
            >
              {siteConfig.cta.label}
            </a>
          </div>

          <div className="flex flex-col gap-6">
            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {siteConfig.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-ink/70 transition-colors hover:text-contrast"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <SocialLinks socials={socialsRecord} className="text-contrast" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-hairline pt-6 text-xs text-ink/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {siteConfig.brandName}. All rights reserved.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="transition-colors hover:text-contrast">
              Privacy
            </Link>
            <Link href="/terms" className="transition-colors hover:text-contrast">
              Terms
            </Link>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="transition-colors hover:text-contrast"
            >
              {siteConfig.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
