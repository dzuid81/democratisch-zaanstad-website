"use client";

import { visionTool } from "@sanity/vision";
import { Images, LayoutDashboard } from "lucide-react";
import { defineConfig, definePlugin } from "sanity";
import { structureTool } from "sanity/structure";
import { DashboardTool } from "./src/sanity/components/DashboardTool";
import { MediaLibraryTool } from "./src/sanity/components/MediaLibraryTool";
import { StudioLogo, StudioNavbar } from "./src/sanity/components/StudioNavbar";
import { apiVersion, dataset, projectId } from "./src/sanity/env";
import { schema } from "./src/sanity/schemaTypes";
import { structure } from "./src/sanity/structure";
import { dzStudioTheme } from "./src/sanity/theme";

const dzDashboardPlugin = definePlugin({
  name: "dz-dashboard",
  tools: [
    {
      name: "overzicht",
      title: "Overzicht",
      icon: LayoutDashboard,
      component: DashboardTool,
    },
  ],
});

const dzMediaLibraryPlugin = definePlugin({
  name: "dz-media-library",
  tools: [
    {
      name: "media",
      title: "Mediabibliotheek",
      icon: Images,
      component: MediaLibraryTool,
    },
  ],
});

const isDev = process.env.NODE_ENV === "development";

export default defineConfig({
  basePath: "/studio",
  name: "democratisch-zaanstad",
  title: "Democratisch Zaanstad CMS",
  projectId: projectId || "demo-project-id",
  dataset,
  theme: dzStudioTheme,
  studio: {
    components: {
      logo: StudioLogo,
      navbar: StudioNavbar,
    },
  },
  schema,
  plugins: [
    dzDashboardPlugin(),
    structureTool({ name: "beheer", title: "Inhoud beheren", structure }),
    dzMediaLibraryPlugin(),
    ...(isDev
      ? [visionTool({ defaultApiVersion: apiVersion, title: "GROQ Verkenner" })]
      : []),
  ],
});
