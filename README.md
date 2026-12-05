# Soham Warad · Portfolio

A static site with original artwork and interactions inspired by [Mohan S P’s Devfolio](https://github.com/igmoni/devfolio-v2). The site uses HTML, CSS, and JavaScript.

## Run locally

Open `dist/index.html` directly, or run `python3 -m http.server 4173 --directory dist` from this folder and visit `http://localhost:4173`.

## Edit

- Update the bio, links, projects, and education in `dist/profile.js`.
- Set `resume` to a URL or a path such as `assets/resume.pdf` and place the file in `dist/assets`.
- Set `artwork.avatar` to a replacement portrait and update `avatarAlt`. Set `alternateAvatar` to a photo, GIF, or animated WebP to swap images with the avatar button. With an empty alternate path, the button switches between color and monochrome.
- Set `artwork.cover` to change the banner. The built-in pause control pauses the site’s artwork, tech stack, and role animations. A GIF or animated WebP plays according to the file’s own timing.
- Press **D** to switch themes. The dock’s cat button enables a pixel companion on devices with a mouse. Interaction sounds are off by default.

Deploy the contents of `dist` to any static host.

The current avatar is cropped from the [Yuta portrait shared by Fondos Anime on Pinterest](https://in.pinterest.com/pin/1116963145112781092/).

## Project previews

Featured projects keep their existing layout and link to screenshots taken from local browser runs. The CloudForge preview is read-only and shows simulated Docker operations. Financial KPI shows synthetic data. Set a project's `demo` URL and `demoVerified: true` only after the public flow passes in a signed-out browser. The verified **Try Demo** action appears before GitHub.

```text
Browser → static HTML, CSS and JavaScript → local preview assets and GitHub links
```

Run `node --check dist/app.js && node --check dist/profile.js`, then serve `dist` locally and verify the project dialogs, screenshots and links at desktop and mobile widths.
