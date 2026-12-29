import { Box, Button, Container, Typography } from "@mui/material";
import { productContent } from "../../product-content";
import { motion } from "framer-motion";
import ScreenshotMonitorIcon from "@mui/icons-material/ScreenshotMonitor";

export default function ScreenshotProPage() {
  return <Box
				sx={{
					background: "linear-gradient(120deg, #ffd69a 0%, #f1b966 100%)",
					py: { xs: 8, md: 10 },
					textAlign: "center",
				}}
			>
				<Container
					maxWidth="md"
					sx={{
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
					}}
				>
					<motion.div
						initial={false}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.8 }}
					>
						<ScreenshotMonitorIcon
							sx={{
								fontSize: 80,
								color: "#f57c00",
								mb: 2,
							}}
						/>
						<Typography
							variant="h3"
							component="h1"
							sx={{
								fontWeight: 700,
								mb: 1,
								fontFamily: "Poppins, sans-serif",
							}}
						>{"Screenshot Capture & Editor"}</Typography>

						<Typography
							variant="h6"
							sx={{
								color: "#2e2e2e",
								maxWidth: 600,
								mx: "auto",
								mb: 4,
								fontFamily: "Poppins, sans-serif",
								lineHeight: 1.6,
								fontWeight: 500,
								fontSize: "1.25rem",
							}}
						>{productContent["/screenshot-pro-capture-edit"].summary}</Typography>

						<Box
							sx={{
								display: "flex",
								gap: 2,
								justifyContent: "center",
								flexWrap: "wrap",
							}}
						>
							<Button
								variant="contained"
								color="warning"
								href="https://play.google.com/store/apps/details?id=com.golemapps.screenshotLite"
								target="_blank"
							>
								Download on Google Play
							</Button>
							<Button
								variant="outlined"
								color="warning"
								href="https://play.google.com/store/apps/dev?id=6447182245874050536"
								target="_blank"
							>
								See all apps from UtilitySoft Labs
							</Button>
						</Box>

						<Typography
							variant="body2"
							sx={{
								mt: 2,
								color: "#555",
								fontSize: 13,
								"& a": {
									color: "#f57c00",
									textDecoration: "none",
									transition: "color 0.2s ease",
								},
								"& a:hover": {
									textDecoration: "underline",
									color: "#e65100",
								},
							}}
						>
							<a
								href="/screenshot-pro-capture-edit/terms"
								target="_blank"
								rel="noopener noreferrer"
							>
								Terms
							</a>{" "}
							&nbsp;|&nbsp;{" "}
							<a
								href="/screenshot-pro-capture-edit/privacy-policy"
								target="_blank"
								rel="noopener noreferrer"
							>
								Privacy
							</a>
						</Typography>
					</motion.div>
				</Container>
			</Box>;
}
