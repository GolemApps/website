export const products = [
  ["/battery-health-and-alarm", "Battery Alarm & Status Widget", "com.golemapps.batteryHealth"],
  ["/cards-wallet", "Card Wallet – Mobile Wallet", "com.golemapps.cardwallet"],
  ["/qr-scanner", "QR Business Card & Scanner", "com.softUtilityLabs.qrScanner"],
  ["/screenshot-pro-capture-edit", "Screenshot Capture & Editor", "com.golemapps.screenshotLite"],
  ["/notification-history", "Restore & See deleted messages", "com.utilitysoftlabs.notificationHistory"],
  ["/gps-map-camera", "GPS Map Camera: Photo Stamp", "com.utilitysoftlabs.photoGps"],
  ["/barcode", "Barcode Scanner: QR Reader", "com.softUtilityLabs.barcodeScanner"],
  ["/document-signature", "Signature Maker: PDF & Photos", "com.utilitysoftlabs.documentsignature"],
  ["/scan-tracker", "Bluetooth Tracker Detector", "com.utilitysoftlabs.scantracker"],
] as const;
export const guideTitles: Record<string, string> = {
  "/battery-health-and-alarm": "How to set a battery charge alarm",
  "/cards-wallet": "How to add and show a loyalty card",
  "/qr-scanner": "How to scan a QR code from a screenshot",
  "/screenshot-pro-capture-edit": "How to capture and annotate a screenshot",
  "/notification-history": "How to review saved notification previews",
  "/gps-map-camera": "How to add a GPS stamp to a photo",
  "/barcode": "How to scan a barcode from an image",
  "/document-signature": "How to sign a PDF or photo",
  "/scan-tracker": "How to scan for nearby Bluetooth trackers",
};
export const sectionRoutes = ["/apps", "/guides", "/about", "/contact", ...products.map(([path]) => "/guides" + path)];
export const publicRoutes = [
  "/", ...sectionRoutes, ...products.map(([path]) => path),
  ...[...products.map(([path]) => path), "/recover-deleted-messages"]
    .flatMap(path => [path + "/privacy-policy", path + "/terms"]),
];
