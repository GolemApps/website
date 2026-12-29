import { Box, Button, Container, Typography } from "@mui/material";
import { productContent } from "../../product-content";
import { motion } from "framer-motion";
import BatteryFullIcon from "@mui/icons-material/BatteryFull";

export default function BatteryHealthPage() {
  return <Box
				sx={{
					background: "linear-gradient(120deg, #c8f8c0 0%, #b2f2d0 100%)",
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
						<BatteryFullIcon
							sx={{
								fontSize: 80,
								color: "#2e7d32",
								mb: 2,
							}}
						/>
						<Typography
							variant="h3"
							component="h1" // ✅ SEO-корректный тег
							sx={{
								fontWeight: 700,
								mb: 1,
								fontFamily: "Poppins, sans-serif",
							}}
						>{"Battery Alarm & Status Widget"}</Typography>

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
						>{productContent["/battery-health-and-alarm"].summary}</Typography>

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
								color="success"
								href="https://play.google.com/store/apps/details?id=com.golemapps.batteryHealth"
								target="_blank"
							>
								Download on Google Play
							</Button>
							<Button
								variant="contained"
								color="success"
								href="https://play.google.com/store/apps/dev?id=6447182245874050536"
								target="_blank"
							>
								See all apps from UtilitySoft Labs
							</Button>
						</Box>

						{/* мелкий текст под кнопками */}
						<Typography
							variant="body2"
							sx={{
								mt: 2,
								color: "#555",
								fontSize: 13,
							}}
						>
							<a
								href="/battery-health-and-alarm/terms"
								target="_blank"
								rel="noopener noreferrer"
							>
								Terms
							</a>{" "}
							&nbsp;|&nbsp;{" "}
							<a
								href="/battery-health-and-alarm/privacy-policy"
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
