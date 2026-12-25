# Umair Ahmed

A personal portfolio built with React and Vite. The production build includes the full profile in the HTML. The illustration, fonts, project screenshots and résumé are served from the site itself.

## Running locally

Use Node 20 or later. Install packages with `npm ci` and run `npm run dev` for editing. Run `npm run build` and then `npm run preview` to check the production version. The existing GitHub Pages workflow publishes `dist/` when changes reach the main or master branch.

## Updating the profile

- Edit featured projects, repositories, contact details and roles in `src/content.js`.
- The bio, education and awards are in `src/App.jsx`. The art panel and tissue comparison are in `src/components/Artwork.jsx`.
- Replace `public/Umair_Resume.pdf` to update both résumé links. The copy supplied for this version includes the phone number from the original résumé.
- Keep the public profile and thumbnail URLs in `index.html` aligned with the hosting domain.

## Credits

The two [Islamabad illustrations](ARTWORK.md) were created for this portfolio. The site uses Newsreader and Geist via Fontsource. Lumen's icon and screenshots come from [Lumen](https://github.com/umairxdev/Lumen) and the DeepVoice image shows the [project interface](https://deepvoice-shield-frontend.vercel.app/).

The tissue examples come from the [HistoXAI-CRC comparison](https://github.com/umairxdev/HistoXAI-CRC/blob/main/results/gradcam.png). The original tissue images are by [Kather et al. (2016)](https://doi.org/10.5281/zenodo.53169) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The project added labels and Grad-CAM overlays. This site displays cropped views from the published pairs and a WebP encoding of the original figure.
