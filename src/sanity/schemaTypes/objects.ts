import { defineField, defineType } from "sanity";

export const linkType = defineType({
  name: "link",
  title: "Link",
  type: "object",
  fields: [
    defineField({ name: "label", title: "Text", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "href",
      title: "Address",
      type: "string",
      description: "A page on this site (like /work or /contact) or a full web address (https://...).",
      validation: (rule) => rule.required(),
    }),
  ],
  preview: { select: { title: "label", subtitle: "href" } },
});

export const seoType = defineType({
  name: "seo",
  title: "SEO",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      description: "Shown in the browser tab and search results.",
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Shown under the title in search results. Around 150 characters works best.",
      validation: (rule) => rule.max(200),
    }),
  ],
});

export const codeBlockType = defineType({
  name: "codeBlock",
  title: "Code block",
  type: "object",
  fields: [
    defineField({ name: "code", title: "Code", type: "text", rows: 8, validation: (rule) => rule.required() }),
    defineField({ name: "language", title: "Language (optional)", type: "string" }),
  ],
  preview: { select: { title: "language", subtitle: "code" }, prepare: ({ title, subtitle }) => ({ title: title || "Code", subtitle }) },
});
