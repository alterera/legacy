import { createClient } from "@sanity/client";

export const sanityClient = createClient({
  projectId: "gpkf7t8t", // Replace with your actual project ID
  dataset: "production",
  useCdn: false,
  apiVersion: "2024-03-15",
});
