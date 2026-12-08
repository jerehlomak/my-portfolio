"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { SiteSettings } from "@/sanity/lib/types";
import { Button } from "@/components/ui/button";

export function Header({ settings }: { settings: SiteSettings }) {
  const { navLinks, headerCta, brandName, initials } = settings;
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl">
        <div className="flex items-center justify-between rounded-full bg-white px-4 py-3 shadow-sm sm:px-6">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
              <span className="hidden size-10 items-center justify-center rounded-full bg-ink font-heading text-sm font-bold text-pop-yellow sm:flex">
                {initials}
              </span>
              <span className="font-heading text-lg font-bold">{brandName}</span>
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-semibold md:flex" aria-label="Main">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href} className="transition-colors hover:text-pop-pink">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <Button
            render={<Link href={headerCta.href} />}
            nativeButton={false}
            className="hidden h-10 rounded-full bg-pop-pink px-5 font-bold text-ink hover:bg-pop-pink/90 md:inline-flex"
          >
            {headerCta.label}
          </Button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex size-10 items-center justify-center rounded-full bg-ink text-white md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.nav
              aria-label="Mobile"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="absolute inset-x-0 top-full mt-2 flex flex-col gap-1 rounded-3xl bg-white p-3 shadow-xl md:hidden"
            >
              {[...navLinks, headerCta].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 font-semibold hover:bg-sky-pale"
                >
                  {link.label}
                </Link>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
