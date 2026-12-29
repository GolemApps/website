import { products } from "./site-routes";
import { sectionMetadata } from "./section-metadata";
import { getBreadcrumbs } from "./breadcrumbs";
import faqData from "./product-faq.json";
import screenshotData from "./screenshot-manifest.json";

const origin = "https://utilitysoftlabs.com";
const faq: Record<string, { question: string; answer: string }[]> = faqData;
const screenshots: Record<string, { src: string }[]> = screenshotData;

export function structuredData(route: string, title: string, description: string) {
  const url = origin + route;
  const organizationId = origin + "/#organization";
  const graph: object[] = [{
    "@type": "Organization", "@id": organizationId, name: "UtilitySoft Labs",
    url: origin + "/", logo: origin + "/utilitysoft_labs_icon.png",
  }];
  if (route === "/") graph.push({
    "@type": "WebSite", "@id": origin + "/#website", url,
    name: "UtilitySoft Labs", publisher: { "@id": organizationId },
  });
  const product = products.find(([path]) => path === route);
  if (product) {
    graph.push({
      "@type": "SoftwareApplication", "@id": url + "#app", name: product[1],
      description, operatingSystem: "Android", applicationCategory: "UtilitiesApplication",
      url, installUrl: "https://play.google.com/store/apps/details?id=" + product[2],
      author: { "@id": organizationId },
      screenshot: screenshots[route]?.map(image => origin + image.src),
    });
    if (faq[route]?.length) graph.push({
      "@type": "FAQPage", "@id": url + "#faq",
      mainEntity: faq[route].map(({ question, answer }) => ({
        "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    });
  }
  if (sectionMetadata[route]) {
    graph.push({ "@type": "WebPage", "@id": url + "#webpage", url, name: title, description,
      publisher: { "@id": organizationId } });
    if (route.startsWith("/guides/")) graph.push({
      "@type": "Article", "@id": url + "#article", headline: sectionMetadata[route].title,
      description, mainEntityOfPage: { "@id": url + "#webpage" },
      author: { "@id": organizationId }, publisher: { "@id": organizationId },
    });
  }
  const crumbs = getBreadcrumbs(route);
  if (crumbs.length) graph.push({
    "@type": "BreadcrumbList", "@id": url + "#breadcrumbs",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem", position: index + 1, name: crumb.name, item: origin + crumb.path,
    })),
  });
  return { "@context": "https://schema.org", "@graph": graph };
}
