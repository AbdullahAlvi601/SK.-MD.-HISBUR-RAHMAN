# SK. MD. HISBUR RAHMAN — EEE Portfolio

React, Vite, and Tailwind CSS portfolio for SK. MD. HISBUR RAHMAN. The homepage follows the approved local `design-reference.png`.

## Run locally

```sh
npm.cmd ci
npm.cmd run dev
```

Open the URL printed by Vite. Stop the development server with Ctrl+C when finished. To validate and preview the production bundle, run:

```sh
npm.cmd run lint
npm.cmd test
npm.cmd run build
npm.cmd run preview
```

## Project structure

- `public/images/` profile image and project images
- `public/images/projects/` project photographs
- `public/images/certificates/` certificate images
- `public/documents/` original resume PDF
- `src/components/` reusable interface components
- `src/pages/` route page components
- `src/layouts/` shared page layout
- `src/animations/` future GSAP and motion helpers
- `src/data/` navigation and centralized portfolio data
- `src/hooks/` reusable React hooks, including theme persistence
- `src/styles/` shared style extensions
- `src/utils/` utility functions

## Portfolio assets

The profile photograph and original resume are present at `public/images/profile.jpg` and `public/documents/resume.pdf`. Project images, certificate records, and authorized research PDFs can be added as materials become available.

## Updating verified portfolio information

`src/data/portfolio.js` is the single source of truth for the owner name, discipline, about content, education, skills, projects, work experience, internships, industrial training, achievements, certificates, public contact details, and optional social links. Add only facts supported by approved source material. LinkedIn is hidden unless `links.linkedin` contains a valid HTTPS LinkedIn profile URL. Email and phone links are rendered only when their values pass basic format checks.

To update an approved name, change `portfolio.name` and `portfolio.resumeDownloadName`. Confirm the display name, PDF filename, and browser titles in the production preview.

### Research records and legacy routes

The centralized research data structure is portfolio.research in src/data/portfolio.js. The original CV verifies two entries, both classified as undergraduate theses. Records must remain limited to CV-supported fields; do not add authors, supervisors, publication claims, abstract text, dates, identifiers, or documents without source evidence. Place only authorized PDFs in public/documents/research/ and use their /documents/research/... public path. The site validates the path and PDF response before exposing a research-document viewer or download action.

The six primary navigation pages are Home, About Me, Skills, Projects, Research, and Contact. Previous /education and /experience paths redirect to the matching About page section; /engineering-lab redirects to the homepage lab; /resume opens the shared resume dialog. Existing detailed page implementations remain in the source for reuse.

### Resume PDF

1. Place the original PDF at `public/documents/resume.pdf` (create or replace that file; keep the configured path).
2. Confirm the file opens as a PDF and starts with the `%PDF-` signature. Do not save a web page or HTML response with a `.pdf` extension.
3. Reload the site. The UI checks the response status, PDF content type, and file signature before showing preview, open, or download actions. No React component change is needed to replace the PDF at this path.

### Other assets and records

- Replace `public/images/profile.jpg` with the approved photo. If its native aspect ratio changes, update the image dimensions in `PortraitFrame.jsx` and `ProfileLightbox.jsx`, then check both crops.
- Add project images under `public/images/projects/` and reference their public paths in the corresponding verified project records.
- Add certificate images under `public/images/certificates/`, then add a certificate record with its image path, verified name/issuer/date, and optional HTTPS verification URL in `portfolio.certificates`. Certificates are data-driven; adding an unlisted image alone does not create a public portfolio claim.
- Add verified roles to `portfolio.experience`, placements to `portfolio.internships`, and training to `portfolio.industrialTraining`. Achievements and awards go in `portfolio.achievements`.
- Add only explicitly approved public contact details to `portfolio.contact`; do not put residential addresses or identity data there.
- Configure a real LinkedIn profile in `portfolio.links.linkedin` when supplied. Leave GitHub unset until a verified profile is available.

### Contact form endpoint

The contact form is intentionally unable to send while no endpoint is configured. To connect a future service, copy `.env.example` to `.env.local` and set `VITE_CONTACT_ENDPOINT` to the service's public HTTPS POST endpoint (HTTP is allowed only for local development). The endpoint must accept JSON fields `fullName`, `email`, `subject`, and `message`, and return a successful 2xx response only when it has accepted the message. Vite `VITE_` values are public; never put API keys, mail credentials, or other secrets in them. Keep secrets and delivery logic on the server, and add server-side validation, spam checks, and rate limiting before production use.

## Future Vercel release

1. Confirm the owner name and approve a public resume copy after reviewing the street address in the current original. Any public PDF can be fetched directly by URL.
2. In Vercel, select the Vite preset, use `npm run build`, and serve `dist`. Keep the SPA rewrite in `vercel.json` for direct route requests. Set the optional contact endpoint only if it has been approved.
3. Once the HTTPS production origin is confirmed, add canonical URLs for the six primary routes and published detail routes, and generate `public/sitemap.xml` with those absolute URLs. Exclude redirects and unresolved records. Use the same origin for social preview URLs and add an approved preview image. Remove the temporary `noindex` directive when the release is approved. For route-specific link previews, prerender public pages or serve route-specific HTML metadata.
4. On a future preview deployment, verify a direct research detail refresh, both public assets, PDF worker loading, and the contact email fallback.

## Approved design reference

`design-reference.png` in the project root is the approved visual authority. It is not copied into `public/` or the production build.
