# Mehraj Dalvi: Portfolio

Portfolio for a Real-Time Data Monitoring Analyst working towards a SOC Analyst (L1) role.
Create React App 3.2 and React 16 (unchanged toolchain). Live: https://main--mehraj-portfolio.netlify.app/home

Pages: **Home** (greeting, About, skills), **Experience & Education** (experience, education, achievements, certifications), **Projects** (projects and Cybersecurity Learning & Labs), **Contact**.

## Edit your content
All content is in **`src/portfolio.js`**.

| To do this | Change this |
| --- | --- |
| Add dates or a job title to a past role | `resumeleft.left.data` (`date`, `title`, `subtitle`) |
| Add POS/ERP or Task Management | add an entry to `projectcards.list` |
| Add a GitHub link or live demo to a project | `code` (GitHub) and `link` (demo); empty values hide the icon |
| Add a project screenshot | put the image in `src/assets/projects/` and set `img_path: "name.png"` |
| Mark a lab as in progress or completed | `labcards.list`: replace the `planned` tag and add `code` or `link` to the write-up |
| Add a cybersecurity tool you have practised | the "Cybersecurity Learning" block in `skills.data` |
| Add a certificate link or logo | `certifications.certifications` (`certificate_link`, `logo_path`) |
| Change the typewriter words | `src/containers/greeting/Greeting.js` |

Planned labs stay tagged **planned** until you change them.

## Resume
`greeting.resumeLink` still points to the old Google Drive resume. Replace it with the link to your updated resume.

## Run locally
Use Node 12 (see `.nvmrc`):

    nvm use
    npm install
    npm start        # development
    npm test         # render tests
    npm run build    # production build

## Deploy to Netlify
Push to `main`; Netlify rebuilds automatically (`npm run build`, publish directory `build`, Node from `.nvmrc`). `public/_redirects` keeps client-side routes working.
