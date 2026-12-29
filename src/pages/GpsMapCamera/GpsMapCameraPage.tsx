import { Box, Button, Container, Typography } from "@mui/material";
import { productContent } from "../../product-content";
import { motion } from "framer-motion";
import PhotoCameraIcon from "@mui/icons-material/PhotoCamera";

export default function GpsMapCameraPage() {
  return <Box
				sx={{
					background:
						"linear-gradient(120deg, #ccfbf1 0%, #99f6e4 45%, #5eead4 100%)",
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
						<PhotoCameraIcon
							sx={{
								fontSize: 84,
								color: "#0f766e",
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
						>{"GPS Map Camera: Photo Stamp"}</Typography>

						<Typography
							variant="h6"
							sx={{
								color: "#134e4a",
								maxWidth: 650,
								mx: "auto",
								mb: 4,
								fontFamily: "Poppins, sans-serif",
								lineHeight: 1.6,
								fontWeight: 500,
								fontSize: "1.25rem",
							}}
						>{productContent["/gps-map-camera"].summary}</Typography>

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
								sx={{
									backgroundColor: "#0f766e",
									"&:hover": {
										backgroundColor: "#115e59",
									},
								}}
								href="https://play.google.com/store/apps/details?id=com.utilitysoftlabs.photoGps"
								target="_blank"
							>
								Download on Google Play
							</Button>

							<Button
								variant="outlined"
								sx={{
									color: "#0f766e",
									borderColor: "#0f766e",
									"&:hover": {
										borderColor: "#115e59",
										backgroundColor: "rgba(15, 118, 110, 0.08)",
									},
								}}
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
								color: "#4b5563",
								fontSize: 13,
								"& a": {
									color: "#0f766e",
									textDecoration: "none",
									transition: "color 0.2s ease",
								},
								"& a:hover": {
									textDecoration: "underline",
									color: "#115e59",
								},
							}}
						>
							<a
								href="/gps-map-camera/terms"
								target="_blank"
								rel="noopener noreferrer"
							>
								Terms
							</a>{" "}
							&nbsp;|&nbsp;{" "}
							<a
								href="/gps-map-camera/privacy-policy"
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
