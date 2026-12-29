import { Link } from "react-router-dom";
import { products } from "../site-routes";
import { productContent } from "../product-content";
import "./ProductGuide.css";

export default function ProductGuide({ pathname }: { pathname: string }) {
  const guide = productContent[pathname.replace(/\/$/, "")];
  if (!guide) return null;
  return <div className="product-guide">
    <section aria-labelledby="features-heading">
      <h2 id="features-heading">Key features</h2>
      <ul className="product-features">{guide.features.map(feature => <li key={feature}>{feature}</li>)}</ul>
    </section>
    <section aria-labelledby="steps-heading">
      <h2 id="steps-heading">Getting started on Android</h2>
      <ol>{guide.steps.map(step => <li key={step}>{step}</li>)}</ol>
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
