# FreeTimer PowerPoint Add-in

An elegant, high-visibility interactive countdown timer widget designed to embed directly onto Microsoft PowerPoint presentation slides. Built using **React**, **TypeScript**, and **Fluent UI React v9**, this content add-in adapts dynamically to any slide layout window boundary while supporting offline audio alerts and multiple theme aesthetics.

---

## 🚀 Key Features

- 🎛️ **Dual-Stage Overlay Workspace:** Features a clean, distraction-free **Timer Mode** for presenters, paired with an absolute backdrop blur **Configurations Panel** that pops up on demand via a floating gear icon.
- 📦 **100% Offline Capable:** Sound alerts are bundled locally inside the client package using Webpack Asset Modules—ensuring full audio playback functionality even when presenting completely disconnected from the internet.
- 🌓 **Dynamic Contrast Themes:** Supports multiple aesthetic skins including **Classic Light**, **Pro Dark Mode**, **Terminal Matrix**, and **Warm Sunset**. Buttons and interface elements automatically adjust contrast and color tokens dynamically upon focus, hover, or click interactions.
- 📱 **Fluid Responsive Typography:** Uses CSS layout primitives like `clamp()` and container-relative width mapping (`vw`) to allow the digital clock face to auto-scale fluidly across micro banner blocks, slide corners, or massive 4K landscape viewports.
- ⚙️ **Smart Reset Positioning:** Captures execution snapshots seamlessly. Clicking **Reset** snaps the clock face straight back to your configured initial value instead of dropping to zero (`00:00`).

---

## 🛠️ Tech Stack & Architecture

The repository enforces a strict, decoupled design system to keep business execution scripts safe from rendering layouts:

- **`Timer.tsx`**: Houses operational logic including sound handlers, interactive clock interval loops, state managers, and runtime state caching hooks.
- **`Timer.styles.ts`**: Built with Microsoft's atomic CSS-in-JS utility (`makeStyles`), this handles layout sheets, structural spacing, and interactions (hover/focus overlays) using cascades.

---

## 💻 Installation & Prerequisites

Ensure you have [Node.js](https://nodejs.org) (v16+) and npm installed locally on your development machine.

1. **Clone the Repository:**

   ```bash
   git clone https://github.com
   cd FreeTimer
   ```

2. **Install Project Dependencies:**

   ```bash
   npm install
   ```

3. **Install Local SSL Trust Certificates:**
   _(Required by Office Add-ins framework rules to allow secure localhost compilation frameworks over HTTPS)._
   ```bash
   npx office-addin-dev-certs install
   ```

---

## 🏃 Running and Testing Locally

1. **Launch the Local Development Server:**
   This command starts the local Webpack dev engine and automatically instructs your operating system to sideload the manifest blueprint straight into PowerPoint:

   ```bash
   npm start
   ```

2. **PowerPoint Integration:**
   - PowerPoint will boot automatically with a clean template slide.
   - Look for the **FreeTimer** widget embedded right into your slide canvas.
   - If PowerPoint fails to spin up automatically on your platform, you can manually sideload the application using:
     ```bash
     npx office-addin-debugging start manifest.xml powerpoint
     ```

---

## 🏗️ Production Compilations

To prepare the React bundle, compile code optimization minifications, and bundle local binary assets for external hosting servers (such as Azure Static Web Apps, Vercel, or AWS S3), run:

```bash
npm run build
```

This compiles your output artifacts cleanly inside the static `/dist` distribution folder structure.

---

## 📝 Troubleshooting & Cache Flashing

Because PowerPoint locks structural canvas frame shapes into local application profile caches, changing sizes inside `manifest.xml` requires manual cache flushes to display:

- **To flash layout memory configurations via Terminal:**

  ```bash
  npx office-addin-debugging stop manifest.xml
  ```

- **To manually purge stale file parameters from your machine:**
  - **macOS Terminal:**
    ```bash
    rm -rf ~/Library/Containers/com.microsoft.Powerpoint/Data/Library/Caches/
    rm -rf ~/Library/Containers/com.microsoft.Powerpoint/Data/Documents/wef/
    ```
  - **Windows Run Prompt (`Win + R`):** Navigate to `%LOCALAPPDATA%\Microsoft\Office\16.0\Wef\` and delete all hash folders present.

---

## 📄 License

This application is distributed under the [MIT License](LICENSE). Sound profiles are sourced from public domain Creative Commons directories.
