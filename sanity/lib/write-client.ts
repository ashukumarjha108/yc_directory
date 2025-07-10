// import { createClient } from "next-sanity";

// export const writeClient = createClient({
//   projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
//   dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
//   token: process.env.SANITY_API_WRITE_TOKEN,
//   apiVersion: "2024-06-01",
//   useCdn: false,
// });


// write-client.ts (for POST API route)
import { createClient } from "next-sanity";

export const writeClient = createClient({
  projectId: "gt1akxfq",
  dataset: "yc_directory",
  apiVersion: "2024-06-01",
  useCdn: false,
  token: process.env.SANITY_API_WRITE_TOKEN,
});


