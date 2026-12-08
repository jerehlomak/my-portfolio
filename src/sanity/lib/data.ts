import { sanityFetch } from "@/sanity/lib/fetch";
import * as q from "@/sanity/lib/queries";
import * as d from "@/sanity/lib/defaults";
import type {
  AboutPageData,
  BlogPageData,
  BlogPostCardData,
  BlogPostData,
  ContactPageData,
  CoursesPageData,
  HomePageData,
  ProjectCardData,
  ProjectData,
  SiteSettings,
  TutorialCardData,
  TutorialData,
  TutorialSettingsData,
  WorkPageData,
} from "@/sanity/lib/types";

/** Sanity returns null for empty fields; the app uses undefined for "not set". */
function clean<T>(value: T): T {
  if (value === null) return undefined as T;
  if (Array.isArray(value)) return value.map(clean) as T;
  if (typeof value === "object" && value !== undefined) {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .filter(([, v]) => v !== null)
        .map(([k, v]) => [k, clean(v)]),
    ) as T;
  }
  return value;
}

/**
 * A page document from Sanity replaces the built-in one section by section, so a section that is
 * missing entirely still renders, but a field an editor clears stays cleared.
 */
async function loadPage<T extends object>(query: string, fallback: T): Promise<T> {
  const raw = await sanityFetch<T>(query);
  if (!raw) return fallback;
  return { ...fallback, ...clean(raw) };
}

async function loadList<T>(query: string, fallback: T[]): Promise<T[]> {
  const raw = await sanityFetch<T[]>(query);
  return raw ? clean(raw) : fallback;
}

async function loadOne<T>(query: string, slug: string, fallback: T | undefined): Promise<T | undefined> {
  const raw = await sanityFetch<T>(query, { slug });
  return raw ? clean(raw) : fallback;
}

export const getSiteSettings = (): Promise<SiteSettings> => loadPage(q.siteSettingsQuery, d.defaultSiteSettings);
export const getHomePage = (): Promise<HomePageData> => loadPage(q.homePageQuery, d.defaultHomePage);
export const getAboutPage = (): Promise<AboutPageData> => loadPage(q.aboutPageQuery, d.defaultAboutPage);
export const getContactPage = (): Promise<ContactPageData> => loadPage(q.contactPageQuery, d.defaultContactPage);
export const getWorkPage = (): Promise<WorkPageData> => loadPage(q.workPageQuery, d.defaultWorkPage);
export const getBlogPage = (): Promise<BlogPageData> => loadPage(q.blogPageQuery, d.defaultBlogPage);
export const getCoursesPage = (): Promise<CoursesPageData> => loadPage(q.coursesPageQuery, d.defaultCoursesPage);
export const getTutorialSettings = (): Promise<TutorialSettingsData> =>
  loadPage(q.tutorialSettingsQuery, d.defaultTutorialSettings);

export const getProjects = (): Promise<ProjectCardData[]> => loadList(q.projectsQuery, d.defaultProjects);
export const getProject = (slug: string): Promise<ProjectData | undefined> =>
  loadOne(q.projectQuery, slug, d.defaultProjects.find((p) => p.slug === slug));

export const getTutorials = (): Promise<TutorialCardData[]> => loadList(q.tutorialsQuery, d.defaultTutorials);
export const getTutorial = (slug: string): Promise<TutorialData | undefined> =>
  loadOne(q.tutorialQuery, slug, d.defaultTutorials.find((t) => t.slug === slug));

export const getBlogPosts = (): Promise<BlogPostCardData[]> => loadList(q.blogPostsQuery, d.defaultBlogPosts);
export const getBlogPost = (slug: string): Promise<BlogPostData | undefined> =>
  loadOne(q.blogPostQuery, slug, d.defaultBlogPosts.find((p) => p.slug === slug));
