import { Link, useLocation } from "react-router-dom";
import { getBreadcrumbs } from "../breadcrumbs";
import "./Breadcrumbs.css";

export default function Breadcrumbs() {
  const { pathname } = useLocation();
  const crumbs = getBreadcrumbs(pathname.replace(/\/$/, "") || "/");
  if (!crumbs.length) return null;
  return <nav aria-label="Breadcrumb" className="breadcrumbs"><ol>
    {crumbs.map((crumb, index) => <li key={crumb.path}>
      {index === crumbs.length - 1 ? <span aria-current="page">{crumb.name}</span> : <Link to={crumb.path}>{crumb.name}</Link>}
    </li>)}
  </ol></nav>;
}
