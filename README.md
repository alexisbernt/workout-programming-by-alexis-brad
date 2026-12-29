# Brain Cramp Camp website

A lightweight, responsive static website built with HTML, CSS, and vanilla JavaScript. It is designed to run on **GitHub Pages** without a build step, server, database, or third-party JavaScript.

## Preview locally

1. Unzip the project.
2. Open `index.html` in a browser, or run a local static server from this folder:
   ```bash
   python -m http.server 8000
   ```
3. Visit `http://localhost:8000`.

## Add your tennis-week graphic

1. Put the graphic in the `assets` folder.
2. Name it `tennis-week.png` (PNG recommended; JPG or WebP also work if you update the path).
3. In `index.html`, find the `Tennis weekly training plan graphic` image and change the `src` if you used a different filename:
   ```html
   <img src="assets/tennis-week.png" alt="Tennis weekly training plan graphic" data-optional-image hidden>
   ```
4. The placeholder automatically disappears when the image loads.

The Running and HYROX tabs currently display editable SVG graphics:
- `assets/running-training.svg`
- `assets/hyrox-training.svg`

Replace either SVG with your own image if desired, and update its `src` in `index.html`.

## Publish with GitHub Pages

1. Create a GitHub repository, for example `brain-cramp-camp`.
2. Upload the contents of this folder (make sure `index.html` is at the repository root).
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Choose your publishing branch (usually `main`) and folder `/ (root)`, then save.
6. GitHub will provide the public Pages URL after deployment.

## Security and privacy notes

- No backend, login, form submission, analytics, cookies, or user-data collection.
- No third-party scripts, fonts, embeds, or runtime dependencies.
- JavaScript uses local DOM event handlers and does not evaluate user-provided strings.
- A restrictive Content Security Policy is included as a meta policy; it limits scripts, styles, images, and connections to this site.
- The site includes a referrer policy and accessible keyboard-operable tabs.
- Keep secrets, API keys, private athlete information, and medical information out of this public repository.

**GitHub Pages limitation:** GitHub Pages does not let a repository owner configure arbitrary HTTP response headers. The CSP meta policy is therefore a practical browser-side baseline, not a replacement for server-set headers. Some directives (for example `frame-ancestors` and `X-Content-Type-Options`) cannot be reliably enforced through a meta tag, so they are intentionally not represented as if they were active.

## Updating the content

Edit `index.html` for copy and image paths, and `styles.css` for colors and layout. The main theme colors are defined at the top of `styles.css` in `:root`.
