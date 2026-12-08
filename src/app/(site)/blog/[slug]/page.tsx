import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { PortableText, type PortableTextComponents } from "next-sanity";
import { cn } from "@/lib/utils";
import { thumbTones } from "@/lib/tones";
import { formatDate } from "@/lib/format";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import { getBlogPage, getBlogPost, getBlogPosts } from "@/sanity/lib/data";

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata(props: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const post = await getBlogPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.summary };
}

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="mt-10 text-3xl font-extrabold sm:text-4xl">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 text-2xl font-extrabold">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="mt-6 rounded-3xl border-l-8 border-pop-pink bg-white px-6 py-4 text-lg font-semibold">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p className="mt-5 text-lg leading-relaxed">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="mt-5 list-disc space-y-2 pl-6 text-lg">{children}</ul>,
    number: ({ children }) => <ol className="mt-5 list-decimal space-y-2 pl-6 text-lg">{children}</ol>,
  },
  marks: {
    code: ({ children }) => <code className="rounded-md bg-white px-1.5 py-0.5 font-mono text-[0.9em]">{children}</code>,
    link: ({ children, value }) => (
      <a href={value?.href} className="font-semibold underline underline-offset-4 hover:text-pop-pink">
        {children}
      </a>
    ),
  },
  types: {
    codeBlock: ({ value }) => (
      <pre className="mt-6 overflow-x-auto rounded-3xl bg-ink px-6 py-6 font-mono text-sm text-pop-mint sm:px-8">
        <code>{value?.code}</code>
      </pre>
    ),
    image: ({ value }) => {
      const url: string | undefined = value?.url;
      if (!url) return null;
      return (
        <figure className="mt-6">
          <div className="relative aspect-video overflow-hidden rounded-[2rem] bg-white">
            <CmsImage image={{ url, alt: value?.alt }} width={1400} />
          </div>
          {value?.caption && <figcaption className="mt-2 text-center text-sm">{value.caption}</figcaption>}
        </figure>
      );
    },
  },
};

export default async function BlogPostPage(props: PageProps<"/blog/[slug]">) {
  const { slug } = await props.params;
  const [post, page] = await Promise.all([getBlogPost(slug), getBlogPage()]);
  if (!post) notFound();

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-12">
      <article className="mx-auto max-w-3xl">
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-semibold underline underline-offset-4 hover:text-pop-pink"
        >
          <ArrowLeft className="size-4" /> {page.postBackLabel}
        </Link>

        <Reveal>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="-rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold">
              {post.category}
            </span>
            {post.publishedAt && (
              <span className="rotate-1 rounded-lg bg-white px-3 py-1.5 font-heading text-sm font-bold">
                {formatDate(post.publishedAt)}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{post.title}</h1>
          <p className="mt-4 text-lg">{post.summary}</p>
        </Reveal>

        {post.coverImage && (
          <div
            className={cn(
              "relative mt-8 aspect-video overflow-hidden rounded-[2rem] shadow-xl",
              thumbTones[post.coverTone],
            )}
          >
            <CmsImage image={post.coverImage} fallbackAlt={post.title} width={1400} priority />
          </div>
        )}

        <div className="mt-6">
          <PortableText value={post.body} components={components} />
        </div>
      </article>
    </div>
  );
}
