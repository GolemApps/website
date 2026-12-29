export const guideContent: Record<string, { intro: string; steps: string[] }> = {
  "/battery-health-and-alarm": {
    intro: "A charge alarm is useful when you want a reminder at a chosen battery level.",
    steps: ["Open the battery monitor and check the current charge level.", "Choose the high or low threshold for the reminder. Select a value above or below the current level as appropriate.", "Enable the alert and allow notifications. Check sound and background settings if you want to hear a voice alert."],
  },
  "/cards-wallet": {
    intro: "Save a loyalty card's code so you can show it at a participating checkout.",
    steps: ["Open Card Wallet and choose the option to add a card.", "Scan the barcode or enter the card number manually. Check the number against the original card.", "Save the card, then open it to display the code at checkout. Ask the retailer whether it accepts a digital card."],
  },
  "/qr-scanner": {
    intro: "A code in a chat or screenshot can be read from an image on the same phone.",
    steps: ["Open QR Business Card & Scanner and choose the gallery scanning option.", "Select the image containing the code. Keep the full code and its surrounding border visible.", "Read the decoded content before opening a link or using the information."],
  },
  "/screenshot-pro-capture-edit": {
    intro: "Use an annotation to draw attention to part of a screenshot before sharing it.",
    steps: ["Open the app and grant Android screen capture permission when prompted.", "Choose an available capture shortcut and capture the screen you want to annotate.", "Open the result in the editor. Crop or add text and shapes, then review the saved image before sharing."],
  },
  "/notification-history": {
    intro: "Notification history can help you find an alert that arrived after notification access was enabled.",
    steps: ["Enable notification access for the app in Android settings.", "Let the relevant app send a new notification. A muted conversation may not produce a preview.", "Open the saved timeline and search by text or app. Review the recorded preview in the result."],
  },
  "/gps-map-camera": {
    intro: "A GPS stamp can record where and when a photo was taken.",
    steps: ["Open the camera and allow camera and location access.", "Choose the location, map or date information you want on the image. Wait for the device to obtain a location fix.", "Take the photo and review the stamp. Check the location and time before sharing the image."],
  },
  "/barcode": {
    intro: "A barcode in a saved product photo can be decoded without pointing the camera at another screen.",
    steps: ["Open Barcode Scanner and select the gallery option.", "Choose the image containing the label. A sharp image with the full barcode visible works best.", "Review the decoded value. Check it against the label before copying or sharing it."],
  },
  "/document-signature": {
    intro: "Place a visual signature on a PDF or photo when the recipient accepts a signed copy.",
    steps: ["Open Signature Maker and select the PDF or image you want to mark.", "Create or select a signature and position it on the required part of the page. Add text or a date if needed.", "Save the edited copy and review every page before sharing. Keep the original file separately."],
  },
  "/scan-tracker": {
    intro: "A nearby Bluetooth scan can help you review broadcasts around your belongings.",
    steps: ["Enable Bluetooth and grant the scanning permissions requested by Android.", "Start a scan and review the nearby results. Only devices broadcasting within range can appear.", "Open a result to inspect available signal information. Move slowly and compare readings without treating them as an exact distance."],
  },
};
