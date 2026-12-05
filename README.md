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

## Live project cards

A project with an `appUrl` opens that app when a visitor clicks the card or activates the project title with a keyboard. The GitHub link remains separate. Add an `appUrl` after verifying the public app's main flow in a signed-out browser.

```text
Browser → static portfolio → hosted project app → that app's API and data
```

Run `node --check dist/app.js && node --check dist/profile.js`, then preview `dist` and verify card navigation and GitHub links at desktop and mobile widths.
