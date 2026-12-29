import { Link } from "react-router-dom";
import { products } from "../../site-routes";
import metadata from "../../product-seo.json";
import "./AboutSection.css";
import qrIcon from "../../assets/qr-small.webp";
import barcodeIcon from "../../assets/barcode-small.webp";
import batteryIcon from "../../assets/battery-small.webp";
import walletIcon from "../../assets/wallet-small.webp";
import screenshotIcon from "../../assets/screenshot-small.webp";
import notificationIcon from "../../assets/wamr-small.webp";
import gpsIcon from "../../assets/gps-map-camera.webp";
import signatureIcon from "../../assets/signature.svg";
import trackerIcon from "../../assets/tracker.svg";

const icons: Record<string, string> = {
  "/scan-tracker": trackerIcon, "/document-signature": signatureIcon,
  "/battery-health-and-alarm": batteryIcon, "/cards-wallet": walletIcon,
  "/screenshot-pro-capture-edit": screenshotIcon, "/notification-history": notificationIcon,
  "/gps-map-camera": gpsIcon, "/qr-scanner": qrIcon, "/barcode": barcodeIcon,
};
const descriptions: Record<string, { description: string }> = metadata;
const order = ["/scan-tracker", "/document-signature", "/battery-health-and-alarm", "/cards-wallet",
  "/screenshot-pro-capture-edit", "/notification-history", "/gps-map-camera", "/qr-scanner", "/barcode"];

export default function AboutSection() {
  return <section className="about-section">
    <div className="about-container">
      <h2>About UtilitySoft Labs</h2>
      <p className="about-description">Explore our Android utilities for scanning, document signing, location photos and everyday tasks.</p>
      <div className="apps-grid" id="apps">
        {order.map(path => {
          const product = products.find(([route]) => route === path)!;
          const [, name, id] = product;
          return <div key={path} className="app-card">
            <div className="image"><img src={icons[path]} alt="" className="app-icon" loading="lazy" decoding="async" /></div>
            <div>
              <h3><Link to={path}>{name}</Link></h3>
              <p>{descriptions[path].description.split(/(?<=[.!?])\s+/)[0]}</p>
              <a href={"https://play.google.com/store/apps/details?id=" + id} className="app-link" target="_blank" rel="noopener noreferrer">View on Google Play</a>
            </div>
          </div>;
        })}
      </div>
      <div className="explore-more"><a href="https://play.google.com/store/apps/dev?id=6447182245874050536" target="_blank" rel="noopener noreferrer">See all apps from UtilitySoft Labs</a></div>
    </div>
  </section>;
}
