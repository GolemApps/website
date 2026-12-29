import { guideTitles, products } from "./site-routes";

export const sectionMetadata: Record<string, { title: string; description: string }> = {
  "/apps": { title: "Android App Catalog", description: "Browse UtilitySoft Labs Android apps for scanning, document signing, photos, battery monitoring and more." },
  "/guides": { title: "Android App Guides", description: "Find practical step-by-step guides for UtilitySoft Labs Android applications." },
  "/about": { title: "About UtilitySoft Labs", description: "Learn about UtilitySoft Labs and explore its catalog of Android utility applications." },
  "/contact": { title: "Contact UtilitySoft Labs", description: "Contact UtilitySoft Labs for Android app support and product questions." },
};
for (const [path, name] of products) {
  sectionMetadata["/guides" + path] = {
    title: guideTitles[path],
    description: "Follow the Android guide for " + name + ", including steps, practical tips and limitations.",
  };
}
