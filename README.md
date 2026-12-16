# Yogesh Andhare — Data Science & Analytics Portfolio

Personalized from the supplied portfolio template. The original design, motion assets, and MIT license are retained.

## Quick preview (Windows)
Install Node.js 22 LTS or newer if needed. Double-click `PREVIEW.bat` or open this folder in VS Code and run `node preview.cjs`. Open http://127.0.0.1:4173. The included `dist` folder is a ready-to-preview static version; npm installation is not needed for this preview.

## Edit and develop
Open the folder in VS Code. Run:

```powershell
npm.cmd ci
npm.cmd run dev
```

For a production build, run `npm.cmd run build`. The GitHub Pages workflow assumes a repository named `yogesh-andhare-portfolio`; change the base in `vite.config.ts` if using a different repository name.

## Where to edit
- `src/config.ts`: contact information, profile, education, skills, experience, projects and training.
- `src/Portfolio.tsx`: home page, recruiter mode, project workflow and motion sections.
- `src/Lab.tsx`: interactive data lab (illustrative sample inputs, not real project results).
- `src/components/TechStackNew.tsx`: technology cards.
- `src/components/ProfileDetails.tsx`: education, training and experience layout.
- `public/resume.pdf`: actual résumé. Update `public/zoro/page0.png` if replacing it.
- `zoro-source/facts.js`: résumé-based local assistant answers; `npm run predev` regenerates the widget.
- `public/images/projects/`: conceptual project illustrations, not actual dashboard screenshots.

Original certificate files were removed because they belonged to the template owner. Training is listed from Yogesh's résumé; add personal certificate files when available. Project links are taken from the résumé and previously supplied GitHub repository names; verify before publishing. The ZORO assistant is a local keyword-based FAQ, not a generative AI service. No API key is required.

## Verification
The source was transpiled into a local preview using the template's existing React/router bundles and CSS. Full npm installation and live browser testing were blocked in the editing environment; verify the preview and run a fresh production build locally before publishing.

See LICENSE for original attribution.
