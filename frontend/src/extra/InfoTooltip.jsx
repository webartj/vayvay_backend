// components/common/InfoTooltip.js
import Tooltip, { tooltipClasses } from "@mui/material/Tooltip";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import { useEffect, useState, useRef } from "react";

// Custom styled tooltip
const LightTooltip = styled(({ className, ...props }) => (
  <Tooltip {...props} classes={{ popper: className }} />
))(({ theme }) => ({
  [`& .${tooltipClasses.tooltip}`]: {
    backgroundColor: "#fff",
    color: "#1f1f1f",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.15)",
    fontSize: "13px",
    borderRadius: "8px",
    padding: "12px 14px",
    maxWidth: 350,
    lineHeight: "1.5",
    pointerEvents: "none",
  },
  [`& .${tooltipClasses.arrow}`]: {
    color: "#fff",
  },
}));

const InfoTooltip = ({ title, content, children }) => {
  const [open, setOpen] = useState(false);
  const iconRef = useRef(null);
  const tooltipRef = useRef(null);

  const handleClick = (e) => {
    e.stopPropagation(); // prevent bubbling
    setOpen(true);
  };

  // Close when clicking outside (optional but good UX)
  useEffect(() => {
    if (!open) return;
    const handleClickOutside = (event) => {
      if (
        iconRef?.current &&
        !iconRef?.current?.contains(event.target) &&
        tooltipRef?.current &&
        !tooltipRef?.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, [open]);

  return (
    <LightTooltip
      title={
        <div>
          <h6 style={{ margin: "0 0 8px 0", fontWeight: "600" }}>{title}</h6>
          {Array.isArray(content) && content.map((item, index) => (
            <div key={index} style={{ marginBottom: "8px" }}>
              <strong>{item.label}</strong>
              <p style={{ margin: 0, fontSize: "13px", lineHeight: "1.4" }}>
                {item.description}
              </p>
            </div>
          ))}
        </div>
      }
      arrow
      placement="bottom"
      open={open}
      disableFocusListener // mobile pe focus na kare
      disableHoverListener={false} // desktop hover enable
      disableTouchListener={false} // mobile touch enable
      onClose={() => setOpen(false)}
      PopperProps={{
        popperRef: tooltipRef, // ref for outside click detection
        modifiers: [
          { name: "preventOverflow", options: { boundary: "viewport" } },
          { name: "flip", options: { fallbackPlacements: ["top"] } },
        ],
      }}
    >
      {children ? (
        <div
          ref={iconRef}
          onClick={handleClick}
          onMouseEnter={() => setOpen(true)}
          onMouseLeave={() => setOpen(false)}
          style={{ cursor: 'pointer', display: 'inline-flex' }}
        >
          {children}
        </div>
      ) : (
        <IconButton
          size="small"
          ref={iconRef}
          onClick={handleClick} // Mobile: Tap se open/close
          onMouseEnter={() => setOpen(true)} // Desktop: Hover se open
          onMouseLeave={() => setOpen(false)} // Desktop: Mouse leave pe close
          sx={{
            padding: { xs: "8px", sm: "6px" },
            marginLeft: "6px",
            "&:hover": { backgroundColor: "transparent" },
          }}
        >
          <InfoOutlinedIcon fontSize="small" color="action" />
        </IconButton>
      )}
    </LightTooltip>
  );
};

export default InfoTooltip;