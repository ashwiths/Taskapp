# Taskapp Studio

**Turn any web application or URL into an isolated, PIN-protected Windows desktop app.**

Built with **Tauri v2**, **Rust**, **WebView2**, and **React + TypeScript**, Taskapp Studio lets you package your daily web tools into standalone, full-screen desktop apps with persistent login sessions, custom icons, and quick Windows `.lnk` exports.

---

## Download Windows Installer (`.exe`)

- **Windows (x64) Setup Installer:** [Download Taskapp_0.1.0_x64-setup.exe](https://github.com/ashwiths/Taskapp/raw/main/releases/Taskapp_0.1.0_x64-setup.exe) (`releases/Taskapp_0.1.0_x64-setup.exe`)

### Quick Install
1. Download [`Taskapp_0.1.0_x64-setup.exe`](./releases/Taskapp_0.1.0_x64-setup.exe).
2. Run the NSIS installer wizard (includes Desktop shortcut creation).
3. Launch **Taskapp** and create your first standalone web app in 4 steps.

---

## Key Features

- **Isolated Standalone Sessions (`WebView2`):** Each created app launches in its own dedicated, full-screen WebView2 container with persistent login cookies (`%APPDATA%\com.taskapp.studio\sessions\`)—no browser tabs or address bar clutter.
- **4-Step App Creation Wizard:**
  1. **Identity & Icons:** Name your app, paste any target URL, search built-in brand vectors / online HD favicons, or upload a custom `PNG`, `SVG`, or `ICO` file (automatically converted into a `128x128` Windows `.ico`).
  2. **Launch Engine:** Standalone Taskapp Browser (with Multi-Browser Chrome/Edge support marked *Coming Soon*).
  3. **Hardware-Style PIN Lock:** Optional **4-digit** or **6-digit** PIN lock supporting both mouse dial-pad clicks and physical keyboard / Numpad entry.
  4. **Review & File Export:** Live preview and automatic `.lnk` shortcut generation.
- **Downloads, Desktop & Start Menu `.lnk` Export:** Automatically saves `<AppName>.lnk` with your custom `.ico` icon in **Downloads**, **Desktop**, and **Start Menu (`Programs\Taskapp`)**, with a **Show File Location** button on every dashboard card.
- **Direct Shortcut Launching (`--app=<id>`):** Opening a generated `.lnk` launches only that app (or its centered PIN prompt) without opening the main Taskapp Studio window—and exits cleanly when closed.
- **Dark & Light WebGL2 Ink-Bleed Themes:** Custom WebGL2 organic ink-bleed transition shader paired with a sleek transparent side-border navigation rail (`Home`, `Dashboard`, `Features`, `Create App`, `Philosophy`, `Theme`, and `Settings`).
- **Up to 100 Saved Apps + Backup:** Manage, search, filter, export, and import your workspace configuration (`config.json`).

---

## Tech Stack

- **Desktop Runtime & Backend:** Rust · Tauri v2 · `webview2-com` · `mslnk` · `image`
- **Frontend:** React 19 · TypeScript · Vite · Tailwind CSS v4 · Framer Motion · Lucide Icons · Custom WebGL2 Ink-Bleed Shader
- **Installer:** Windows NSIS (`Taskapp_0.1.0_x64-setup.exe`)

---

## Local Development & Building

### Prerequisites
- Node.js (v20+)
- Rust & Cargo (`rustup`)
- Windows: Visual Studio Build Tools with **Desktop development with C++** (for Tauri native builds)

### Commands
```bash
# Install frontend dependencies
npm install

# Run web frontend in dev mode
npm run dev

# Run native Tauri desktop app in dev mode
npm run tauri:dev

# Build Windows NSIS .exe installer
npm run tauri:build
```

The compiled installer is generated at:
`src-tauri/target/release/bundle/nsis/Taskapp_0.1.0_x64-setup.exe`
