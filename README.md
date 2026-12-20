# Mehraj Dalvi: Portfolio

Single-page portfolio for a Real-Time Data Monitoring Analyst working towards a SOC Analyst (L1) role.
Built with Create React App 3.2 and React 16 (unchanged toolchain). Live: https://main--mehraj-portfolio.netlify.app/home

## Edit your content
Everything is in **`src/portfolio.js`**. Empty strings are hidden, so nothing shows until you fill it in.

| To do this | Change this |
| --- | --- |
| Add dates or a job title to a past role | `experience` entries (`dates`, `role`) |
| Publish POS/ERP or Task Management | fill in the entry in `projects`, set `show: true` |
| Add a GitHub link, demo or screenshot to a project | `github`, `demo`, `image` (put images in `public/`, e.g. `/img/flight.png`) |
| Mark a cybersecurity lab as started or finished | `labs`: set `status` to `"In progress"` or `"Completed"` and add `link` to the write-up |
| List a tool you have practised | `cyberSkills.practised` (only with a lab to back it up) |
| Add a credential link | `certifications[].link` |

**Accuracy rule built into the data:** planned labs stay labelled `Planned` until you change them.

## Resume
`profile.resume` points to the Google Drive resume from the old site, which probably predates your current role. To use a new one, put `Mehraj-Dalvi-Resume.pdf` in `public/resume/` and set `resume: "/resume/Mehraj-Dalvi-Resume.pdf"`.

## Contact form
Uses Netlify Forms (no backend). It works after deploying to Netlify; locally it shows a fallback message with your email. Submissions appear in Netlify → Forms.

## Run locally
Use Node 12 (see `.nvmrc`):

    nvm use
    npm install
    npm start        # development
    npm test         # smoke tests
    npm run build    # production build

## Deploy to Netlify
Push to the `main` branch; Netlify rebuilds automatically (build command `npm run build`, publish directory `build`, Node version from `.nvmrc`). `public/_redirects` keeps client-side routes working. Old URLs `/projects`, `/education` and `/contact` redirect to the matching section.
