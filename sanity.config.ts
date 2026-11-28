"use client";

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  name: "democratisch-zaanstad",
  title: "Democratisch Zaanstad CMS",
  projectId: projectId || "demo-project-id",
  dataset,
  schema,
  plugins: [
    structureTool({ structure, title: "Beheer" }),
    visionTool({ defaultApiVersion: apiVersion, title: "GROQ Verkenner" }),
  ],
});
