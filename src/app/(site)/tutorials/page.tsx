import { redirect } from "next/navigation";
import { getTutorials } from "@/sanity/lib/data";

/** /tutorials opens the newest lesson. All lessons are listed on /courses. */
export default async function TutorialsIndex() {
  const tutorials = await getTutorials();
  redirect(tutorials[0] ? `/tutorials/${tutorials[0].slug}` : "/courses");
}
