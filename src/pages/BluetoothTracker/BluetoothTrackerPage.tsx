import { Box, Button, Container, Typography } from "@mui/material";
import { productContent } from "../../product-content";
import { Link } from "react-router-dom";
import BluetoothSearchingIcon from "@mui/icons-material/BluetoothSearching";

export default function BluetoothTrackerPage() {
  return <Box component="section" sx={{ bgcolor: "#e0efff", py: { xs: 6, md: 9 }, textAlign: "center" }}>
      <Container maxWidth="md">
        <BluetoothSearchingIcon sx={{ fontSize: 76, color: "#2264bc" }} aria-hidden="true" />
        <Typography component="h1" variant="h3" fontWeight={700} gutterBottom>{"Bluetooth Tracker Detector"}</Typography>
        <Typography component="p" variant="h6" sx={{ maxWidth: 650, mx: "auto", mb: 3 }}>{productContent["/scan-tracker"].summary}</Typography>
        <Button variant="contained" href="https://play.google.com/store/apps/details?id=com.utilitysoftlabs.scantracker" target="_blank" rel="noopener noreferrer">
          Get it on Google Play
        </Button>
        <Typography component="p" variant="body2" sx={{ mt: 2 }}>
          <Link to="/scan-tracker/privacy-policy">Privacy Policy</Link> · <Link to="/scan-tracker/terms">Terms of Use</Link>
        </Typography>
      </Container>
    </Box>;
}
