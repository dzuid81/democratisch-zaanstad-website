export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-01-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

/**
 * Controleert of Sanity CMS daadwerkelijk is geconfigureerd via .env.local.
 * Als dit false is, toont de website automatisch de realistische Zaanstad dummy-data.
 */
export const isSanityConfigured = Boolean(
  projectId && /^[a-z0-9-]+$/.test(projectId) && projectId !== "demo-project-id"
);
