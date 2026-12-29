import { Link } from "react-router-dom";
import { products } from "../site-routes";
import { productContent } from "../product-content";
import { details } from "../product-details";
import screenshots from "../screenshot-manifest.json";
import "./ProductGuide.css";

export default function ProductGuide({ pathname }: { pathname: string }) {
  const route = pathname.replace(/\/$/, "");
  const guide = productContent[route];
  if (!guide) return null;
  const info = details[route];
  const name = products.find(([path]) => path === route)?.[1] ?? "Android app";
  const images: Record<string, { src: string; width: number; height: number }[]> = screenshots;
  return <div className="product-guide">
    <section aria-labelledby="features-heading">
      <h2 id="features-heading">Key features</h2>
      <ul className="product-features">{guide.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </section>
    <section aria-labelledby="screenshots-heading">
      <h2 id="screenshots-heading">Screenshots</h2>
      <p>Preview {name} on Android.</p>
      <div className="product-screenshots">{images[route]?.map((image, index) =>
        <figure key={image.src}>
          <img {...image} alt={name + " Google Play screenshot " + (index + 1)} loading="lazy" decoding="async" />
        </figure>)}</div>
    </section>
    <section aria-labelledby="uses-heading">
      <h2 id="uses-heading">When to use it</h2>
      <ul>{info.uses.map(use => <li key={use}>{use}</li>)}</ul>
    </section>
    <section aria-labelledby="requirements-heading">
      <h2 id="requirements-heading">Requirements and limitations</h2>
      <p>{info.requirements}</p><p>{info.limit}</p>
    </section>
    <section aria-labelledby="privacy-heading">
      <h2 id="privacy-heading">Privacy and pricing</h2>
      <p>{info.privacy} <Link to={route + "/privacy-policy"}>Read the privacy policy</Link>.</p>
      <p>{info.billing}</p>
      <p><a href={"https://play.google.com/store/apps/details?id=" + products.find(([path]) => path === route)?.[2]} target="_blank" rel="noopener noreferrer">View on Google Play</a></p>
    </section>
    <section aria-labelledby="steps-heading">
      <h2 id="steps-heading">Getting started on Android</h2>
      <ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol>
      <p><Link to={"/guides" + route}>Read the {name} guide</Link></p>
    </section>
    <section aria-labelledby="faq-heading">
      <h2 id="faq-heading">Frequently asked questions</h2>
      {guide.faq.map(({ question, answer }) => <div key={question}><h3>{question}</h3><p>{answer}</p></div>)}
    </section>
    <nav aria-label="Related Android apps">
      <h2>Related Android apps</h2>
      <ul>{guide.related.map(path => {
        const product = products.find(([route]) => route === path);
        return product ? <li key={path}><Link to={path}>{product[1]}</Link></li> : null;
      })}</ul>
    </nav>
  </div>;
}
