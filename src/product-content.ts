import faqByProduct from "./product-faq.json";

type ProductContent = {
  summary: string;
  features: string[];
  steps: string[];
  faq: { question: string; answer: string }[];
  related: string[];
};

export const productContent: Record<string, ProductContent> = {
  "/battery-health-and-alarm": {
    summary: "Monitor Android battery readings and set charge alerts for the levels you choose. View temperature and voltage, review charging sessions, and add a battery widget to your home screen.",
    features: ["Set high and low charge thresholds with optional voice alerts.", "Review battery level, temperature, voltage and available current readings.", "See charging session summaries and use battery status widgets."],
    steps: ["Open the app and review the current battery readings.", "Choose a high or low charge threshold and enable the alert.", "Allow notifications and check your device's sound settings."],
    faq: faqByProduct["/battery-health-and-alarm"], related: ["/notification-history", "/gps-map-camera"],
  },
  "/cards-wallet": {
    summary: "Keep loyalty, gift and membership cards together on Android. Scan a card barcode or enter its number, then display the saved code when a participating store asks for it.",
    features: ["Add cards by scanning a barcode or entering details.", "Organize loyalty, gift and membership cards in one list.", "Display saved barcodes for participating retailers."],
    steps: ["Open the wallet and choose to add a card.", "Scan its barcode or enter the card number.", "Save the card and open it when you need to show its code."],
    faq: faqByProduct["/cards-wallet"], related: ["/qr-scanner", "/barcode"],
  },
  "/qr-scanner": {
    summary: "Scan QR codes and barcodes with your Android camera or from a saved image. Create and share a personal QR business card or codes for links, contacts and Wi-Fi details.",
    features: ["Read codes using the camera or an image from the gallery.", "Create QR codes and share a personal QR business card.", "Review decoded content and find previous scans in history."],
    steps: ["Open the scanner and select the gallery option.", "Choose the image containing the QR code.", "Review the decoded text or link before taking action."],
    faq: faqByProduct["/qr-scanner"], related: ["/barcode", "/screenshot-pro-capture-edit"],
  },
  "/screenshot-pro-capture-edit": {
    summary: "Capture and edit screenshots on Android. The app offers several capture options, including web page capture, and tools for preparing images to share.",
    features: ["Capture using available shortcuts such as the notification panel.", "Save full or partial web pages as images.", "Edit captured images and share the result."],
    steps: ["Open the app and grant screen capture permission when Android asks.", "Choose a capture option and take the screenshot.", "Open the result to edit or share it."],
    faq: faqByProduct["/screenshot-pro-capture-edit"], related: ["/gps-map-camera", "/document-signature"],
  },
  "/notification-history": {
    summary: "Review incoming notification previews in a timeline on Android. Restore & See deleted messages helps you find previously recorded alerts after notification access has been enabled.",
    features: ["Record notification previews after Android notification access is granted.", "Review and search the saved notification timeline.", "Find alerts from supported apps in one place."],
    steps: ["Install the app and enable Android notification access when prompted.", "Allow incoming notifications to be recorded.", "Open the timeline and search for the saved preview."],
    faq: faqByProduct["/notification-history"], related: ["/screenshot-pro-capture-edit", "/qr-scanner"],
  },
  "/gps-map-camera": {
    summary: "Take photos with a GPS location stamp on Android. Add map, address, date and time information to images for travel records, site visits or other location-based documentation.",
    features: ["Stamp photos with GPS coordinates and location information.", "Include a map, date or time in the photo stamp.", "Review the stamped image before sharing it."],
    steps: ["Open the camera and allow camera and location access when requested.", "Choose the location, map or date stamp options.", "Take the photo and check the stamp before sharing."],
    faq: faqByProduct["/gps-map-camera"], related: ["/screenshot-pro-capture-edit", "/document-signature"],
  },
  "/barcode": {
    summary: "Read product barcodes and QR codes on Android using the camera or a saved image. Generate codes, share them as images and organize scans with history and favorites.",
    features: ["Scan product labels and QR codes with the camera.", "Read codes from images in the gallery.", "Generate codes and review scan history or favorites."],
    steps: ["Open the scanner and select the gallery option.", "Choose an image with a clearly visible barcode.", "Review the decoded value before using or sharing it."],
    faq: faqByProduct["/barcode"], related: ["/qr-scanner", "/cards-wallet"],
  },
  "/document-signature": {
    summary: "Create a visual signature and place it on PDFs or photos from Android. Prepare forms and scanned pages for sharing, with options to add text, dates and other marks.",
    features: ["Create a signature for use on PDF documents or images.", "Place text, dates and checkmarks where needed.", "Save the edited document or image for sharing."],
    steps: ["Open the signing app and select a PDF or photo.", "Create or select a signature and position it on the page.", "Save the signed copy and share it if needed."],
    faq: faqByProduct["/document-signature"], related: ["/screenshot-pro-capture-edit", "/gps-map-camera"],
  },
  "/scan-tracker": {
    summary: "Scan for nearby Bluetooth trackers on Android and inspect signal strength and detection history. Review available locations and alerts to understand what was detected nearby.",
    features: ["Scan nearby Bluetooth broadcasts and inspect signal strength.", "Review detection history and available map locations.", "Use sound or background alerts where supported."],
    steps: ["Enable Bluetooth and grant the requested scanning permissions.", "Start a scan and review nearby results.", "Open a result to inspect available signal and device details."],
    faq: faqByProduct["/scan-tracker"], related: ["/gps-map-camera", "/notification-history"],
  },
};
