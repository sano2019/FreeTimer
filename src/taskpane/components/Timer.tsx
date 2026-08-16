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
    name: "Mechanical Bell Alarm", 
    url: alarmClock2
  },
  { 
    name: "Electronic Beep Beep", 
    url: alarmClock3
  },
  { 
    name: "Bedside Alarm", 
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
    outerBorder: "#cccccc"
  },
  dark: { 
    bg: "#1b1a19", cardBg: "#292827", text: "#f3f2f1", border: "#484644",
    outerBorder: "#3a3938"
  },
  matrix: { 
    bg: "#000000", cardBg: "#050c05", text: "#00ff00", border: "#005500",
    outerBorder: "#00ff00"
  },
  sunset: { 
    bg: "#fdf2f0", cardBg: "#fff0f0", text: "#4a0e17", border: "#fbc5c5",
    outerBorder: "#fbc5c5"
  }
};

export default function Timer() {
  const [currentTheme, setCurrentTheme] = useState<keyof typeof THEMES>("light");
  const [isConfigOpen, setIsConfigOpen] = useState<boolean>(false);
  
  const [inputHrs, setInputHrs] = useState<string>("0");
  const [inputMins, setInputMins] = useState<string>("1");
  const [inputSecs, setInputSecs] = useState<string>("0");
  const [selectedSound, setSelectedSound] = useState<string>(""); 

  const [initialSeconds, setInitialSeconds] = useState<number>(60);
  const [totalSecondsLeft, setTotalSecondsLeft] = useState<number>(60);
  const [isActive, setIsActive] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isAudioTesting, setIsAudioTesting] = useState<boolean>(false);

  const activeStyle = THEMES[currentTheme];

  // Instantiates audio element whenever selection shifts
useEffect(() => {
  // 1. Kill any active sound previews or countdown alarms when the dropdown shifts
  stopAlarm(); 

  // 2. Initialize the fresh audio module with the new track path
  if (selectedSound) {
    audioRef.current = new Audio(selectedSound);
  } else if (ALARM_SOUNDS.length > 0) {
    // Fallback default index anchor tracking assignment
    audioRef.current = new Audio(ALARM_SOUNDS[0].url);
  }
}, [selectedSound]);

  // Countdown processing engine interval loop
  useEffect(() => {
  let intervalId: any = null;
  
  if (isActive) {
    intervalId = setInterval(() => {
      setTotalSecondsLeft((prev) => {
        // If the timer reaches 1, the next tick is zero
        if (prev <= 1) {
          setIsActive(false); // Stop the loop interval cleanly
          if (audioRef.current) audioRef.current.play().catch(() => {});
          return 0;
        }
        return prev - 1; // Otherwise, subtract 1 second normally
      });
    }, 1000);
  }
  
  return () => { if (intervalId) clearInterval(intervalId); };
}, [isActive]);

  // Sync inputs with layout only when idle and panel is active
  useEffect(() => {
    if (!isActive && isConfigOpen) {
      const hrs = parseInt(inputHrs, 10) || 0;
      const mins = parseInt(inputMins, 10) || 0;
      const secs = parseInt(inputSecs, 10) || 0;
      
      setTotalSecondsLeft((hrs * 3600) + (mins * 60) + secs);
    }
  }, [inputHrs, inputMins, inputSecs, isActive, isConfigOpen]);

const stopAlarm = () => {
  if (audioRef.current) {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
  }
  setIsAudioTesting(false); // Reset the button label state
};

  const handleTestSound = () => {
  if (!audioRef.current) return;

  if (isAudioTesting) {
    // If it's already playing, stop it and reset state
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setIsAudioTesting(false);
  } else {
    // Stop any active countdown alarm sound first
    stopAlarm();
    
    // Play the current selection stream
    audioRef.current.play()
      .then(() => {
        setIsAudioTesting(true);
        
        // Automatically flip the button state back to "Test" when the sound file ends naturally
        if (audioRef.current) {
          audioRef.current.onended = () => {
            setIsAudioTesting(false);
          };
        }
      })
      .catch((err) => {
        console.warn("Audio playback blocked or failed:", err);
      });
  }
};

  const handleStartStop = () => {
  if (!isActive) {
    stopAlarm();
    
    // Only capture new input configs if we are launching a fresh timer
    if (totalSecondsLeft === 0) {
      const hrs = parseInt(inputHrs, 10) || 0;
      const mins = parseInt(inputMins, 10) || 0;
      const secs = parseInt(inputSecs, 10) || 0;
      
      const calculatedTotal = (hrs * 3600) + (mins * 60) + secs;
      
      if (calculatedTotal > 0) {
        setInitialSeconds(calculatedTotal); // Cache the new baseline value explicitly
        setTotalSecondsLeft(calculatedTotal);
        setIsActive(true);
        setIsConfigOpen(false);
      }
    } else {
      // Resume from pause cleanly
      setIsActive(true);
      setIsConfigOpen(false);
    }
  } else {
    // Pause action handler
    setIsActive(false);
  }
};

  const handleReset = () => {
    setIsActive(false);
    stopAlarm();
    setTotalSecondsLeft(initialSeconds);
  };

  const formatTimeDisplay = (masterSeconds: number) => {
    const hrs = Math.floor(masterSeconds / 3600);
    const mins = Math.floor((masterSeconds % 3600) / 60);
    const secs = masterSeconds % 60;

    const pad = (num: number) => String(num).padStart(2, "0");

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
      overflow: "hidden",
      border: `2px solid ${activeStyle.outerBorder}`,
      borderRadius: "4px"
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
          fontSize: "clamp(1.5rem, 11vw, 5.5rem)", 
          margin: 0,
          fontFamily: "monospace",
          fontWeight: "bold",
          lineHeight: 1,
          whiteSpace: "nowrap",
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
    backgroundColor: `${activeStyle.bg}FA`, /* Increased alpha opacity for sharp reading on tiny views */
    backdropFilter: "blur(4px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 5,
    padding: "6px", /* Ultra tight safety border padding */
    boxSizing: "border-box"
  }}>
    <div style={{
      width: "100%",
      maxHeight: "95vh",
      overflowY: "auto",
      backgroundColor: activeStyle.cardBg,
      border: `1px solid ${activeStyle.border}`,
      borderRadius: "8px",
      padding: "10px", /* Tight interior workspace padding */
      boxShadow: "0 6px 20px rgba(0,0,0,0.12)",
      display: "flex",
      flexDirection: "column",
      gap: "8px", /* Tighter gap grouping */
      boxSizing: "border-box"
    }}>
      
      {/* Micro Section Header Grid Layout including the Close Action Button right next to it */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0, fontSize: "clamp(0.75rem, 2.8vw, 0.95rem)", fontWeight: "bold", color: activeStyle.text }}>
          Timer Configurations
        </h3>
      </div>
      
      {/* Entry Duration Track Horizontal Flow Grid */}
      <div style={{ 
        display: "grid", 
        gridTemplateColumns: "1fr 1fr 1fr", 
        gap: "4px",
        width: "100%"
      }}>
        {/* We use an inline style flex row wrapper to force the labels to sit next to the fields! */}
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", opacity: 0.8 }}>H:</span>
          <Input type="number" min="0" value={inputHrs} onChange={(_e, d) => setInputHrs(d.value)} style={{ fontSize: "0.8rem", height: "24px", minWidth: "30px", width: "100%" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", opacity: 0.8 }}>M:</span>
          <Input type="number" min="0" max="59" value={inputMins} onChange={(_e, d) => setInputMins(d.value)} style={{ fontSize: "0.8rem", height: "24px", minWidth: "30px", width: "100%" }} />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
          <span style={{ fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", opacity: 0.8 }}>S:</span>
          <Input type="number" min="0" max="59" value={inputSecs} onChange={(_e, d) => setInputSecs(d.value)} style={{ fontSize: "0.8rem", height: "24px", minWidth: "30px", width: "100%" }} />
        </div>
      </div>

      {/* Profile Audio Dropdown Row Layout */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%" }}>
        <span style={{ fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", minWidth: "40px", opacity: 0.8 }}>Sound:</span>
        <Select 
          value={selectedSound} 
          onChange={(_e, d) => setSelectedSound(d.value)} 
          style={{ fontSize: "0.8rem", height: "24px", flex: 1 }}
        >
          {ALARM_SOUNDS.map((sound) => (
            <option key={sound.url} value={sound.url}>{sound.name}</option>
          ))}
        </Select>
        <Button
          appearance={isAudioTesting ? "primary" : "outline"}
          onClick={handleTestSound}
          style={{ fontSize: "0.7rem", height: "24px", padding: "0 6px", minHeight: "24px" }}
        >
          {isAudioTesting ? "Stop" : "Test"}
        </Button>
      </div>

      {/* Theme Selection Dropdown Row Layout */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", width: "100%" }}>
        <span style={{ fontSize: "clamp(0.65rem, 2.2vw, 0.8rem)", minWidth: "40px", opacity: 0.8 }}>Theme:</span>
        <Select 
          value={currentTheme} 
          onChange={(_e, d) => setCurrentTheme(d.value as any)} 
          style={{ fontSize: "0.8rem", height: "24px", flex: 1 }}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
          <option value="matrix">Matrix</option>
          <option value="sunset">Sunset</option>
        </Select>
      </div>

      {/* Mini Dismiss Button */}
      <Button 
        appearance="subtle" 
        onClick={() => setIsConfigOpen(false)} 
        style={{ 
          marginTop: "2px",
          fontSize: "0.75rem",
          height: "26px",
          minHeight: "26px",
          width: "100%"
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
