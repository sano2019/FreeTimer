import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { Button, Input, Select } from "@fluentui/react-components";
import { THEMES, useTimerStyles } from "./Timer.styles";

import alarmClock1 from "../../../assets/alarms/compressed_Alarm_clock_-_01.ogg";
import alarmClock2 from "../../../assets/alarms/compressed_Alarmclock-mechanical.ogg";
import alarmClock3 from "../../../assets/alarms/compressed_Beep_alarm_clock.ogg";
import alarmClock4 from "../../../assets/alarms/compressed_Sonnerie_classique_reveil.ogg";

const ALARM_SOUNDS = [
  { name: "Digital Beep Loop", url: alarmClock1 },
  { name: "Mechanical Bell Alarm", url: alarmClock2 },
  { name: "Electronic Beep Beep", url: alarmClock3 },
  { name: "Bedside Alarm", url: alarmClock4 },
];

const SettingsIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="12" cy="12" r="3"></circle>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
  </svg>
);

const CloseIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="18" height="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export default function Timer() {
  const styles = useTimerStyles();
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

  useEffect(() => {
    stopAlarm();
    if (selectedSound) {
      audioRef.current = new Audio(selectedSound);
    } else if (ALARM_SOUNDS.length > 0) {
      audioRef.current = new Audio(ALARM_SOUNDS[0].url);
    }
  }, [selectedSound]);

  // 🚀 HIGH-PRECISION GRAPHICS ENGINE FRAME LOOP (NO SETINTERVAL)
  useEffect(() => {
    let animationFrameId: number;

    if (isActive) {
      const startTime = performance.now();
      const secondsAtStart = totalSecondsLeft;

      const renderFrame = () => {
        const currentTime = performance.now();
        // Measure real-world wall-clock elapsed time down to the millisecond
        const elapsedTimeInSeconds = Math.floor((currentTime - startTime) / 1000);
        const nextRemaining = secondsAtStart - elapsedTimeInSeconds;

        if (nextRemaining <= 0) {
          setIsActive(false);
          setTotalSecondsLeft(0);
          if (audioRef.current) audioRef.current.play().catch(() => {});
        } else {
          setTotalSecondsLeft(nextRemaining);
          // Recursively request the next monitor frame paint step
          animationFrameId = requestAnimationFrame(renderFrame);
        }
      };

      // Kick off the initial layout paint check loop thread
      animationFrameId = requestAnimationFrame(renderFrame);
    }

    // Clean cleanup hook kills frame painting operations when user clicks pause
    return () => {
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, [isActive]);

  useEffect(() => {
    if (!isActive && isConfigOpen) {
      const hrs = parseInt(inputHrs, 10) || 0;
      const mins = parseInt(inputMins, 10) || 0;
      const secs = parseInt(inputSecs, 10) || 0;

      const calculatedTotal = hrs * 3600 + mins * 60 + secs;

      // ===== KEY FIX: Cache BOTH the runtime timer and the baseline reset snapshot together =====
      setTotalSecondsLeft(calculatedTotal);
      setInitialSeconds(calculatedTotal);
    }
  }, [inputHrs, inputMins, inputSecs, isActive, isConfigOpen]);

  useEffect(() => {
    // Check if Office settings exist for each value, otherwise fall back to your defaults
    const savedTheme = Office.context.document.settings.get("timerTheme");
    const savedSound = Office.context.document.settings.get("timerSound");
    const savedHrs = Office.context.document.settings.get("timerHrs");
    const savedMins = Office.context.document.settings.get("timerMins");
    const savedSecs = Office.context.document.settings.get("timerSecs");

    if (savedTheme) setCurrentTheme(savedTheme);
    if (savedSound) setSelectedSound(savedSound);
    if (savedHrs) setInputHrs(savedHrs);
    if (savedMins) setInputMins(savedMins);
    if (savedSecs) setInputSecs(savedSecs);

    // Calculate the starting layout clock countdown pool from saved values
    const hrs = parseInt(savedHrs || "0", 10);
    const mins = parseInt(savedMins || "1", 10);
    const secs = parseInt(savedSecs || "0", 10);
    const total = hrs * 3600 + mins * 60 + secs;

    setTotalSecondsLeft(total);
    setInitialSeconds(total);
  }, []);

  const stopAlarm = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsAudioTesting(false);
  };

  const handleTestSound = () => {
    if (!audioRef.current) return;
    if (isAudioTesting) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsAudioTesting(false);
    } else {
      stopAlarm();
      audioRef.current
        .play()
        .then(() => {
          setIsAudioTesting(true);
          if (audioRef.current) {
            audioRef.current.onended = () => setIsAudioTesting(false);
          }
        })
        .catch((err) => console.warn("Audio playback blocked:", err));
    }
  };

  const handleStartStop = () => {
    if (!isActive) {
      stopAlarm();

      // If the timer ran completely to zero, reset it to the last configured baseline snapshot
      if (totalSecondsLeft === 0) {
        setTotalSecondsLeft(initialSeconds);
      }

      setIsActive(true);
      setIsConfigOpen(false);
    } else {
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

    return hrs > 0 ? `${pad(hrs)}:${pad(mins)}:${pad(secs)}` : `${pad(mins)}:${pad(secs)}`;
  };

  const handleApplyAndClose = () => {
    // 1. Stage the key/value pairs into Office memory
    Office.context.document.settings.set("timerTheme", currentTheme);
    Office.context.document.settings.set("timerSound", selectedSound);
    Office.context.document.settings.set("timerHrs", inputHrs);
    Office.context.document.settings.set("timerMins", inputMins);
    Office.context.document.settings.set("timerSecs", inputSecs);

    // 2. Write and save the keys permanently to the active PPTX file metadata container
    Office.context.document.settings.saveAsync((asyncResult) => {
      if (asyncResult.status === Office.AsyncResultStatus.Failed) {
        console.error("Settings save failed:", asyncResult.error.message);
      } else {
        console.log("Settings successfully saved to document!");
      }
    });

    // 3. Dismiss the configuration overlay panel layout
    setIsConfigOpen(false);
  };

  return (
    <div
      className={styles.rootContainer}
      style={
        {
          backgroundColor: activeStyle.bg,
          color: activeStyle.text,
          border: `2px solid ${activeStyle.outerBorder}`,

          // Cascading CSS properties sent straight to your stylesheets
          "--theme-text-color": isAudioTesting ? "#ffffff" : activeStyle.text,
          "--theme-border-color": activeStyle.border,
          "--theme-highlight-text-color": activeStyle.highlightText,

          // ===== ADD THIS NEW CUSTOM PROPERTIE VARIABLE HOOK =====
          "--theme-highlight-bg-color": activeStyle.highlightBg,
        } as React.CSSProperties
      }
    >
      <button
        onClick={() => setIsConfigOpen(!isConfigOpen)}
        className={styles.gearButton}
        style={{ color: activeStyle.text }}
      >
        {isConfigOpen ? <CloseIcon /> : <SettingsIcon />}
      </button>

      <div className={styles.mainClockView}>
        <h1
          className={styles.clockText}
          style={{ color: totalSecondsLeft === 0 ? "#d13438" : activeStyle.text }}
        >
          {formatTimeDisplay(totalSecondsLeft)}
        </h1>

        <div className={styles.controlsRow}>
          <Button appearance="primary" onClick={handleStartStop}>
            {isActive ? "Pause" : "Start"}
          </Button>
          <Button appearance="outline" onClick={handleReset}>
            Reset
          </Button>
        </div>
      </div>

      {isConfigOpen && (
        <div className={styles.modalBackdrop} style={{ backgroundColor: `${activeStyle.bg}FA` }}>
          <div
            className={styles.modalCard}
            style={{
              backgroundColor: activeStyle.cardBg,
              border: `1px solid ${activeStyle.border}`,
            }}
          >
            <div className={styles.modalHeader}>
              <h3 className={styles.modalTitle} style={{ color: activeStyle.text }}>
                Timer Configurations
              </h3>
            </div>

            <div className={styles.durationGrid}>
              {/* Hours Input: Enforce a minimum of 0, no maximum */}
              <div className={styles.inlineInputWrapper}>
                <span className={styles.inputLabelText}>H:</span>
                <Input
                  type="number"
                  min="0"
                  value={inputHrs}
                  onChange={(_e, d) => {
                    const val = parseInt(d.value, 10);
                    // If empty or negative, default back to "0"
                    setInputHrs(isNaN(val) || val < 0 ? "0" : String(val));
                  }}
                  className={styles.inputFieldOverride}
                />
              </div>

              {/* Minutes Input: Enforce absolute 0-59 bounds */}
              <div className={styles.inlineInputWrapper}>
                <span className={styles.inputLabelText}>M:</span>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={inputMins}
                  onChange={(_e, d) => {
                    const val = parseInt(d.value, 10);
                    if (isNaN(val) || val < 0) {
                      setInputMins("0");
                    } else if (val > 59) {
                      setInputMins("59"); // Clamp hard at 59
                    } else {
                      setInputMins(String(val));
                    }
                  }}
                  className={styles.inputFieldOverride}
                />
              </div>

              {/* Seconds Input: Enforce absolute 0-59 bounds */}
              <div className={styles.inlineInputWrapper}>
                <span className={styles.inputLabelText}>S:</span>
                <Input
                  type="number"
                  min="0"
                  max="59"
                  value={inputSecs}
                  onChange={(_e, d) => {
                    const val = parseInt(d.value, 10);
                    if (isNaN(val) || val < 0) {
                      setInputSecs("0");
                    } else if (val > 59) {
                      setInputSecs("59"); // Clamp hard at 59
                    } else {
                      setInputSecs(String(val));
                    }
                  }}
                  className={styles.inputFieldOverride}
                />
              </div>
            </div>

            <div className={styles.dropdownRowWrapper}>
              <span className={styles.dropdownLabelText}>Sound:</span>
              <Select
                value={selectedSound}
                onChange={(_e, d) => setSelectedSound(d.value)}
                className={styles.selectOverride}
              >
                {ALARM_SOUNDS.map((sound) => (
                  <option key={sound.url} value={sound.url}>
                    {sound.name}
                  </option>
                ))}
              </Select>
            </div>

            <div className={styles.dropdownRowWrapper}>
              <Button
                appearance={isAudioTesting ? "primary" : "outline"}
                onClick={handleTestSound}
                className={styles.testButtonOverride} /* Reusing your original class */
                style={{ width: "100%" }} /* Adding the width override inline */
              >
                {isAudioTesting ? "Stop Sound Preview" : "Test Sound Preview"}
              </Button>
            </div>

            <div className={styles.dropdownRowWrapper}>
              <span className={styles.dropdownLabelText}>Theme:</span>
              <Select
                value={currentTheme}
                onChange={(_e, d) => setCurrentTheme(d.value as any)}
                className={styles.selectOverride}
              >
                <option value="light">Light</option>
                <option value="dark">Dark</option>
                <option value="matrix">Matrix</option>
                <option value="sunset">Sunset</option>
              </Select>
            </div>

            <Button
              appearance="subtle"
              onClick={handleApplyAndClose} /* Updated to save your configurations natively */
              className={styles.dismissButton}
            >
              Apply & Close
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
