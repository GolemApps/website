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
    faq: [
      { question: "Does the alarm stop charging?", answer: "The alarm alerts you when a threshold is reached. Charging remains controlled by your device and charger." },
      { question: "Why might an alert be delayed?", answer: "Android battery restrictions, notification settings and background service permissions can affect alerts. Check these settings if warnings do not appear." }
    ], related: ["/notification-history", "/gps-map-camera"],
  },
  "/cards-wallet": {
    summary: "Keep loyalty, gift and membership cards together on Android. Scan a card barcode or enter its number, then display the saved code when a participating store asks for it.",
    features: ["Add cards by scanning a barcode or entering details.", "Organize loyalty, gift and membership cards in one list.", "Display saved barcodes for participating retailers."],
    steps: ["Open the wallet and choose to add a card.", "Scan its barcode or enter the card number.", "Save the card and open it when you need to show its code."],
    faq: [
      { question: "Is this a payment wallet?", answer: "The app is designed to organize cards and their codes. Whether a digital card is accepted depends on the issuer and retailer." },
      { question: "What if a store cannot scan the code?", answer: "Increase screen brightness and check that the full barcode is visible. If the reader still cannot scan it, ask whether the card number can be entered manually." }
    ], related: ["/qr-scanner", "/barcode"],
  },
  "/qr-scanner": {
    summary: "Scan QR codes and barcodes with your Android camera or from a saved image. Create codes for information such as links, Wi-Fi or contact details and share them when needed.",
    features: ["Read codes using the camera or an image from the gallery.", "Create QR codes for links, contacts and Wi-Fi details.", "Review decoded content before opening a link or using its data."],
    steps: ["Open the scanner and select the gallery option.", "Choose the image containing the QR code.", "Review the decoded text or link before taking action."],
    faq: [
      { question: "Can I scan a QR code from a screenshot?", answer: "Yes. Select the screenshot from the gallery. The code should be clearly visible and sufficiently sharp." },
      { question: "Can I create a code without printing it?", answer: "Create a code in the app and share it digitally. A recipient can scan it from another screen or an image if their scanner supports that option." }
    ], related: ["/barcode", "/screenshot-pro-capture-edit"],
  },
  "/screenshot-pro-capture-edit": {
    summary: "Capture and edit screenshots on Android. The app offers several capture options, including web page capture, and tools for preparing images to share.",
    features: ["Capture using available shortcuts such as the notification panel.", "Save full or partial web pages as images.", "Edit captured images and share the result."],
    steps: ["Open the app and grant screen capture permission when Android asks.", "Choose a capture option and take the screenshot.", "Open the result to edit or share it."],
    faq: [
      { question: "Can I capture a whole web page?", answer: "The app includes a web page capture option. Enter the page URL and choose the capture area. Some sites may restrict access or require sign-in." },
      { question: "Why does a screenshot appear blank?", answer: "Android apps can protect sensitive screens against capture. Those screens may remain blank in a screenshot." }
    ], related: ["/gps-map-camera", "/document-signature"],
  },
  "/notification-history": {
    summary: "Review incoming notification previews in a timeline on Android. Restore & See deleted messages helps you find previously recorded alerts after notification access has been enabled.",
    features: ["Record notification previews after Android notification access is granted.", "Review and search the saved notification timeline.", "Find alerts from supported apps in one place."],
    steps: ["Install the app and enable Android notification access when prompted.", "Allow incoming notifications to be recorded.", "Open the timeline and search for the saved preview."],
    faq: [
      { question: "Can it recover messages received before installation?", answer: "No. Notification access only provides notifications received after access is enabled. Earlier chat history and content absent from notifications cannot be recovered this way." },
      { question: "Why is a message missing?", answer: "The app may not have received a notification for it. Check notification permissions and whether the chat app hid previews or muted that conversation." }
    ], related: ["/screenshot-pro-capture-edit", "/qr-scanner"],
  },
  "/gps-map-camera": {
    summary: "Take photos with a GPS location stamp on Android. Add map, address, date and time information to images for travel records, site visits or other location-based documentation.",
    features: ["Stamp photos with GPS coordinates and location information.", "Include a map, date or time in the photo stamp.", "Review the stamped image before sharing it."],
    steps: ["Open the camera and allow camera and location access when requested.", "Choose the location, map or date stamp options.", "Take the photo and check the stamp before sharing."],
    faq: [
      { question: "Why might the location be inaccurate?", answer: "Accuracy depends on Android location settings, satellite visibility and nearby buildings. Wait for a location fix and check the stamp before relying on it." },
      { question: "What should I check before sharing a stamped photo?", answer: "A stamp can reveal your location and time. Review the image and share it only with people who should see those details." }
    ], related: ["/screenshot-pro-capture-edit", "/document-signature"],
  },
  "/barcode": {
    summary: "Read product barcodes and QR codes on Android using the camera or a saved image. Generate codes, share them as images and organize scans with history and favorites.",
    features: ["Scan product labels and QR codes with the camera.", "Read codes from images in the gallery.", "Generate codes and review scan history or favorites."],
    steps: ["Open the scanner and select the gallery option.", "Choose an image with a clearly visible barcode.", "Review the decoded value before using or sharing it."],
    faq: [
      { question: "Can I scan a product label with the camera?", answer: "Yes. Point the camera at the label in good light and hold it steady until the code is recognized." },
      { question: "Can I make my own code?", answer: "The app includes code generation and image sharing. Review the data you enter before sharing the generated code." }
    ], related: ["/qr-scanner", "/cards-wallet"],
  },
  "/document-signature": {
    summary: "Create a visual signature and place it on PDFs or photos from Android. Prepare forms and scanned pages for sharing, with options to add text, dates and other marks.",
    features: ["Create a signature for use on PDF documents or images.", "Place text, dates and checkmarks where needed.", "Save the edited document or image for sharing."],
    steps: ["Open the signing app and select a PDF or photo.", "Create or select a signature and position it on the page.", "Save the signed copy and share it if needed."],
    faq: [
      { question: "Can I sign a scanned form?", answer: "Open the scan as an image or PDF and place the signature where the form requires it." },
      { question: "Does a visual signature certify the document?", answer: "A placed signature is a visual mark. If a recipient requires a certificate-based digital signature, check their requirements before submitting the file." }
    ], related: ["/screenshot-pro-capture-edit", "/gps-map-camera"],
  },
  "/scan-tracker": {
    summary: "Scan for nearby Bluetooth trackers on Android and inspect signal strength and detection history. Review available locations and alerts to understand what was detected nearby.",
    features: ["Scan nearby Bluetooth broadcasts and inspect signal strength.", "Review detection history and available map locations.", "Use sound or background alerts where supported."],
    steps: ["Enable Bluetooth and grant the requested scanning permissions.", "Start a scan and review nearby results.", "Open a result to inspect available signal and device details."],
    faq: [
      { question: "Can it locate a tracker over the internet?", answer: "No. Detection relies on nearby Bluetooth broadcasts. The app does not connect to a manufacturer's remote finding network or identify a tracker owner." },
      { question: "Does signal strength show an exact distance?", answer: "No. Walls, interference and device orientation affect signal strength. Treat it as an approximate indication while moving nearby." }
    ], related: ["/gps-map-camera", "/notification-history"],
  },
};
