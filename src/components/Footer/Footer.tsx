import { Link, useLocation } from "react-router-dom";
import { products } from "../../site-routes";
import "./Footer.css";

export default function Footer() {
  const { pathname } = useLocation();
  const appPath = "/" + pathname.split("/").filter(Boolean)[0];
  const hasApp = products.some(([path]) => path === appPath) || appPath === "/recover-deleted-messages";
  const home = pathname === "/";
  return <footer className={home ? "footer" : "footer footer-light"}>
    <nav aria-label="Site sections" className="footer-section-links">
      <Link to="/apps">App catalog</Link><Link to="/guides">Guides</Link>
      <Link to="/about">About</Link><Link to="/contact">Contact</Link>
    </nav>
    {home && <nav aria-label="Android apps" className="footer-app-links">
      {products.map(([path, name]) => <Link key={path} to={path}>{name}</Link>)}
    </nav>}
    <div className="footer-bottom">
      {hasApp && <nav aria-label="Legal information" className="footer-legal-links">
        <Link to={appPath + "/terms"}>Terms of Use</Link>
        <span aria-hidden="true"> • </span>
        <Link to={appPath + "/privacy-policy"}>Privacy Policy</Link>
      </nav>}
      <p>© {new Date().getFullYear()} UtilitySoft Labs — All rights reserved.</p>
    </div>
  </footer>;
}
