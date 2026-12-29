import { lazy, Suspense } from "react";
import Seo from "./components/Seo";

import { Routes, Route, Navigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Home from "./pages/Home/Home";
const SiteSection = lazy(() => import("./pages/SiteSection"));
import "./index.css";

// Find Bluetooth Trackers

// Battery Health And Alarm

// Recover Deleted Messages

// Screenshot Pro

// Cards Wallet

// QR code

// DocumentSignature

// Barcode

import AppLayout from "./layout/AppLayout";


const BluetoothTrackerPrivacyPolicy = lazy(() => import("./pages/BluetoothTracker/PrivacyPolicy"));
const BluetoothTrackerTerms = lazy(() => import("./pages/BluetoothTracker/Terms"));
const BatteryPrivacyPolicy = lazy(() => import("./pages/BatteryHealthAndAlarm/PrivacyPolicy"));
const BatteryTerms = lazy(() => import("./pages/BatteryHealthAndAlarm/Terms"));
const BatteryHealthPage = lazy(() => import("./pages/BatteryHealthAndAlarm/BatteryHealthPage"));
const RecoverPrivacyPolicy = lazy(() => import("./pages/RecoverDeletedMessages/PrivacyPolicy"));
const RecoverTerms = lazy(() => import("./pages/RecoverDeletedMessages/Terms"));
const ScreenshotPrivacyPolicy = lazy(() => import("./pages/ScreenshotPro/PrivacyPolicy"));
const ScreenshotTerms = lazy(() => import("./pages/ScreenshotPro/Terms"));
const CardWalletPrivacyPolicy = lazy(() => import("./pages/CardWallet/PrivacyPolicy"));
const CardWalletTerms = lazy(() => import("./pages/CardWallet/Terms"));
const QrScannerPrivacyPolicy = lazy(() => import("./pages/QrScanner/PrivacyPolicy"));
const QrScannerTerms = lazy(() => import("./pages/QrScanner/Terms"));
const DocumentSignaturePrivacyPolicy = lazy(() => import("./pages/DocumentSignature/PrivacyPolicy"));
const DocumentSignatureTerms = lazy(() => import("./pages/DocumentSignature/Terms"));
const BarcodePrivacyPolicy = lazy(() => import("./pages/Barcode/PrivacyPolicy"));
const BarcodeTerms = lazy(() => import("./pages/Barcode/Terms"));
const NotificationHistoryPage = lazy(() => import("./pages/NotificationHistory/NotificationHistoryPage"));
const NotificationHistoryPrivacyPolicy = lazy(() => import("./pages/NotificationHistory/PrivacyPolicy"));
const NotificationHistoryTerms = lazy(() => import("./pages/NotificationHistory/Terms"));
const GpsMapCameraPage = lazy(() => import("./pages/GpsMapCamera/GpsMapCameraPage"));
const GpsMapCameraPrivacyPolicy = lazy(() => import("./pages/GpsMapCamera/PrivacyPolicy"));
const GpsMapCameraTerms = lazy(() => import("./pages/GpsMapCamera/Terms"));
const CardsWalletPage = lazy(() => import("./pages/CardWallet/CardsWalletPage"));
const DocumentSignaturePage = lazy(() => import("./pages/DocumentSignature/DocumentSignaturePage"));
const QrScannerPage = lazy(() => import("./pages/QrScanner/QrScannerPage"));
const ScreenshotProPage = lazy(() => import("./pages/ScreenshotPro/ScreenshotProPage"));
const QrBarcodeScannerPage = lazy(() => import("./pages/Barcode/QrBarcodeScannerPage"));
const BluetoothTrackerPage = lazy(() => import("./pages/BluetoothTracker/BluetoothTrackerPage"));

export default function App({ helmetContext }: { helmetContext?: object }) { return <HelmetProvider context={helmetContext}><Seo /><Suspense fallback={null}><Routes>
						<Route element={<AppLayout />}>
							<Route path="/" element={<Home />} />
							<Route path="/apps" element={<SiteSection />} />
							<Route path="/guides" element={<SiteSection />} />
							<Route path="/guides/:slug" element={<SiteSection />} />
							<Route path="/about" element={<SiteSection />} />
							<Route path="/contact" element={<SiteSection />} />

							{/* Find Bluetooth Trackers */}
							<Route path="/scan-tracker" element={<BluetoothTrackerPage />} />
							<Route
								path="/scan-tracker/privacy-policy"
								element={<BluetoothTrackerPrivacyPolicy />}
							/>
							<Route
								path="/scan-tracker/terms"
								element={<BluetoothTrackerTerms />}
							/>
							<Route
								path="/bluetooth-tracker-scan-airtag/privacy-policy"
								element={<Navigate to="/scan-tracker/privacy-policy" replace />}
							/>
							<Route
								path="/bluetooth-tracker-scan-airtag/terms"
								element={<Navigate to="/scan-tracker/terms" replace />}
							/>

							{/* Battery Health & Alarm */}
							<Route
								path="/battery-health-and-alarm"
								element={<BatteryHealthPage />}
							/>
							<Route
								path="/battery-health-and-alarm/privacy-policy"
								element={<BatteryPrivacyPolicy />}
							/>
							<Route
								path="/battery-health-and-alarm/terms"
								element={<BatteryTerms />}
							/>

							{/* Recover Deleted Messages */}
							<Route path="/recover-deleted-messages" element={<Navigate to="/notification-history" replace />} />
							<Route
								path="/recover-deleted-messages/privacy-policy"
								element={<RecoverPrivacyPolicy />}
							/>
							<Route
								path="/recover-deleted-messages/terms"
								element={<RecoverTerms />}
							/>

							{/* Restore & See deleted messages */}
							<Route
								path="/notification-history"
								element={<NotificationHistoryPage />}
							/>
							<Route
								path="/notification-history/privacy-policy"
								element={<NotificationHistoryPrivacyPolicy />}
							/>
							<Route
								path="/notification-history/terms"
								element={<NotificationHistoryTerms />}
							/>

							{/* GPS Map Camera */}
							<Route path="/gps-map-camera" element={<GpsMapCameraPage />} />
							<Route
								path="/gps-map-camera/privacy-policy"
								element={<GpsMapCameraPrivacyPolicy />}
							/>
							<Route
								path="/gps-map-camera/terms"
								element={<GpsMapCameraTerms />}
							/>

							{/* Screenshot Pro */}

							<Route
								path="/screenshot-pro-capture-edit"
								element={<ScreenshotProPage />}
							/>

							<Route
								path="/screenshot-pro-capture-edit/privacy-policy"
								element={<ScreenshotPrivacyPolicy />}
							/>
							<Route
								path="/screenshot-pro-capture-edit/terms"
								element={<ScreenshotTerms />}
							/>

							{/* Cards Wallet */}
							<Route path="/cards-wallet" element={<CardsWalletPage />} />
							<Route
								path="/cards-wallet/privacy-policy"
								element={<CardWalletPrivacyPolicy />}
							/>
							<Route path="/cards-wallet/terms" element={<CardWalletTerms />} />

							{/* DocumentSignature */}
							<Route
								path="/document-signature"
								element={<DocumentSignaturePage />}
							/>
							<Route
								path="/document-signature/privacy-policy"
								element={<DocumentSignaturePrivacyPolicy />}
							/>
							<Route
								path="/document-signature/terms"
								element={<DocumentSignatureTerms />}
							/>

							{/* QR Scanner from Image */}
							<Route path="/qr-scanner" element={<QrScannerPage />} />
							<Route
								path="/qr-scanner/privacy-policy"
								element={<QrScannerPrivacyPolicy />}
							/>
							<Route path="/qr-scanner/terms" element={<QrScannerTerms />} />

							{/* Barcode */}
							<Route path="/barcode" element={<QrBarcodeScannerPage />} />
							<Route
								path="/barcode/privacy-policy"
								element={<BarcodePrivacyPolicy />}
							/>
							<Route path="/barcode/terms" element={<BarcodeTerms />} />
						</Route>
					<Route path="*" element={<NotFound />} /></Routes></Suspense></HelmetProvider>; }

function NotFound() { return <main><h1>Page not found</h1><a href="/">Return to home</a></main>; }
