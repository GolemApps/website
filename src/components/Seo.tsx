import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";
import { products, publicRoutes } from "../site-routes";
import productSeo from "../product-seo.json";
import { sectionMetadata } from "../section-metadata";

const origin = "https://utilitysoftlabs.com";
const homeDescription = "Explore UtilitySoft Labs Android apps for QR scanning, battery monitoring, GPS photos, document signing and everyday tasks.";
const metadata: Record<string, { title: string; description: string }> = productSeo;

export default function Seo() {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/$/, "") || "/";
  if (!publicRoutes.includes(route)) return <Helmet><meta name="robots" content="noindex" /></Helmet>;
  const url = origin + route;
  const product = products.find(([path]) => path === route);
  const section = sectionMetadata[route];
  const legalProduct = products.find(([path]) => route.startsWith(path + "/"));
  const legalName = legalProduct?.[1] ?? "Recover Deleted Messages";
  const legalType = route.endsWith("/privacy-policy") ? "Privacy Policy" : "Terms of Use";
  const legalTitle = `${legalName} ${legalType} — UtilitySoft Labs`;
  const title = section ? section.title + " — UtilitySoft Labs" : product ? metadata[route]?.title ?? product[1] + " — UtilitySoft Labs" : route === "/" ? "UtilitySoft Labs — Android Utility Apps" : legalTitle;
  const description = section ? section.description : product ? metadata[route]?.description ?? `${product[1]} for Android by UtilitySoft Labs.` : route === "/" ? homeDescription : `Read the ${legalType} for ${legalName}, an Android app by UtilitySoft Labs.`;
  const organization = { "@type": "Organization", "@id": origin + "/#organization", name: "UtilitySoft Labs", url: origin + "/" };
  const graph: object[] = [organization];
  if (route === "/") graph.push({ "@type": "WebSite", url, name: "UtilitySoft Labs", publisher: { "@id": organization["@id"] } });
  if (section) graph.push({ "@type": "WebPage", url, name: title, description, publisher: { "@id": organization["@id"] } });
  if (product) {
    graph.push({ "@type": "SoftwareApplication", name: product[1], operatingSystem: "Android", applicationCategory: "UtilitiesApplication", url,
      installUrl: "https://play.google.com/store/apps/details?id=" + product[2], author: { "@id": organization["@id"] } });
    graph.push({ "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: origin + "/" },
      { "@type": "ListItem", position: 2, name: product[1], item: url },
    ] });
  }
  return <Helmet>
    {route !== "/" && <title>{title}</title>}
    {route !== "/" && <meta name="description" content={description} />}
    <link rel="canonical" href={url} />
    <meta property="og:url" content={url} />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:image" content={origin + "/og-utilitysoft.png"} />
    <meta property="og:image:alt" content="UtilitySoft Labs logo" />
    <meta property="og:site_name" content="UtilitySoft Labs" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={origin + "/og-utilitysoft.png"} />
    <script type="application/ld+json">{JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>
  </Helmet>;
}
