<div align="center">

  <img src="favicon5.gif" alt="PrepX Logo" width="120" height="120" style="border-radius: 20px;">

  # 📚 PrepX

  ### *Your All-in-One Academic & Campus Companion*

  A modern, glassmorphism-styled web portal built for students to access course materials, calculate SGPA/CGPA, browse batch timetables, and view campus utilities in one place.

  [![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
  [![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
  [![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
  [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
  [![Vercel](https://img.shields.io/badge/Hosted_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/)
  [![License](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](LICENSE)
  [![Status](https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge)]()

  <p align="center">
    <a href="#-overview">Overview</a> •
    <a href="#-key-features">Key Features</a> •
    <a href="#-utility-suite">Utility Suite</a> •
    <a href="#-tech-stack--dependencies">Tech Stack</a> •
    <a href="#-quick-start">Quick Start</a> •
    <a href="#-project-structure">Project Structure</a> •
    <a href="#-customization-guide">Customization</a> •
    <a href="#-deployment">Deployment</a> •
    <a href="#-contributing">Contributing</a>
  </p>

</div>

---

## 🌟 Overview

**PrepX** (`prepx.fun`) brings fragmented Google Drive folders, batch schedules, grade calculations, and everyday campus info together into a single dark glassmorphism interface. Students can browse subjects by academic year and semester, filter subjects in real time, and launch dedicated utilities for timetables, CGPA calculation, campus WiFi credentials, and the campus map.

---

## ✨ Key Features

| Feature | Description | Highlights |
| :--- | :--- | :--- |
| 📚 **Academic Notes Vault** | Organizes course materials across **Year 1** (Sem 1 Pool A & Sem 2 Pool B) and **Year 2** (Sem 3), plus Year 3 & Year 4 sections. | 1-click Google Drive Preview (`👁`) and download notice modal (`⬇`) |
| ⚡ **Instant Search** | Filter subject cards live by title (e.g., `Data Structures`, `Calculus`). | Client-side DOM filtering with automatic accordion expansion |
| 📅 **Interactive Timetable** | Dedicated batch schedule portal supporting custom edits, alternate weeks, and electives. | 520 batch JSON schedules, elective picker modal, & PNG download |
| 📊 **CGPA Calculator** | Built-in grade calculator for computing Semester GPA (SGPA) and Cumulative CGPA. | Year 1 Pool A & Pool B support with credit weightings & `A+`–`F` scale |
| 📶 **WiFi Credentials Vault** | Quick-access modal containing 13 campus and hostel WiFi networks. | Click-to-reveal, click-to-copy, & downloadable PNG cheat-sheet card |
| 🗺️ **Campus Map Viewer** | Lazy-loaded modal displaying the high-resolution campus map (`map.png`). | Scrollable viewer with one-click image download (`tiet-campus-map.png`) |
| 🚀 **Bandwidth Optimization** | Lightweight asset loading tailored for fast loads on desktop and mobile. | Responsive backgrounds (`mario.gif` / `pmario.mov`), `preload="none"` video, & Vercel cache headers |

---

## 🛠️ Utility Suite

PrepX includes integrated tools accessible from the main interface:

### 1. 📅 Batch Timetable Portal (`/timetable/`)
- **Batch Lookup**: Load pre-populated schedules for 520 batches (e.g., `1A11`, `1B71`) from `/timetable/schedules/*.json`.
- **Custom Slot Editing**: Click any grid cell to add or edit a **Lecture**, **Practical**, or **Tutorial** with subject auto-fill (`subjects.json` / `all_courses.json`), venue, course code, and **Alternate Week 1 / Week 2** flags.
- **Elective Picker & Export**: Choose electives for shared slots via the elective modal and export the full timetable as an image (`html2canvas`).

### 2. 📊 CGPA / GPA Calculator (`/GPAcalc/`)
- **Year Dashboard**: Provides a clean Year 1–4 overview and tracks Cumulative CGPA.
- **Year 1 Pools**: Supports **Pool A** (`UES103`, `UES013`, `UMA022`, `UEN008`, `UCB009`, `UTA032`) and **Pool B** (`UHU003`, `UES102`, `UMA023`, `UPH013`, `UES101`, `UTA032`), including credit weightings and a 10-point grading scale (`A+` to `F`).
- *(Years 2–4 calculators are planned and currently display a coming-soon placeholder.)*

### 3. 📶 Campus WiFi & Map Modals
- **WiFi Vault** (top-left WiFi button): Click any network row to reveal its password, click again to copy it to your clipboard, or click **Download** to export a styled `prepx-wifi-credentials.png` reference card rendered on HTML5 Canvas.
- **Campus Map** (top-right Map Pin button): Lazy-loads `/map.png` only when opened and supports one-click downloading as `tiet-campus-map.png`.

---

## 💻 Tech Stack & Dependencies

- **Frontend Core**: HTML5, Vanilla CSS3 (CSS Variables, Flexbox/Grid, Glassmorphism, Keyframe Animations), Vanilla JavaScript (ES Modules)
- **Module Bundler**: [Vite `^5.2.0`](https://vitejs.dev/) with custom dev middleware in `vite.config.js` to serve `/timetable/` and `/GPAcalc/` sub-routes cleanly
- **Packages & Integrations**:
  - `@vercel/analytics` (`^2.0.1`) — Vercel Web Analytics (`analytics.js`)
  - Google Analytics (`gtag.js`) — Page & usage tracking
  - `html2canvas` (CDN) — Timetable screenshot/PNG export in `/timetable/`
  - `gifuct-js` (`^2.1.2`) — Included in dependencies *(animated GIF favicon is currently disabled in favor of static `/favicon4.png` to reduce bandwidth)*
- **Typography & Icons**: [Outfit](https://fonts.google.com/specimen/Outfit) via Google Fonts, inline SVGs, Flaticon, Icons8, and Iconify assets

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v16.0 or higher recommended)
- `npm`

### Installation & Local Setup

1. **Clone the Repository**
   ```bash
   git clone https://github.com/lucifer0710/prepx1.git
   cd prepx1
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Launch Local Development Server**
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173`.
   Sub-pages are also served locally at `http://localhost:5173/timetable/` and `http://localhost:5173/GPAcalc/`.

4. **Build & Preview Production Bundle**
   ```bash
   npm run build
   npm run preview
   ```
   Production build output is generated in the `dist/` directory.

---

## 📁 Project Structure

```text
prepx1/
├── index.html                  # Main application layout, course cards & modals
├── style.css                   # Design system, glassmorphism, animations & responsive styles
├── script.js                   # Accordion UI, live search, WiFi/Map modals & lazy backgrounds
├── analytics.js                # Vercel Web Analytics initialization
├── vite.config.js              # Vite config & dev middleware for /timetable/ and /GPAcalc/
├── vercel.json                 # Cache-Control headers for static assets, media & schedule JSONs
├── package.json                # Project metadata, scripts & dependencies
├── mario.gif                   # Desktop background animation (loaded on > 768px viewports)
├── pmario.mov                  # Mobile background video (loaded on <= 768px viewports)
├── asprepx1.mp4                # Year 4 showcase video (preload="none")
├── favicon4.png / favicon5.gif # Site icons & branding assets
│
└── public/                     # Static assets & standalone sub-applications
    ├── favicon4.png            # Shared PNG favicon served from root
    ├── map.png                 # High-resolution campus map image
    ├── GPAcalc/                # CGPA / GPA Calculator mini-app
    │   ├── index.html
    │   ├── style.css
    │   └── script.js
    └── timetable/              # Interactive Timetable portal
        ├── index.html
        ├── style.css
        ├── script.js
        ├── schedule.json       # Primary timetable dataset
        ├── schedule1.json      # Extended timetable dataset
        ├── all_courses.json    # Course catalog metadata
        ├── subjects.json       # Subject code & name mappings
        └── schedules/          # 520 batch-specific JSON schedule files (e.g., 1A11.json)
```

---

## 🔧 Customization Guide

### Adding New Courses

Locate the target `.notes-grid` inside `index.html` and add a new `.note-card`:

```html
<div class="note-card">
    <img src="YOUR_ICON_URL.png" alt="Subject Name" class="subject-img">
    <div class="note-details">
        <span class="note-title">Course Title</span>
        <span class="note-prof">Course Code (e.g., UES103)</span>
    </div>
    <div class="actions">
        <button class="btn-icon view-btn"
            onclick="openLink('YOUR_GOOGLE_DRIVE_LINK', 'view')">👁</button>
        <button class="btn-icon dl-btn"
            onclick="openLink('YOUR_GOOGLE_DRIVE_LINK', 'download')">⬇</button>
    </div>
</div>
```

### Updating WiFi Credentials

Edit the `wifiData` array in `script.js`:

```javascript
const wifiData = [
    { name: "Network SSID", pass: "network-password" },
];
```

### Customizing Theme Colors

Modify the CSS custom properties at the top of `style.css`:

```css
:root {
    --primary: #00f2fe;                  /* Primary Neon Cyan Accent */
    --secondary: #4facfe;                /* Electric Blue Secondary Accent */
    --glass: rgba(20, 20, 30, 0.75);     /* Card Glassmorphic Background */
    --border: rgba(255, 255, 255, 0.15); /* Subtle Glass Border */
}
```

---

## 🌐 Deployment

### Deploying on Vercel (Recommended)

1. Push your repository to GitHub.
2. Import the project in **Vercel**.
3. Use the default Vite build settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. `vercel.json` automatically configures caching headers:
   - `/assets/*` — immutable (`max-age=31536000`)
   - Static images/media — 7 days (`max-age=604800`, `stale-while-revalidate=86400`)
   - `/timetable/*.json` — 1 hour (`max-age=3600`, `stale-while-revalidate=86400`)

---

## 🤝 Contributing

Contributions, bug reports, and feature requests are welcome!

1. Fork the repository (`https://github.com/lucifer0710/prepx1/fork`)
2. Create your feature branch (`git checkout -b feature/AwesomeFeature`)
3. Commit your changes (`git commit -m 'Add AwesomeFeature'`)
4. Push to the branch (`git push origin feature/AwesomeFeature`)
5. Open a Pull Request

---

<div align="center">

  **Made with ❤️ for students everywhere**

  ⭐ **Star this repository** if you find PrepX useful!

</div>
