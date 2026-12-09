/**
 * Copies the site's built-in content into your Sanity dataset so you can start editing it.
 *
 *   npm run seed            create anything that doesn't exist yet (safe to re-run)
 *   npm run seed -- --force overwrite existing documents with the built-in content
 *
 * Needs NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local.
 */
import { existsSync, readFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { createClient } from "@sanity/client";
import * as defaults from "../src/sanity/lib/defaults.ts";

if (existsSync(".env.local")) process.loadEnvFile(".env.local");
else if (existsSync(".env")) process.loadEnvFile(".env");

const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const token = process.env.SANITY_API_WRITE_TOKEN;
const force = process.argv.includes("--force");

if (!projectId || !token) {
  console.error("Set NEXT_PUBLIC_SANITY_PROJECT_ID and SANITY_API_WRITE_TOKEN in .env.local first.");
  process.exit(1);
}

const client = createClient({ projectId, dataset, token, apiVersion: "2025-01-01", useCdn: false });

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };
type Img = { url: string; alt?: string };

const isImg = (value: unknown): value is Img =>
  typeof value === "object" && value !== null && typeof (value as Img).url === "string" && Object.keys(value).every((k) => k === "url" || k === "alt");

const uploaded = new Map<string, string>();

/** Uploads a local /public file once and returns its Sanity asset id. */
async function upload(url: string): Promise<string | undefined> {
  if (!url.startsWith("/")) return undefined;
  const cached = uploaded.get(url);
  if (cached) return cached;
  const file = resolve("public", url.slice(1));
  if (!existsSync(file)) return undefined;
  const asset = await client.assets.upload("image", readFileSync(file), { filename: basename(file) });
  uploaded.set(url, asset._id);
  return asset._id;
}

let keyCounter = 0;

/** Converts built-in data to Sanity shape: image refs, array keys, no read-only fields. */
async function convert(value: unknown): Promise<Json> {
  if (Array.isArray(value)) {
    const items = await Promise.all(value.map(convert));
    return items.map((item) =>
      typeof item === "object" && item !== null && !Array.isArray(item) ? { _key: `k${++keyCounter}`, ...item } : item,
    );
  }
  if (isImg(value)) {
    const ref = await upload(value.url);
    if (!ref) return null;
    return { _type: "image", asset: { _type: "reference", _ref: ref }, ...(value.alt ? { alt: value.alt } : {}) };
  }
  if (typeof value === "object" && value !== null) {
    const entries = await Promise.all(
      Object.entries(value).map(async ([k, v]) => [k, await convert(v)] as const),
    );
    return Object.fromEntries(entries.filter(([, v]) => v !== null));
  }
  return (value ?? null) as Json;
}

/** Dotted paths of every image in a document, e.g. "training.image". */
function imagePaths(value: Json, prefix = ""): Record<string, Json> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return {};
  if (value._type === "image") return { [prefix]: value };
  return Object.assign({}, ...Object.entries(value).map(([k, v]) => imagePaths(v, prefix ? `${prefix}.${k}` : k)));
}

async function save(doc: { _id: string; _type: string } & Record<string, Json>) {
  if (force) await client.createOrReplace(doc);
  else {
    await client.createIfNotExists(doc);
    // Existing documents keep their text; only images that are still empty get filled in.
    const images = imagePaths(doc);
    if (Object.keys(images).length) await client.patch(doc._id).setIfMissing(images).commit();
  }
  console.log(`  ${force ? "wrote" : "ensured"} ${doc._type} ${doc._id}`);
}

async function main() {
  console.log(`Seeding ${projectId}/${dataset}${force ? " (overwriting)" : ""}`);

  let order = 0;
  for (const project of defaults.defaultProjects) {
    const { slug, image, ...rest } = project;
    const body = (await convert({ ...rest, coverImage: image })) as Record<string, Json>;
    await save({ _id: `project-${slug}`, _type: "project", ...body, slug: { _type: "slug", current: slug }, order: (order += 10) });
  }

  order = 0;
  for (const tutorial of defaults.defaultTutorials) {
    const { slug, ...rest } = tutorial;
    const body = (await convert(rest)) as Record<string, Json>;
    await save({ _id: `tutorial-${slug}`, _type: "tutorial", ...body, slug: { _type: "slug", current: slug }, order: (order += 10) });
  }

  for (const post of defaults.defaultBlogPosts) {
    const { slug, title, category, publishedAt, summary, coverTone, coverImage } = post;
    const body = (await convert({ title, category, publishedAt, summary, coverTone, coverImage })) as Record<string, Json>;
    await save({ _id: `blogPost-${slug}`, _type: "blogPost", ...body, slug: { _type: "slug", current: slug } });
  }

  // Pages last: some of them reference the documents above.
  const singletons = {
    siteSettings: defaults.defaultSiteSettings,
    homePage: defaults.defaultHomePage,
    aboutPage: defaults.defaultAboutPage,
    contactPage: defaults.defaultContactPage,
    workPage: defaults.defaultWorkPage,
    blogPage: defaults.defaultBlogPage,
    coursesPage: defaults.defaultCoursesPage,
    tutorialSettings: defaults.defaultTutorialSettings,
  } as const;

  for (const [id, data] of Object.entries(singletons)) {
    const body = (await convert(data)) as Record<string, Json>;
    if (id === "homePage") {
      // Those lists are picked from the collections in the studio; empty means "show the latest".
      for (const [section, field] of [["selectedWork", "projects"], ["latestTutorials", "tutorials"]] as const) {
        const target = body[section] as Record<string, Json> | undefined;
        if (target) delete target[field];
      }
    }
    if (id === "coursesPage") {
      // The editor picks the featured tutorial as a reference rather than typing its slug.
      const featured = body.featured as Record<string, Json> | undefined;
      if (featured && typeof featured.tutorialSlug === "string") {
        featured.tutorial = { _type: "reference", _ref: `tutorial-${featured.tutorialSlug}` };
        delete featured.tutorialSlug;
      }
    }
    await save({ _id: id, _type: id, ...body });
  }

  console.log("Done. Open /studio to edit.");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
