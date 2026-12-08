"use client";

/**
 * Sanity Studio configuration. The Studio is served by this Next.js app at /studio.
 */
import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schemaTypes, singletons } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

const singletonIds = new Set(singletons.map((s) => s.id));
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "default",
  title: "Jereh Lomak — Portfolio",
  basePath: "/studio",
  projectId: projectId || "unconfigured",
  dataset,
  schema: {
    types: schemaTypes,
    // Page documents can't be created from the "+" menu; they already exist.
    templates: (templates) => templates.filter(({ schemaType }) => !singletonIds.has(schemaType)),
  },
  document: {
    // Page documents can't be deleted or duplicated.
    actions: (input, context) =>
      singletonIds.has(context.schemaType) ? input.filter(({ action }) => action && singletonActions.has(action)) : input,
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
