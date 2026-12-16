# SCTTech

Personal site for Chris Kardell: open-source projects, teaching, videos and more.

**Live:** https://www.scttech.com (GitHub Pages from `main` of scttech/scttech.github.io; DNS at Bluehost)

Plain HTML, CSS and JavaScript with no build step. Open `index.html` or serve the folder.

## Updating

- **Projects:** edit `js/projects.js`. Each entry has a `repo`, `title`, `desc`, `category`, `lang` and `topics`,
  plus optional `demo` (live URL, which also makes it eligible for the Spotlight), `logo` (square image in
  `assets/logos/`), `featured` and `buy`.
  Cards show the repo's "About" text from GitHub; `desc` is the fallback when that is empty or GitHub
  can't be reached.
- **Teaching, videos, about, connect:** edit `index.html`.
- **Check for new repos:** `node tools/check-repos.mjs` lists public repos that aren't on the site yet,
  links to repos that are gone or archived, and GitHub Pages demos the site doesn't link. Add repos you
  want to leave off to `tools/repo-ignore.json`.
- **Analytics:** GoatCounter, configured in `js/analytics.js` (`GOATCOUNTER_CODE`; empty turns it off).
  Dashboard: https://scttech.goatcounter.com
- **Interactive resume:** `resume.html`. Edit the stops in `js/resume-data.js` (the file explains each field);
  company icons can go in `assets/companies/`. The map is drawn with d3 (vendored in `js/vendor/`).
- **Colors and layout:** `css/styles.css`. The theme comes from the logo: navy (Square), white (Circle),
  cyan to blue (Triangle).
