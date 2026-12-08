import type { SchemaTypeDefinition } from "sanity";
import { codeBlockType, linkType, seoType } from "./objects";
import { singletonTypes } from "./pages";
import { blogPost, project, tutorial } from "./collections";

export const schemaTypes: SchemaTypeDefinition[] = [
  linkType,
  seoType,
  codeBlockType,
  ...singletonTypes,
  project,
  tutorial,
  blogPost,
];

/** Page documents that exist exactly once. Their IDs equal their type names. */
export const singletons: { id: string; title: string }[] = singletonTypes.map((type) => ({
  id: type.name,
  title: type.title ?? type.name,
}));
