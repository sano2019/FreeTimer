import { makeStyles } from "@fluentui/react-components";

export const THEMES = {
  light: { 
    bg: "#f3f2f1", cardBg: "#ffffff", text: "#323130", border: "#edebe9", outerBorder: "#cccccc",
    highlightText: "#ffffff",    // Crisp white text...
    highlightBg: "#0078d4"       // ...against a professional Microsoft blue focus background!
  },
  dark: { 
    bg: "#1b1a19", cardBg: "#292827", text: "#f3f2f1", border: "#484644", outerBorder: "#3a3938",
    highlightText: "#1b1a19",    // Dark charcoal text...
    highlightBg: "#ffffff"       // ...against a solid white focus box.
  },
  matrix: { 
    bg: "#000000", cardBg: "#050c05", text: "#00ff00", border: "#005500", outerBorder: "#00ff00",
    highlightText: "#000000",    // Absolute black text...
    highlightBg: "#00ff00"       // ...against a glowing neon green focus box.
  },
  sunset: { 
    bg: "#fdf2f0", cardBg: "#fff0f0", text: "#4a0e17", border: "#fbc5c5", outerBorder: "#fbc5c5",
    highlightText: "#fdf2f0",    // Soft cream/pink text...
    highlightBg: "#4a0e17"       // ...against a deep burgundy focus block!
  }
};

// ===== ADD THE ARROW FUNCTION SYNTX WRAPPER HERE =====
export const useTimerStyles = makeStyles({
  rootContainer: {
    width: "100vw",
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    boxSizing: "border-box",
    padding: "20px",
    overflow: "hidden",
    borderRadius: "4px"
  },
  gearButton: {
    position: "absolute",
    top: "15px",
    right: "15px",
    background: "transparent",
    border: "none",
    cursor: "pointer",
    opacity: 0.6,
    zIndex: 10,
    transition: "opacity 0.2s",
    ":hover": { opacity: 1 }
  },
  mainClockView: {
    display: "flex", 
    flexDirection: "column", 
    alignItems: "center", 
    gap: "20px", 
    width: "100%"
  },
  clockText: {
    fontSize: "clamp(1.5rem, 11vw, 5.5rem)", 
    margin: 0,
    fontFamily: "monospace",
    fontWeight: "bold",
    lineHeight: 1,
    whiteSpace: "nowrap"
  },
  controlsRow: {
    display: "flex", 
    gap: "10px",
    "& button": {
      color: "var(--theme-text-color) !important",
      borderColour: "var(--theme-border-color) !important" // Kept your local spelling
    }
  },
  modalBackdrop: {
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backdropFilter: "blur(4px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
    padding: "6px",
    boxSizing: "border-box"
  },
  modalCard: {
    width: "100%",
    maxHeight: "95vh",
    overflowY: "auto",
    borderRadius: "8px",
    padding: "10px",
    boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    boxSizing: "border-box"
  },
  modalHeader: {
    display: "flex", 
    justifyContent: "space-between", 
    alignItems: "center"
  },
  modalTitle: {
    margin: 0, 
    fontSize: "clamp(0.75rem, 2.8vw, 0.95rem)", 
    fontWeight: "bold"
  },
  durationGrid: {
    display: "flex", 
    flexDirection: "row",       
    justifyContent: "center",    
    alignItems: "center",
    width: "100%",
    boxSizing: "border-box",
    gap: "12px",
    marginBottom: "4px" /* Gives breathing room before the dropdown groups start */
  },
  inlineInputWrapper: {
    display: "flex", 
    flexDirection: "row",
    alignItems: "center", 
    gap: "4px",
    width: "65px",               
    boxSizing: "border-box"
  },
  inputLabelText: {
    fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", 
    opacity: 0.8
  },
  inputFieldOverride: {
    fontSize: "0.8rem", 
    height: "24px", 
    width: "100%",               
    minWidth: "45px"             
  },
  dropdownRowWrapper: {
    display: "flex", 
    // ===== KEY FIX: Stack labels above dropdown fields vertically =====
    flexDirection: "column", 
    alignItems: "flex-start", 
    gap: "4px", 
    width: "100%",
    boxSizing: "border-box"
  },
  dropdownLabelText: {
    fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", 
    fontWeight: "600", /* Slightly bolder for vertical section visibility tracking */
    opacity: 0.9,
    margin: 0
  },
  selectOverride: {
    fontSize: "0.8rem", 
    height: "24px", 
    // ===== KEY FIX: Force Select boxes to take full structural container width =====
    width: "100%", 
    boxSizing: "border-box"
  },
  testButtonOverride: {
    fontSize: "0.7rem", 
    height: "24px", 
    padding: "0 6px", 
    minHeight: "24px",
    color: "var(--theme-text-color) !important",
    borderColour: "var(--theme-border-color) !important",
    // ===== KEY FIX: Matches dropdown sizing perfectly on its own row block =====
    width: "100%", 
    boxSizing: "border-box",
    marginTop: "2px", /* Separates preview actions cleanly from the field data above */
    ":focus-visible": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":focus": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":hover": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":active": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    }
  },
  dismissButton: {
    marginTop: "8px", /* Shifts the primary close action safely away from standard configs */
    fontSize: "0.75rem",
    height: "26px",
    minHeight: "26px",
    width: "100%",
    color: "var(--theme-text-color) !important",
    boxSizing: "border-box",
    ":focus-visible": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":focus": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":hover": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    },
    ":active": { 
      color: "var(--theme-highlight-text-color) !important",
      backgroundColor: "var(--theme-highlight-bg-color) !important"
    }
  }
});
