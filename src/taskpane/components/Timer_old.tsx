import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { Button, Input, Field, Select } from "@fluentui/react-components";
import alarmClock1 from "../../../assets/alarms/Alarm_clock_-_01.ogg";
import alarmClock2 from "../../../assets/alarms/Alarmclock-mechanical.ogg";
import alarmClock3 from "../../../assets/alarms/Beep_alarm_clock.ogg";
import alarmClock4 from "../../../assets/alarms/Sonnerie_classique_reveil.ogg";

// Pre-configured open-source public domain alert audio streams
const ALARM_SOUNDS = [
  { 
    name: "Digital Beep Loop", 
    url: alarmClock1
  },
  { 
    name: "Classic Electronic Alert", 
    url: alarmClock2
  },
  { 
    name: "Industrial Buzzer Alert", 
    url: alarmClock3
  },
    { 
    name: "Industrial Buzzer Alert", 
    url: alarmClock4
  }
];

// Helper components for inline SVG icons to keep dependencies light
const SettingsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const CloseIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

const THEMES = {
  light: { 
    bg: "#f3f2f1", cardBg: "#ffffff", text: "#323130", border: "#edebe9",
    outerBorder: "#cccccc" // Added subtle gray for selection focus
  },
  dark: { 
    bg: "#1b1a19", cardBg: "#292827", text: "#f3f2f1", border: "#484644",
    outerBorder: "#3a3938" // Added matching dark line
  },
  matrix: { 
    bg: "#000000", cardBg: "#050c05", text: "#00ff00", border: "#005500",
    outerBorder: "#00ff00" // Neon frame line
  },
  sunset: { 
    bg: "#fdf2f0", cardBg: "#fff0f0", text: "#4a0e17", border: "#fbc5c5",
    outerBorder: "#fbc5c5"
  }
};

export default function Timer() {
  const [currentTheme, setCurrentTheme] = useState<keyof typeof THEMES>("light");
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false); // UI toggle tracking state
  
  const [inputHrs, setInputHrs] = useState<string>("0");
  const [inputMins, setInputMins] = useState<string>("1");
  const [inputSecs, setInputSecs] = useState<string>("0");
  const [selectedSound, setSelectedSound] = useState<string>(""); 

  const [totalSecondsLeft, setTotalSecondsLeft] = useState<number>(60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeStyle = THEMES[currentTheme];

  // Your exact countdown loops and audio triggers remain unchanged
  useEffect(() => {
    let intervalId: any = null;
    if (isActive && totalSecondsLeft > 0) {
      intervalId = setInterval(() => setTotalSecondsLeft((prev) => prev - 1), 1000);
    } else if (isActive && totalSecondsLeft === 0) {
      setIsActive(false);
      if (audioRef.current) audioRef.current.play().catch(() => {});
    }
    return () => { if (intervalId) clearInterval(intervalId); };
  }, [isActive, totalSecondsLeft]);

  // Place this side-effect loop right next to your existing timer interval useEffect hook
// Update this specific synchronization hook in your code:
useEffect(() => {
  // ONLY overwrite the time if the timer is idle AND the configuration menu is open
  if (!isActive && isConfigOpen) {
    const hrs = parseInt(inputHrs, 10) || 0;
    const mins = parseInt(inputMins, 10) || 0;
    const secs = parseInt(inputSecs, 10) || 0;
    
    setTotalSecondsLeft((hrs * 3600) + (mins * 60) + secs);
  }
}, [inputHrs, inputMins, inputSecs, isActive, isConfigOpen]); // Added isConfigOpen to dependencies


const stopAlarm = () => {
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0; // Rewinds the track completely back to the start
  }
};

const handleStartStop = () => {
  if (!isActive) {
    stopAlarm(); // Clear any running alert if starting fresh
    
    // 1. Check if we are starting fresh from zero, or resuming a paused timer
    if (totalSecondsLeft === 0) {
      const hrs = parseInt(inputHrs, 10) || 0;
      const mins = parseInt(inputMins, 10) || 0;
      const secs = parseInt(inputSecs, 10) || 0;
      
      const calculatedTotal = (hrs * 3600) + (mins * 60) + secs;
      
      if (calculatedTotal > 0) {
        setTotalSecondsLeft(calculatedTotal);
        setIsActive(true);
        setIsConfigOpen(false);
      }
    } else {
      // 2. RESUME: If totalSecondsLeft is greater than 0, just turn the clock back on!
      setIsActive(true);
      setIsConfigOpen(false);
    }
  } else {
    // PAUSE: Just turn off the active state interval loop
    setIsActive(false);
  }
};


  const handleReset = () => {
    setIsActive(false);
    if (audioRef.current) { audioRef.current.pause(); audioRef.current.currentTime = 0; }
    setTotalSecondsLeft(0);
  };

const formatTimeDisplay = (masterSeconds: number) => {
  const hrs = Math.floor(masterSeconds / 3600);
  const mins = Math.floor((masterSeconds % 3600) / 60);
  const secs = masterSeconds % 60;

  const pad = (num: number) => String(num).padStart(2, "0");

  // Conditional format mapping: Drops the hour digits if they evaluate to zero
  if (hrs > 0) {
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  } else {
    return `${pad(mins)}:${pad(secs)}`;
  }
};

  return (
    <div style={{
      width: "100vw",
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: activeStyle.bg,
      color: activeStyle.text,
      position: "relative",
      boxSizing: "border-box",
      padding: "20px",
      overflow: "hidden"
    }}>
      
      {/* Floating Gear Action Anchor (Top Right Corner) */}
      <button 
        onClick={() => setIsConfigOpen(!isConfigOpen)}
        style={{
          position: "absolute",
          top: "15px",
          right: "15px",
          background: "transparent",
          border: "none",
          color: activeStyle.text,
          cursor: "pointer",
          opacity: 0.6,
          zIndex: 10,
          transition: "opacity 0.2s"
        }}
        onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
        onMouseLeave={(e) => e.currentTarget.style.opacity = "0.6"}
      >
        {isConfigOpen ? <CloseIcon /> : <SettingsIcon />}
      </button>

      {/* Main High-Visibility Digital Clock Face View */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", width: "100%" }}>
        <h1 style={{
  // This says: Minimum 1.5rem, scale naturally at 11% of viewport width, but hard-stop at 5.5rem max.
  fontSize: "clamp(1.5rem, 11vw, 5.5rem)", 
  margin: 0,
  fontFamily: "monospace",
  fontWeight: "bold",
  lineHeight: 1,
  whiteSpace: "nowrap", // Crucial: Stops the clock text from ever breaking onto two lines
  color: totalSecondsLeft === 0 ? "#d13438" : activeStyle.text
}}>
  {formatTimeDisplay(totalSecondsLeft)}
</h1>

        {/* Display Primary Controls inline with the clock for rapid click actions */}
        <div style={{ display: "flex", gap: "10px" }}>
          <Button appearance="primary" onClick={handleStartStop}>
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button appearance="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>

      {/* Absolute Backdrop Configuration Panel Overlay */}
      {isConfigOpen && (
  <div style={{
    position: "absolute",
    top: 0, left: 0, right: 0, bottom: 0,
    backgroundColor: `${activeStyle.bg}E6`, /* 90% opacity alpha hex mix */
    backdropFilter: "blur(6px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
    padding: "clamp(10px, 3vw, 20px)",
    boxSizing: "border-box"
  }}>
    <div style={{
      width: "100%",
      maxWidth: "360px",
      maxHeight: "90vh", /* Ensures the menu never gets taller than the widget container */
      backgroundColor: activeStyle.cardBg,
      border: `1px solid ${activeStyle.border}`,
      borderRadius: "12px",
      padding: "clamp(12px, 4vw, 25px)",
      boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
      display: "flex",
      flexDirection: "column",
      gap: "clamp(8px, 2.5vh, 15px)", /* Responsive spacing between menu items */
      boxSizing: "border-box",
      overflow: "hidden" /* Internal protection */
    }}>
      
      {/* Scalable Section Header */}
      <h3 style={{ 
        margin: 0, 
        fontSize: "clamp(0.9rem, 3.5vw, 1.2rem)", 
        fontWeight: "bold",
        color: activeStyle.text 
      }}>
        Timer Configurations
      </h3>
      
      {/* Entry Duration Track Grid (Hours / Minutes / Seconds) */}
        <div style={{ 
        display: "grid", 
        gridTemplateColumns: "repeat(3, minmax(0, 1fr))", /* Forces equal truncation protection */
        gap: "clamp(4px, 1vw, 8px)",
        width: "100%"
        }}>
        {/* Style override targeting the inner input scales */}
        <Field label={<span style={{ fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)" }}>Hours</span>}>
  <Input 
    type="number" 
    min="0" 
    value={inputHrs} 
    onChange={(_e, d) => setInputHrs(d.value)} 
    style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", width: "100%", minWidth: "40px" }} /* Added width & minWidth */
  />
</Field>
<Field label={<span style={{ fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)" }}>Mins</span>}>
  <Input 
    type="number" 
    min="0" 
    max="59" 
    value={inputMins} 
    onChange={(_e, d) => setInputMins(d.value)} 
    style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", width: "100%", minWidth: "40px" }} 
  />
</Field>
<Field label={<span style={{ fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)" }}>Secs</span>}>
  <Input 
    type="number" 
    min="0" 
    max="59" 
    value={inputSecs} 
    onChange={(_e, d) => setInputSecs(d.value)} 
    style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", width: "100%", minWidth: "40px" }} 
  />
</Field>
      </div>

      {/* Profile Dropdowns - Styled with responsive typography */}
      <Field label={<span style={{ fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)" }}>Alarm Profile</span>}>
        <Select value={selectedSound} onChange={(_e, d) => setSelectedSound(d.value)} style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", width: "100%" }}>
          {ALARM_SOUNDS.map((sound) => (
            <option key={sound.url} value={sound.url}>{sound.name}</option>
          ))}
        </Select>
      </Field>

      <Field label={<span style={{ fontSize: "clamp(0.7rem, 2.5vw, 0.9rem)" }}>Theme Appearance</span>}>
        <Select value={currentTheme} onChange={(_e, d) => setCurrentTheme(d.value as any)} style={{ fontSize: "clamp(0.8rem, 2.5vw, 1rem)", width: "100%" }}>
          <option value="light">Classic Light</option>
          <option value="dark">Pro Dark Mode</option>
          <option value="matrix">Terminal Green</option>
          <option value="sunset">Warm Sunset</option>
        </Select>
      </Field>

      {/* Responsive Interaction Action Button */}
      <Button 
        appearance="subtle" 
        onClick={() => setIsConfigOpen(false)} 
        style={{ 
          marginTop: "4px",
          fontSize: "clamp(0.8rem, 2.5vw, 1rem)",
          padding: "8px"
        }}
      >
        Apply & Close
      </Button>
      
    </div>
  </div>
)}

    </div>
  );
}