import { Box, Button, Container, Typography } from "@mui/material";
import { productContent } from "../../product-content";
import { motion } from "framer-motion";
import DriveFileRenameOutlineIcon from "@mui/icons-material/DriveFileRenameOutline";

export default function DocumentSignaturePage() {
  return <Box
				sx={{
					background:
						"linear-gradient(120deg, #dbeafe 0%, #bfdbfe 45%, #93c5fd 100%)",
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
						<DriveFileRenameOutlineIcon
							sx={{
								fontSize: 84,
								color: "#2563eb",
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
						>{"Signature Maker: PDF & Photos"}</Typography>

						<Typography
							variant="h6"
							sx={{
								color: "#1f2937",
								maxWidth: 650,
								mx: "auto",
								mb: 4,
								fontFamily: "Poppins, sans-serif",
								lineHeight: 1.6,
								fontWeight: 500,
								fontSize: "1.25rem",
							}}
						>{productContent["/document-signature"].summary}</Typography>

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
									backgroundColor: "#2563eb",
									"&:hover": {
										backgroundColor: "#1d4ed8",
									},
								}}
								href="https://play.google.com/store/apps/details?id=com.utilitysoftlabs.documentsignature"
								target="_blank"
							>
								Download on Google Play
							</Button>

							<Button
								variant="outlined"
								sx={{
									color: "#2563eb",
									borderColor: "#2563eb",
									"&:hover": {
										borderColor: "#1d4ed8",
										backgroundColor: "rgba(37, 99, 235, 0.08)",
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
									color: "#2563eb",
									textDecoration: "none",
									transition: "color 0.2s ease",
								},
								"& a:hover": {
									textDecoration: "underline",
									color: "#1d4ed8",
								},
							}}
						>
							<a
								href="/document-signature/terms"
								target="_blank"
								rel="noopener noreferrer"
							>
								Terms
							</a>{" "}
							&nbsp;|&nbsp;{" "}
							<a
								href="/document-signature/privacy-policy"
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
