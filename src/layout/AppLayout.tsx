import { Outlet, useLocation } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import "./AppLayout.css";
import { lazy } from "react";
import { sectionRoutes } from "../site-routes";
import Breadcrumbs from "../components/Breadcrumbs";
const ProductTheme = lazy(() => import("./ProductTheme"));
const ProductGuide = lazy(() => import("../components/ProductGuide"));

export default function AppLayout() {
	const location = useLocation();
	const isHomePage = location.pathname === "/";
	const isSection = sectionRoutes.includes(location.pathname.replace(/\/$/, ""));

	if (isSection) return <div className="app-layout default-layout">
		<Header /><Breadcrumbs /><main className="page-content"><Outlet /></main><Footer />
	</div>;

	return (
		<div
			className={
				isHomePage ? "app-layout home-layout" : "app-layout default-layout"
			}
		>
			{isHomePage ? (
				<Outlet />
			) : (
				<>
					<Header />
					<Breadcrumbs />
					<ProductTheme><main className="page-content">
						<Outlet />
						<ProductGuide pathname={location.pathname} />
					</main></ProductTheme>
					<Footer />
				</>
			)}
		</div>
	);
}
