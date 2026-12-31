# OnGuard — EDI-Ethiopia Interactive Pitch Deck

An Awwwards-style, zero-dependency HTML/CSS/JS presentation deck built specifically for pitching **OnGuard Cybersecurity Technologies** to **Entrepreneurship Development Institute (EDI)-Ethiopia**.

## Quick Start

Double-click `index.html` in Chrome, Edge, or Brave (works offline with graceful system font fallbacks; loads `Space Grotesk`, `Plus Jakarta Sans`, `IBM Plex Mono`, and `Noto Sans Ethiopic` when online).

Or run a quick local server:
```powershell
cd C:\Users\Ammar\.gemini\antigravity\scratch\onguard-pitch-deck
python -m http.server 8080
```
Then open `http://localhost:8080`.

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `→` / `Space` / `PageDown` | Next slide |
| `←` / `PageUp` | Previous slide |
| `G` | Toggle 15-slide Overview Grid (jump instantly during Q&A!) |
| `N` | Toggle Speaker Notes & 10:00 Pitch Timer drawer |
| `E` | Toggle Inline Edit Mode (edit team names, seed grant ETB amount, contact email/phone — saved automatically in browser `localStorage`) |
| `F` | Toggle Fullscreen |
| `P` | Print / Export to crisp 16:9 landscape PDF |
| `Home` / `End` | Jump to first / last slide |
| `Esc` | Close active overlay / drawer |

## Before Your Live Presentation (5-Minute Checklist)

1. **Press `E` (Edit Mode)** and fill in:
   - Real founding team names, roles, degrees, and certifications on **Slide 14**
   - Exact seed grant / pre-seed ask amount in ETB on **Slide 15** (match EDI program cap)
   - Real contact email and `+251` phone number on **Slide 15**
2. **Validate draft pricing** on **Slide 11** (`4,500` / `12,000 ETB/mo` are clearly tagged *Proposed — Pending Pilot Validation*). Edit in `index.html` if you have researched pricing.
3. **Fix the 3 quick bugs on your two live Vercel prototypes** before clicking them during Q&A:
   - `onguard-gold.vercel.app`: link `Customer Login` to `onguard-platform.vercel.app`, and add `/privacy` & `/terms` pages so they don't 404.
   - `onguard-platform.vercel.app`: add a `vercel.json` rewrite (`/(.*) -> /index.html`) so refreshing/deep-linking `/login`, `/app`, or `/admin` never returns 404.
   - `onguard-platform.vercel.app/admin/events`: fix the mock-data generator so `Booking Portal` / `Checkout API` / `Student Portal` events don't duplicate across unrelated organizations at identical timestamps.
4. **Export a PDF backup** (`P` → Save as PDF, Landscape, Margins: None, Background Graphics: ON) just in case the venue asks for a static backup copy.

## Deploy Free to Vercel in 30 Seconds

Since this deck has zero build step, deploy the entire folder directly via Vercel CLI (`vercel`) or drag-and-drop on Netlify/Vercel so judges can revisit the deck URL after your pitch!
