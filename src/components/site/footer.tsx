import Link from "next/link";
import type { SiteSettings } from "@/sanity/lib/types";

export function Footer({ settings }: { settings: SiteSettings }) {
  return (
    <footer className="px-4 pb-10 pt-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl border-t border-ink/20 pt-8">
        <p className="text-sm font-semibold">{settings.footerCredit}</p>
        <ul className="mt-4 hidden flex-wrap gap-x-6 gap-y-2 text-sm font-semibold md:flex">
          {settings.footerLinks.map((link) => (
            <li key={`${link.label}-${link.href}`}>
              <Link href={link.href} className="underline underline-offset-4 hover:text-pop-pink">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
