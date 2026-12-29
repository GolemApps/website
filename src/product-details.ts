type Details = { uses: string[]; requirements: string; privacy: string; limit: string; billing: string; tip: string };
const standard = "Android 8.0 or newer according to the local app configuration. Check Google Play for compatibility with your device.";
const ads = "Google Play lists ads. Check the current store listing for availability of paid options.";
export const details: Record<string, Details> = {
  "/battery-health-and-alarm": {
    uses: ["Set a charge reminder before leaving your phone plugged in.", "Review temperature and voltage readings while troubleshooting charging."],
    requirements: standard + " Notifications and background operation may be needed for alerts.",
    privacy: "Battery monitoring uses device battery readings. Review the privacy policy for data handling and any optional services.",
    limit: "Alerts do not control the charger or repair a battery. Available readings depend on the device.",
    billing: "Google Play lists ads and in-app purchases. The app audit describes a subscription for removing ads. Check the app for current terms.",
    tip: "If an alert is delayed, check notification permissions and Android background battery restrictions.",
  },
  "/cards-wallet": {
    uses: ["Show a saved loyalty barcode at a participating store.", "Keep membership and gift card numbers organized."],
    requirements: standard + " Camera access is needed for barcode scanning; NFC requires compatible hardware.",
    privacy: "Cards can contain personal details. Review the app privacy policy before adding sensitive information or enabling backup.",
    limit: "Retailer acceptance depends on the issuer and scanner. A stored card image does not replace a payment card.",
    billing: "Google Play lists in-app purchases. The app audit describes a remove-ads subscription. Check the app for current terms.", tip: "If a barcode does not scan, increase screen brightness and check whether the retailer accepts a digital card.",
  },
  "/qr-scanner": {
    uses: ["Read a QR code from a screenshot.", "Create a code for contact details or Wi-Fi sharing."],
    requirements: standard + " Camera access is needed for live scanning.",
    privacy: "Codes can contain personal or network information. Review the privacy policy and check a code's contents before sharing it.",
    limit: "A blurred or cropped code may not decode. Opening a web link can require internet access.",
    billing: "The checked Google Play listing did not display an in-app purchase label. Check the current listing for available options.",
    tip: "Use a clear image with the entire code visible, including the border around it.",
  },
  "/screenshot-pro-capture-edit": {
    uses: ["Annotate a screenshot to explain a problem.", "Save a web page or map view for reference."],
    requirements: standard + " Android screen capture permission is needed for screen recording or capture.",
    privacy: "Screenshots may include private messages or account details. Review the image before sharing and consult the privacy policy.",
    limit: "Android can block capture of protected screens. Web capture may depend on the site's access rules.",
    billing: "Google Play lists in-app purchases. The app audit describes a premium option for removing ads. Check the app for current terms.", tip: "Crop or cover sensitive information before sharing a screenshot.",
  },
  "/notification-history": {
    uses: ["Find a recently recorded delivery or work notification.", "Search previously received chat notification previews."],
    requirements: "Android with notification access enabled. Check Google Play for the supported Android version and device compatibility.",
    privacy: "Notification previews may contain sensitive messages or codes. Review notification access permissions and the privacy policy.",
    limit: "Only notifications received after access is enabled can be recorded. Hidden previews and earlier chat history cannot be recovered.",
    billing: "Google Play lists ads and in-app purchases. Check the app for current paid options.",
    tip: "If a message is missing, check whether the original app showed a notification preview.",
  },
  "/gps-map-camera": {
    uses: ["Record the location and time of a site visit.", "Add location information to travel photos."],
    requirements: "Android device with a camera and location services. Check Google Play for the supported Android version.",
    privacy: "Location stamps can reveal where a photo was taken. Review the privacy policy and the image before sharing.",
    limit: "Location accuracy depends on device settings and satellite visibility.",
    billing: ads, tip: "Wait for a location fix and check the coordinates before using a photo as a record.",
  },
  "/barcode": {
    uses: ["Read a product label with the camera.", "Decode a barcode in a saved image."],
    requirements: standard + " Camera access is needed for live scanning.",
    privacy: "Codes may contain links or contact details. Review the privacy policy and decoded content before sharing.",
    limit: "Damaged or low-resolution codes may not scan. Verify the decoded value before using it.",
    billing: ads, tip: "Hold the camera steady in good light and keep the entire code in view.",
  },
  "/document-signature": {
    uses: ["Place a visual signature on a PDF form.", "Add text or a signature to a photo of a document."],
    requirements: standard + " A PDF or image file is needed to edit a document.",
    privacy: "Documents and signatures may contain sensitive information. Review the privacy policy before sharing files.",
    limit: "A visual signature does not provide a certificate-based digital signature. Check the recipient's requirements.",
    billing: ads, tip: "Keep the original file and review the saved copy before sending it.",
  },
  "/scan-tracker": {
    uses: ["Check belongings for nearby Bluetooth broadcasts.", "Review prior detections and their available locations."],
    requirements: standard + " Bluetooth Low Energy and the requested scanning permissions are needed.",
    privacy: "Scanning uses Bluetooth permissions and may use location for detection history. Review the privacy policy.",
    limit: "Detection is limited to nearby broadcasts. Signal strength is approximate and cannot identify a tracker owner.",
    billing: ads, tip: "Compare signal readings while moving slowly. Walls and interference can change the result.",
  },
};
