import React from "react";
import { Box, Modal, IconButton, Divider, Typography } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";
import { IconLock } from "@tabler/icons-react";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: "95%",
  maxWidth: 500,
  backgroundColor: "background.paper",
  borderRadius: "12px",
  boxShadow: 24,
  outline: "none",
};

const PaymentRestrictionsDialog = ({ open, onClose }) => {
  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <div className="model-header d-flex justify-content-between align-items-center p-3">
          <div>
            <h5 className="m-0">Access to Payment Settings</h5>
          </div>
          <IconButton onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </div>

        <div className="model-body px-4 pb-4" style={{ overflowX: "hidden" }}>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 2 }}>
            <Box
              sx={{
                width: 50,
                height: 50,
                borderRadius: "50%",
                bgcolor: "#e83a57",
                color: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "30px",
              }}
            >
              <IconLock />
            </Box>
          </Box>

          <Typography variant="h5" className="text-center" sx={{ mt: 4 }}>
            Extended License Required
          </Typography>
          <Typography variant="body1" className="text-center" sx={{ mt: 3 }}>
            If you want to charge end users by any way, you are required to purchase an Extended License as per
            CodeCanyon/Envato policy.
          </Typography>
          <Divider sx={{ my: 4 }} />

          <Typography variant="body1" className="text-center mb-3">
            Contact us to upgrade license
          </Typography>
          <Box className="d-flex justify-content-center flex-column align-items-center gap-3">
            <Button
              variant="contained"
              className="d-flex gap-2"
              style={{ backgroundColor: "#e83a57", color: "#fff" }}
              onClick={() => window.open("https://wa.me/+919909515320", "_blank")}
            >
              <i className="tabler-message" /> +91 9909515320
            </Button>

            <a
              href="https://codecanyon.net/licenses/faq#main-differences-licenses-a"
              target="_blank"
              rel="noreferrer"
              className="d-flex align-items-center gap-2"
            >
              <Typography variant="body1" className="m-0" style={{ color: "#e83a57" }}>
                View Envato License Policy
              </Typography>
              <i className="tabler-external-link" />
            </a>
          </Box>
        </div>
      </Box>
    </Modal>
  );
};

export default PaymentRestrictionsDialog;

