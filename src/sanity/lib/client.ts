import { createClient } from "next-sanity";
import { createImageUrlBuilder } from "@sanity/image-url";
import { apiVersion, dataset, isSanityConfigured, projectId } from "../env";

export const client = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: true,
    })
  : null;

const builder = client ? createImageUrlBuilder(client) : null;

export function urlForImage(source: unknown): string | null {
  if (!builder || !source) return null;
  try {
    return builder.image(source as Parameters<typeof builder.image>[0]).url();
  } catch {
    return null;
  }
}
