import { defineField } from "sanity";

/** Small field builders so the page schemas stay readable. */

export const str = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "string", description, validation: (rule) => rule.required() });

export const optStr = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "string", description });

export const txt = (name: string, title: string, rows = 3, description?: string) =>
  defineField({ name, title, type: "text", rows, description, validation: (rule) => rule.required() });

export const optTxt = (name: string, title: string, rows = 3, description?: string) =>
  defineField({ name, title, type: "text", rows, description });

export const img = (name: string, title: string, description?: string) =>
  defineField({
    name,
    title,
    type: "image",
    description,
    options: { hotspot: true },
    fields: [defineField({ name: "alt", title: "Alt text (for screen readers)", type: "string" })],
  });

export const link = (name: string, title: string) => defineField({ name, title, type: "link" });

export const links = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "array", of: [{ type: "link" }], description });

export const strings = (name: string, title: string, description?: string) =>
  defineField({ name, title, type: "array", of: [{ type: "string" }], description });

export const seo = () =>
  defineField({
    name: "seo",
    title: "Search & sharing (SEO)",
    type: "seo",
    options: { collapsible: true, collapsed: true },
  });

export const section = (name: string, title: string, fields: ReturnType<typeof defineField>[], collapsed = false) =>
  defineField({
    name,
    title,
    type: "object",
    options: { collapsible: true, collapsed },
    fields,
  });

export const slugField = (source = "title") =>
  defineField({
    name: "slug",
    title: "URL slug",
    type: "slug",
    description: "The page address. Click Generate, then keep it short.",
    options: { source, maxLength: 96 },
    validation: (rule) => rule.required(),
  });

export const toneList = (values: string[]) => ({
  list: values.map((value) => ({ title: value[0].toUpperCase() + value.slice(1), value })),
  layout: "radio" as const,
});
