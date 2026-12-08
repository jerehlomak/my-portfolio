import type { StructureResolver } from "sanity/structure";
import { singletons } from "@/sanity/schemaTypes";

const singletonTitles: Record<string, string> = {
  siteSettings: "Header & footer (site settings)",
  homePage: "Home page",
  aboutPage: "About page",
  contactPage: "Contact page",
  workPage: "Work page & project labels",
  blogPage: "Blog page",
  coursesPage: "Tutorials & courses page",
  tutorialSettings: "Tutorial page labels",
};

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Content")
    .items([
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items(
              singletons.map(({ id, title }) =>
                S.listItem()
                  .id(id)
                  .title(singletonTitles[id] ?? title)
                  .child(S.document().schemaType(id).documentId(id).title(singletonTitles[id] ?? title)),
              ),
            ),
        ),
      S.divider(),
      S.documentTypeListItem("project").title("Projects"),
      S.documentTypeListItem("tutorial").title("Tutorials"),
      S.documentTypeListItem("blogPost").title("Blog posts"),
    ]);
