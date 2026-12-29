import { Link, useLocation } from "react-router-dom";
import { guideTitles, products } from "../site-routes";
import { productContent } from "../product-content";
import { details } from "../product-details";
import { guideContent } from "../guide-content";
import metadata from "../product-seo.json";
import "./SiteSection.css";

const descriptions: Record<string, { description: string }> = metadata;

export default function SiteSection() {
  const { pathname } = useLocation();
  const route = pathname.replace(/\/$/, "");
  if (route === "/apps") return <article className="site-section">
    <h1>Android App Catalog</h1>
    <p>Explore UtilitySoft Labs apps and find tools for everyday Android tasks.</p>
    <div className="section-cards">{products.map(([path, name]) => <section key={path}>
      <h2><Link to={path}>{name}</Link></h2><p>{descriptions[path].description}</p>
      <Link to={"/guides" + path}>Read the guide</Link>
    </section>)}</div>
  </article>;
  if (route === "/guides") return <article className="site-section">
    <h1>Android App Guides</h1><p>Find step-by-step instructions for UtilitySoft Labs applications.</p>
    <div className="section-cards">{products.map(([path, name]) => <section key={path}>
      <h2><Link to={"/guides" + path}>{guideTitles[path]}</Link></h2><p>Using {name} on Android.</p>
    </section>)}</div>
  </article>;
  if (route === "/about") return <article className="site-section">
    <h1>About UtilitySoft Labs</h1>
    <p>UtilitySoft Labs publishes Android utilities for scanning, signing documents, managing notifications, taking location-stamped photos and other everyday tasks.</p>
    <p>Explore the <Link to="/apps">app catalog</Link> for features, requirements and privacy information, or visit the <Link to="/guides">guides</Link> for instructions.</p>
    <p><Link to="/contact">Contact the studio</Link></p>
  </article>;
  if (route === "/contact") return <article className="site-section">
    <h1>Contact UtilitySoft Labs</h1>
    <p>For app support or product questions, email <a href="mailto:support@utilitysoftlabs.com">support@utilitysoftlabs.com</a>.</p>
    <p>Include the app name, Android version and a description of the issue. Avoid sending passwords, notification contents or sensitive documents.</p>
    <p>For setup help, browse the <Link to="/guides">Android app guides</Link>.</p>
  </article>;
  const product = products.find(([path]) => route === "/guides" + path);
  if (!product) return <article className="site-section"><h1>Page not found</h1><Link to="/guides">Browse guides</Link></article>;
  const [path, name, id] = product;
  const guide = productContent[path], info = details[path], instructions = guideContent[path];
  return <article className="site-section">
    <p><Link to="/guides">All guides</Link> / {name}</p>
    <h1>{guideTitles[path]}</h1>
    <p>{instructions.intro}</p>
    <h2>Before you start</h2><p>{info.requirements}</p>
    <h2>Steps</h2><ol>{instructions.steps.map(step => <li key={step}>{step}</li>)}</ol>
    <h2>Practical tip</h2><p>{info.tip}</p>
    <h2>Limitations</h2><p>{info.limit}</p>
    <h2>{guide.faq[0].question}</h2><p>{guide.faq[0].answer}</p>
    <p><Link to={path}>Explore {name}</Link> · <a href={"https://play.google.com/store/apps/details?id=" + id} target="_blank" rel="noopener noreferrer">Google Play</a></p>
  </article>;
}
