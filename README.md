# GwinLabs — Prevention with Precision

A static website for Gwin Laboratory. Open index.html directly in a browser to preview it. No dependencies, build command, database or secrets are required.

## Publish with GitHub Pages

1. Extract the ZIP. Locate the directory containing index.html and assets.
2. Create a public repository named gwinlabs on GitHub. Use an empty repository if pushing from Git.
3. Upload the extracted contents directly to the main branch. Check that index.html is at the repository root and assets retains its subfolders. The ZIP itself cannot serve as the homepage.
4. Under Settings → Pages → Build and deployment, select Deploy from a branch. Choose main and / (root), then Save.
5. Check the Pages deployment under Actions. Once successful, use Visit site in Settings → Pages. The usual address is https://YOUR-USERNAME.github.io/gwinlabs/.
6. Test the navigation, booking preview, patient portal and FAQ on desktop and mobile. Future commits to main update the site.

GitHub documentation: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Optional Git upload from PowerShell

Run these commands inside the extracted folder containing index.html. Replace YOUR-USERNAME first. Use this instead of the browser upload for an empty repository.

    git init -b main
    git add index.html assets README.md .gitignore .nojekyll
    git commit -m "Add GwinLabs website"
    git remote add origin https://github.com/YOUR-USERNAME/gwinlabs.git
    git push -u origin main

Then complete the Pages settings above.

## Where to edit

- index.html contains page content, navigation and metadata.
- assets/css/styles.css controls colors, typography and responsive layout.
- assets/images/gwinlabs.svg is the reconstructed logo. Replace it with the approved SVG under the same name to update both placements.
- assets/js/helix.js draws the hero illustration.
- assets/js/portal.js handles the booking and status previews in memory.
- .nojekyll lets Pages serve the static files directly.
- .gitignore excludes common local files.

Keep paths relative to index.html. Leading slashes will bypass the repository path on project sites.

## Demo scope

The booking form does not arrange appointments. Reloading clears selections. The sample tracker displays fictional data. There is no authentication, clinical database, consent service or report delivery. Keep patient data and credentials out of the repository and public site. Review service copy and branding before public launch.
