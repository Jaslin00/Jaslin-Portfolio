# Jaslin Varghese — Scroll-Animated Portfolio

Interactive multi-page portfolio website for **Jaslin Varghese** (Computer Science & Cyber Security Graduate, Malappuram, Kerala), featuring an opening editorial cover page, a 240-frame scroll-driven HTML5 Canvas landing page, a dedicated Projects archive, and individual project case-study pages with real application screenshots.

## Project Structure

- `index.html` — Opening crimson-and-black editorial cover gate (`#cover-gate` with `#cover-canvas`, `PORTFOLIO` typography, and `cover-portrait.jpg`) followed by the scroll-animated landing page (`<canvas id="stage">` driving 240 `1920×1080` JPG frames smoothly from top to `.site-footer`).
- `projects.html` — Dedicated Projects & Security Labs page with interactive category filters (`All Work`, `AI & ML`, `Full Stack`, `Cyber Security`), 3 linked case-study cards, Education & Credentials, and low-opacity orange-red radial glows.
- `projects/`
  - `case-study.css` — Shared stylesheet for all individual case-study pages.
  - `bug-triaging.html` — **AI-Powered Bug Triaging System** (`Python`, `FastAPI`, `DistilBERT`, `PyTorch`, `PostgreSQL`, `WebSockets`, `GitHub API`) with real captures (`issue-assignment.png`, `triage-dialog.png`, `sprint-board.png`) and repo link `https://github.com/Jaslin00/Bug-Triage-Project.git`.
  - `eventhub.html` — **EventHub — College Event Management System** (`Python`, `HTML`, `CSS`, `JavaScript`, `PostgreSQL`) with real captures (`eventhub-admin.png`, `eventhub-student-activities.png`) and repo link `https://github.com/Jaslin00/College-Event-Management-System.git`.
  - `security-labs.html` — **Recon, Phishing & Audit Labs** (Elevate Labs internship using `Nmap`, `Wireshark`, phishing awareness simulations, steganography, and `Hydra`).
- `assets/` — Cover portrait (`cover-portrait.jpg`), project cover visuals (`bug-triage-cover.jpg`, `eventhub-cover.jpg`, `security-labs-cover.jpg`), and real application UI screenshots (`issue-assignment.png`, `triage-dialog.png`, `sprint-board.png`, `eventhub-admin.png`, `eventhub-student-activities.png`).
- `frames/` — 240 sequential `1920×1080` JPG frames (`ezgif-frame-001.jpg` through `ezgif-frame-240.jpg`).

## Key Highlights

- **Unified Laptop & Mobile Layout**: Fluid `clamp()` scaling preserves the exact multi-column, orbital, and cover compositions across both desktop and mobile viewports.
- **Smooth Scroll Engine**: Progressive keyframe-priority preloading, async `img.decode()`, delta-time exponential damping (`1 - Math.exp(-9.5 * dt)`), sub-frame crossfade blending, and scroll progress bounded to `.site-footer`.
- **Contact Form Note**: `#grow-form` currently validates and confirms locally on the client side; connect a static form endpoint (e.g. FormSubmit, Web3Forms, or Formspree) or backend before going live to receive email inquiries.

## Running Locally

From the project root directory (`E:\Jez\New Port`):

```powershell
python -m http.server 8080 --bind 127.0.0.1
```

Open:
- Landing Page & Cover: `http://localhost:8080`
- Projects Archive: `http://localhost:8080/projects.html`
- Case Studies: `http://localhost:8080/projects/bug-triaging.html`, `http://localhost:8080/projects/eventhub.html`, `http://localhost:8080/projects/security-labs.html`
