# Soham Warad · Portfolio

A static site with original artwork and interactions inspired by [Mohan S P’s Devfolio](https://github.com/igmoni/devfolio-v2). The site uses HTML, CSS, and JavaScript.

## Run locally

Run `python3 -m http.server 4173 --directory dist` from this folder and visit `http://localhost:4173`. The full project list is at `/projects/`.

## Edit

- Update the bio, links, projects, and education in `dist/profile.js`.
- Set `currentlyBuilding` to a featured project title. Update `openSource` with public upstream pull requests and their statuses.
- Set `resume` to a URL or a path such as `assets/resume.pdf` and place the file in `dist/assets`.
- Set `artwork.avatar` to a replacement portrait and update `avatarAlt`. Set `alternateAvatar` and `alternateAvatarAlt` to swap images with the avatar button. With an empty alternate path, the button switches between color and monochrome.
- Set `artwork.cover` to change the banner. The built-in pause control pauses the site’s artwork, tech stack, and role animations. A GIF or animated WebP plays according to the file’s own timing.
- With focus in the main navigation, use **H** for Home, **P** for Projects, **S** for click sounds, or **T** (also **D**) to switch themes. The cat button beside the portrait enables a pixel companion on devices with a mouse. Click sounds are off by default.
- The click sounds use [Cuelume 0.1.2](https://www.npmjs.com/package/cuelume/v/0.1.2). The browser bundle and MIT license are in `dist/assets/vendor`.

Deploy the contents of `dist` to any static host.

The default manga avatar and Sukuna banner were generated for this portfolio. The alternate avatar is cropped from the [Yuta portrait shared by Fondos Anime on Pinterest](https://in.pinterest.com/pin/1116963145112781092/).

## Project details

Project cards and rows show the title and a short `description`. Clicking the project or activating its title with a keyboard opens a panel with `details`, the GitHub link, and a live link when `appUrl` is set. Add an `appUrl` after verifying the public app's main flow in a signed-out browser.

Add a `preview` with a screenshot, alt text, and optional muted video to show a floating preview on hover or keyboard focus. Featured screenshots stay inline on touch screens.

Run `node --check dist/app.js && node --check dist/profile.js`, then preview `dist` and verify the project panels and their links at desktop and mobile widths.
