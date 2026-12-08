import { defineArrayMember, defineField, defineType } from "sanity";
import { img, optStr, optTxt, slugField, str, strings, toneList, txt } from "./helpers";

export const project = defineType({
  name: "project",
  title: "Project",
  type: "document",
  fields: [
    str("title", "Project name"),
    slugField(),
    defineField({
      name: "order",
      title: "Order",
      type: "number",
      description: "Smaller numbers come first (1, 2, 3...).",
      initialValue: 10,
    }),
    strings("tags", "Tags", "Shown under the project on the cards, like Fintech then Salesforce."),
    defineField({
      name: "dot",
      title: "Tag dot colour",
      type: "string",
      options: toneList(["mint", "pink", "sky", "yellow"]),
      initialValue: "mint",
    }),
    defineField({
      name: "coverColor",
      title: "Card background colour",
      type: "string",
      description: "Shows behind the cover image.",
      options: toneList(["yellow", "pink", "mint", "sky", "ink"]),
      initialValue: "yellow",
    }),
    txt("blurb", "One-line description", 2, "Shown on the project cards."),
    img("coverImage", "Cover image", "16:9 works best. Used on cards and at the top of the project page."),
    optTxt("outcome", "Outcome summary", 2, "One sentence on the result. Shown under the project title."),
    optStr("role", "Role"),
    optStr("timeline", "Timeline"),
    optStr("stack", "Stack / tools used"),
    optTxt("challenge", "The challenge", 6),
    optTxt("solution", "The solution", 6),
    img("heroImage", "Large hero image (optional)", "Leave empty to reuse the cover image."),
    defineField({
      name: "screens",
      title: "Screenshots",
      type: "array",
      description: "Shown side by side under the challenge and solution. Two work best.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text (for screen readers)", type: "string" })],
        }),
      ],
    }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "blurb", media: "coverImage" } },
});

export const tutorial = defineType({
  name: "tutorial",
  title: "Tutorial",
  type: "document",
  fields: [
    str("title", "Title"),
    slugField(),
    str("category", "Topic", "Must match one of the filter buttons on the Tutorials & courses page (like Salesforce)."),
    str("duration", "Length (e.g. 12 min)"),
    defineField({ name: "publishedAt", title: "Published on", type: "date", initialValue: () => new Date().toISOString().slice(0, 10) }),
    defineField({ name: "order", title: "Order", type: "number", description: "Smaller numbers come first.", initialValue: 10 }),
    defineField({
      name: "thumbTone",
      title: "Thumbnail colour",
      type: "string",
      description: "Used when there's no thumbnail image.",
      options: toneList(["ink", "pink", "yellow", "mint", "sky"]),
      initialValue: "ink",
    }),
    img("thumbnail", "Thumbnail image (optional)"),
    optTxt("description", "Short description", 3, "What will people learn?"),
    defineField({
      name: "videoUrl",
      title: "Video link",
      type: "url",
      description: "A YouTube or Vimeo link. Leave empty if there's no video yet.",
    }),
    strings("learn", "What you'll learn", "One short point per item."),
    optTxt("codeSample", "Code sample", 10),
    strings("lessons", "Lessons in this course", "Titles shown in the \"In this course\" list."),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "thumbnail" } },
});

export const blogPost = defineType({
  name: "blogPost",
  title: "Blog post",
  type: "document",
  fields: [
    str("title", "Title"),
    slugField(),
    str("category", "Category"),
    defineField({
      name: "publishedAt",
      title: "Published on",
      type: "date",
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (rule) => rule.required(),
    }),
    txt("summary", "Summary", 2, "Two lines shown on the blog page."),
    defineField({
      name: "coverTone",
      title: "Cover colour",
      type: "string",
      description: "Used when there's no cover image.",
      options: toneList(["ink", "pink", "yellow", "mint", "sky"]),
      initialValue: "ink",
    }),
    img("coverImage", "Cover image (optional)"),
    defineField({
      name: "body",
      title: "Post",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [
            { title: "Paragraph", value: "normal" },
            { title: "Heading", value: "h2" },
            { title: "Subheading", value: "h3" },
            { title: "Quote", value: "blockquote" },
          ],
          lists: [{ title: "Bulleted", value: "bullet" }, { title: "Numbered", value: "number" }],
          marks: {
            decorators: [
              { title: "Bold", value: "strong" },
              { title: "Italic", value: "em" },
              { title: "Code", value: "code" },
            ],
            annotations: [
              {
                name: "link",
                type: "object",
                title: "Link",
                fields: [defineField({ name: "href", type: "url", title: "Web address" })],
              },
            ],
          },
        }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({ name: "alt", title: "Alt text (for screen readers)", type: "string" }),
            defineField({ name: "caption", title: "Caption", type: "string" }),
          ],
        }),
        defineArrayMember({ type: "codeBlock" }),
      ],
    }),
  ],
  orderings: [{ title: "Newest first", name: "dateDesc", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: { select: { title: "title", subtitle: "category", media: "coverImage" } },
});
