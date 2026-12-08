import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/site/reveal";
import { pageMetadata } from "@/lib/metadata";
import { getContactPage } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getContactPage();
  return pageMetadata(page.seo, "Contact", page.intro);
}

export default async function ContactPage() {
  const page = await getContactPage();

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <span className="inline-block -rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold">
            {page.tag}
          </span>
          <h1 className="mt-5 whitespace-pre-line text-5xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            {page.heading}
          </h1>
          <p className="mt-6 max-w-xl whitespace-pre-line text-lg leading-relaxed">{page.intro}</p>

          <div className="mt-8 flex flex-col gap-4">
            <div className="rounded-3xl bg-white px-6 py-5 shadow-sm">
              <p className="font-bold">{page.emailCard.title}</p>
              <p>{page.emailCard.value}</p>
            </div>
            <div className="rounded-3xl bg-white px-6 py-5 shadow-sm">
              <p className="font-bold">{page.elsewhere.title}</p>
              <p className="flex flex-wrap gap-x-2">
                {page.elsewhere.links.map((link, i) => (
                  <span key={`${link.label}-${i}`}>
                    <Link href={link.href} className="underline underline-offset-4 hover:text-pop-pink">
                      {link.label}
                    </Link>
                    {i < page.elsewhere.links.length - 1 && <span aria-hidden> · </span>}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] bg-white p-6 shadow-xl sm:p-10">
            <ContactForm copy={page.form} />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
