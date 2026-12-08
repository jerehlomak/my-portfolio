import type { Metadata } from "next";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { thumbTones } from "@/lib/tones";
import { pageMetadata } from "@/lib/metadata";
import { Reveal } from "@/components/site/reveal";
import { PageIntro } from "@/components/site/page-intro";
import { CmsImage } from "@/components/site/cms-image";
import { getBlogPage, getBlogPosts } from "@/sanity/lib/data";
import { formatDate } from "@/lib/format";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getBlogPage();
  return pageMetadata(page.seo, "Blog", page.intro);
}

export default async function BlogPage() {
  const [page, posts] = await Promise.all([getBlogPage(), getBlogPosts()]);

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <PageIntro tag={page.tag} heading={page.heading} intro={page.intro} />

        {posts.length === 0 ? (
          <p className="mt-12 text-lg">{page.emptyMessage}</p>
        ) : (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:gap-6">
            {posts.map((post, i) => (
              <li key={post.slug}>
                <Reveal delay={(i % 2) * 0.08} className="h-full">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="block h-full overflow-hidden rounded-[2rem] bg-white shadow-sm transition-transform hover:-translate-y-1"
                  >
                    <div
                      className={cn(
                        "relative h-48 sm:h-56 lg:h-64",
                        thumbTones[post.coverTone],
                      )}
                    >
                      <CmsImage image={post.coverImage} fallbackAlt={post.title} width={1000} />
                    </div>
                    <div className="p-6 sm:p-7">
                      <p className="text-sm font-semibold">
                        {[post.category, formatDate(post.publishedAt)].filter(Boolean).join(" · ")}
                      </p>
                      <h2 className="mt-1 text-2xl font-extrabold sm:text-3xl">{post.title}</h2>
                      <p className="mt-2 text-ink/80">{post.summary}</p>
                    </div>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
