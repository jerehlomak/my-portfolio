import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/site/reveal";
import { CmsImage } from "@/components/site/cms-image";
import { VideoEmbed } from "@/components/site/video-embed";
import { getTutorial, getTutorialSettings, getTutorials } from "@/sanity/lib/data";

export async function generateStaticParams() {
  const tutorials = await getTutorials();
  return tutorials.map((tutorial) => ({ slug: tutorial.slug }));
}

export async function generateMetadata(props: PageProps<"/tutorials/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const tutorial = await getTutorial(slug);
  if (!tutorial) return {};
  return { title: tutorial.title, description: tutorial.description };
}

export default async function TutorialPage(props: PageProps<"/tutorials/[slug]">) {
  const { slug } = await props.params;
  const [tutorial, settings, all] = await Promise.all([getTutorial(slug), getTutorialSettings(), getTutorials()]);
  if (!tutorial) notFound();

  // "In this course": the lessons written on this tutorial, or else the other tutorials.
  const lessons = tutorial.lessons.length
    ? tutorial.lessons.map((title) => ({ title, href: undefined as string | undefined }))
    : all.map((t) => ({ title: t.title, href: `/tutorials/${t.slug}` }));

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-8">
        <article>
          <Reveal>
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-[2rem] bg-ink text-2xl font-semibold text-pop-yellow shadow-xl">
              {tutorial.videoUrl ? (
                <VideoEmbed url={tutorial.videoUrl} title={tutorial.title} />
              ) : tutorial.thumbnail ? (
                <CmsImage image={tutorial.thumbnail} fallbackAlt={tutorial.title} width={1400} priority />
              ) : (
                settings.videoPlaceholder
              )}
            </div>
          </Reveal>

          <div className="mt-6 flex flex-wrap gap-3">
            <span className="-rotate-2 rounded-lg bg-pop-yellow px-3 py-1.5 font-heading text-sm font-bold">
              {tutorial.category}
            </span>
            <span className="rotate-1 rounded-lg bg-white px-3 py-1.5 font-heading text-sm font-bold">
              {tutorial.duration}
            </span>
          </div>
          <h1 className="mt-4 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">{tutorial.title}</h1>
          {tutorial.description && <p className="mt-4 whitespace-pre-line text-lg">{tutorial.description}</p>}

          {tutorial.learn.length > 0 && (
            <section className="mt-12">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{settings.learnTitle}</h2>
              <ul className="mt-4 rounded-3xl bg-white px-6 shadow-sm sm:px-8">
                {tutorial.learn.map((point, i) => (
                  <li key={i} className="border-b border-sky-pale py-4 text-lg last:border-b-0">
                    {point}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tutorial.codeSample && (
            <section className="mt-12">
              <h2 className="text-3xl font-extrabold sm:text-4xl">{settings.codeTitle}</h2>
              <pre className="mt-4 overflow-x-auto rounded-3xl bg-ink px-6 py-6 font-mono text-sm text-pop-mint sm:px-8">
                <code>{tutorial.codeSample}</code>
              </pre>
            </section>
          )}
        </article>

        <aside className="flex flex-col gap-6 lg:sticky lg:top-28">
          <Reveal>
            <section className="rounded-[2rem] bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold sm:text-3xl">{settings.courseTitle}</h2>
              <ol className="mt-4">
                {lessons.map((lesson, i) => (
                  <li key={`${lesson.title}-${i}`} className="border-b border-sky-pale last:border-b-0">
                    {lesson.href ? (
                      <Link href={lesson.href} className="block py-3 font-semibold hover:text-pop-pink">
                        {i + 1}. {lesson.title}
                      </Link>
                    ) : (
                      <p className="py-3 font-semibold">
                        {i + 1}. {lesson.title}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <Reveal delay={0.08}>
            <section className="rounded-[2rem] bg-pop-yellow p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold sm:text-3xl">{settings.liveHelp.title}</h2>
              <p className="mt-4">{settings.liveHelp.body}</p>
              <Button
                render={<Link href={settings.liveHelp.buttonHref} />}
                nativeButton={false}
                className="mt-5 h-14 rounded-full bg-ink px-8 text-base font-bold text-white hover:bg-ink/90"
              >
                {settings.liveHelp.buttonLabel}
              </Button>
            </section>
          </Reveal>
        </aside>
      </div>
    </div>
  );
}
