# Pixel Heart Quest Template

A tiny browser-based pixel quest that people can customize into a personal gift.

The player walks around a pixel map, opens 3 treasure chests, collects hearts,
and finds a final character at the end.

## Quick Start

1. Open `config.js`.
2. Change the messages, page title, button labels, and audio/image paths.
3. Replace image files in `img/` if you want custom characters or a custom pet.
4. Open `index.html` in a browser to test it locally.
5. Upload the folder to GitHub and turn on GitHub Pages.

## Make Your Own Version

The easiest file to edit is `config.js`.

Common changes:

- `introMessage`: message shown at the beginning.
- `endingMessage`: message shown when the player wins.
- `assets.partner`: the character waiting at the end.
- `assets.player`: the walking player sprites.
- `assets.pet`: the optional pet companion sprites.
- `assets.audio.music`: background music.
- `assets.audio.chest`: sound when a heart is found.
- `enablePetCompanion`: set this to `false` to remove the pet.

## Sprite Notes

The player and pet sprites are 4-frame horizontal sprite strips.

- Player sprites: `char-up.png`, `char-down.png`, `char-left.png`, `char-right.png`
- Pet sprites: `pet-back.png`, `pet-front.png`, `pet-side.png`
- End character: `char2.png`

For best results, replace each image with the same pixel dimensions as the
existing file.

## Publish With GitHub Pages

1. Create a new GitHub repository.
2. Upload all files from this folder.
3. Go to **Settings -> Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose the `main` branch and `/root`.
6. Save, then wait for GitHub to give you a Pages link.

## Turn This Into A GitHub Template

If you want other people to click **Use this template**:

1. Push this folder to a public GitHub repository.
2. Go to **Settings -> General**.
3. Check **Template repository**.

## Rights And Safety

This template is meant for original or properly licensed art, music, and
characters. Avoid uploading copyrighted game characters or brand assets unless
you have permission to share them.
