# API 571 Damage Mechanisms Explorer

A lightweight static web dashboard for exploring API 571 damage mechanisms. It includes a hierarchical API 571 menu, searchable mechanism cards, category and severity filters, dashboard metrics, risk breakdowns, a high-risk watchlist, and a detail panel that can be expanded as the content library grows.

The dashboard also includes a PFD Damage Mechanism view for API RP 571 figures 5-65 through 5-80. Each PFD key links to the matching damage mechanism detail card when a matching mechanism exists in the local library.

## Run

Open `index.html` in a browser.

## Project Structure

- `index.html` - Main application markup
- `styles.css` - Responsive visual design
- `app.js` - Damage mechanism data, dashboard metrics, filtering, search, and detail panel behavior
- `assets/pfd/` - Display-ready PFD figure images extracted from the local API RP 571 PDF
- `tools/extract_pfd_pages.py` - Helper script to regenerate the PFD image assets from pages 348-363

## Notes

The included mechanism summaries are starter content for learning and workflow prototyping. Validate technical content against the official API 571 publication before using it for inspection, engineering decisions, or compliance work.
