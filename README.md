# Responsive Internship Board

A beginner-friendly, responsive internship listing interface built with **semantic HTML, CSS and vanilla JavaScript** (no framework). This project is prepared for the EdVyro Full Stack Development milestone.

## Features

- Responsive layout for mobile, tablet and desktop
- Internship cards rendered from the supplied `internships.json` seed data
- Keyword search across role, company, domain, location, description and skills
- Domain and work-mode filters
- Clear-filters action and a helpful empty-results state
- Loading and data-fetch error states with retry
- Accessible landmarks, skip link, explicit form labels, keyboard-operable controls and live status announcements
- Reduced-motion preference support
- HTML escaping for values rendered from the JSON data

## Project files

```text
Responsive-Internship-Board/
├── index.html
├── style.css
├── script.js
├── internships.json
├── README.md
└── screenshots/
    └── .gitkeep
```

## Run locally

The page loads `internships.json` with `fetch()`, so do not open `index.html` directly using a `file://` URL. Start a local server from this folder:

### VS Code
1. Open this folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Right-click `index.html` and choose **Open with Live Server**.

### Python
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Test checklist

- [ ] Search by role, company, skill or keyword.
- [ ] Choose each domain and verify the cards update.
- [ ] Choose Remote, Hybrid and On-site work modes.
- [ ] Search for a phrase with no match and confirm the empty state appears.
- [ ] Clear filters and confirm all records return.
- [ ] Temporarily rename `internships.json` and reload to test the error state and Retry button; restore the file afterward.
- [ ] Use Tab, Shift+Tab, Enter and Space to navigate controls.
- [ ] Test at phone, tablet and desktop widths.
- [ ] Confirm labels, focus outlines and skip link are usable.

## Add real screenshots

After running the finished site, take genuine screenshots of:
1. Desktop view showing the hero and internship cards.
2. Mobile view showing the responsive cards and filters.
3. Search/filter results or the empty-results state.

Save them in `screenshots/` and add them to this README, for example:

```md
![Desktop preview](screenshots/desktop.png)
![Mobile preview](screenshots/mobile.png)
```

Do not use the fictional seed companies as real job endorsements. The listings in `internships.json` are sample data for this demonstration project.

## Publish with GitHub Pages

1. Create a **public** repository on GitHub, for example `responsive-internship-board`.
2. Upload all project files and the `screenshots/` folder. Keep `index.html` at the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select branch `main` and folder `/(root)`, then save.
6. Wait for GitHub Pages to publish. The live URL will look like:
   `https://YOUR-USERNAME.github.io/responsive-internship-board/`
7. Open the live URL on your phone and check that search and filters work.

## EdVyro submission

For the “Responsive Internship Board” milestone, submit one public or view-only project link. The GitHub repository is a good single proof link because it contains the source code, README and screenshots. Include the deployed preview URL near the top of this README after GitHub Pages is live.

## Technology

- HTML5
- CSS3 (Grid, Flexbox, media queries)
- Vanilla JavaScript (DOM rendering, events, Fetch API)
- JSON sample data
