import { products } from "./site-routes";
import { sectionMetadata } from "./section-metadata";

export type Crumb = { name: string; path: string };
export function getBreadcrumbs(route: string): Crumb[] {
  if (route === "/") return [];
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }];
  const product = products.find(([path]) => path === route || route.startsWith(path + "/"));
  if (product) {
    crumbs.push({ name: "App catalog", path: "/apps" }, { name: product[1], path: product[0] });
    if (route !== product[0]) crumbs.push({ name: route.endsWith("/terms") ? "Terms of Use" : "Privacy Policy", path: route });
  } else if (route.startsWith("/guides/") && sectionMetadata[route]) {
    crumbs.push({ name: "Guides", path: "/guides" }, { name: sectionMetadata[route].title, path: route });
  } else if (sectionMetadata[route]) {
    crumbs.push({ name: sectionMetadata[route].title, path: route });
  } else if (route.startsWith("/recover-deleted-messages/")) {
    crumbs.push({ name: "Recover Deleted Messages " + (route.endsWith("/terms") ? "Terms of Use" : "Privacy Policy"), path: route });
  }
  return crumbs.length > 1 ? crumbs : [];
}
