import type { Metadata } from "next";
import { CourseBrowser } from "@/components/courses/course-browser";
import { PageIntro } from "@/components/site/page-intro";
import { pageMetadata } from "@/lib/metadata";
import { getCoursesPage, getTutorials } from "@/sanity/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const page = await getCoursesPage();
  return pageMetadata(page.seo, "Tutorials & courses", page.intro);
}

export default async function CoursesPage() {
  const [page, tutorials] = await Promise.all([getCoursesPage(), getTutorials()]);

  return (
    <div className="px-4 pb-8 pt-10 sm:px-6 lg:px-8 lg:pt-14">
      <div className="mx-auto max-w-7xl">
        <PageIntro tag={page.tag} heading={page.heading} intro={page.intro} />
        <CourseBrowser page={page} tutorials={tutorials} />
      </div>
    </div>
  );
}
