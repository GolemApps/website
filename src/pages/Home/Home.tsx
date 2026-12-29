import React from "react";
import { Helmet } from "react-helmet-async";
import HeroSection from "../../components/HeroSection/HeroSection";
import AboutSection from "../../components/AboutSection/AboutSection";
import ValuesSection from "../../components/ValuesSection/ValuesSection";
import ContactSection from "../../components/ContactSection/ContactSection";
import Footer from "../../components/Footer/Footer";
import Header from "../../components/Header/Header";

const Home: React.FC = () => {
	return (
		<>
			<Helmet>
				<title>UtilitySoft Labs — Android Utility Apps</title>
				<meta name="description" content="Explore UtilitySoft Labs Android apps for QR scanning, battery monitoring, GPS photos, document signing and everyday tasks." />
			</Helmet>
			<Header />
			<main>
				<div className="home-hero-shell"><HeroSection /></div>
				<AboutSection />
				<ValuesSection />
				<ContactSection />
			</main>

			<Footer />
		</>
	);
};

export default Home;
