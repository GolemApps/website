import { Link, useLocation } from "react-router-dom";
import { useRef } from "react";
import { products } from "../../site-routes";
import logo from "../../assets/utilitysoft_labs_icon-small.webp";
import "./Header.css";

export default function Header() {
  const { pathname } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const closeMenu = () => { if (menu.current) menu.current.open = false; };
  return <header className="site-header">
    <div className="site-header-toolbar">
      <Link to="/" className="site-header-logo" onClick={closeMenu}>
        <img src={logo} alt="" width="40" height="40" className="site-header-logo-image" />
        <span className="site-header-logo-text">UtilitySoft Labs</span>
      </Link>
      <nav className="site-header-nav" aria-label="Main navigation">
        <Link to="/" className={`site-header-nav-button desktop-home ${pathname === "/" ? "active" : ""}`}>Home</Link>
        <Link to="/apps" className="site-header-nav-button desktop-label">App catalog</Link>
        <Link to="/guides" className="site-header-nav-button desktop-label">Guides</Link>
        <details ref={menu} className="site-header-details" onKeyDown={event => { if (event.key === "Escape") closeMenu(); }}>
          <summary className="site-header-nav-button" aria-label="Open apps navigation">
            <span className="desktop-label">Apps ▾</span><span className="mobile-label" aria-hidden="true">☰</span>
          </summary>
          <div className="site-header-menu-paper">
            <Link to="/" onClick={closeMenu}>Home</Link>
            <Link to="/apps" onClick={closeMenu}>App catalog</Link>
            <Link to="/guides" onClick={closeMenu}>Guides</Link>
            <Link to="/about" onClick={closeMenu}>About</Link>
            <Link to="/contact" onClick={closeMenu}>Contact</Link>
            {products.map(([path, name]) => <Link key={path} to={path} onClick={closeMenu} aria-current={pathname === path ? "page" : undefined}>{name}</Link>)}
            <a href="https://play.google.com/store/apps/dev?id=6447182245874050536" target="_blank" rel="noopener noreferrer" onClick={closeMenu}>Google Play</a>
          </div>
        </details>
        <a className="site-header-google-button desktop-label" href="https://play.google.com/store/apps/dev?id=6447182245874050536" target="_blank" rel="noopener noreferrer">
          <img src="/icon-google-play.png" alt="" width="22" height="22" /> Google Play
        </a>
      </nav>
    </div>
  </header>;
}
