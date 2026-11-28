# taylormileski.github.io
Personal portfolio and diary for Taylor Mileski, built with [Jekyll](https://jekyllrb.com/) for GitHub Pages and styled like a Tamagotchi-style virtual pet. The device is the navigation: each button opens its own page.

| Button | Page | Source |
| --- | --- | --- |
| Home (or brand link) | `/` | `index.md` |
| About | `/about/` | `about.md` |
| Projects | `/projects/` | `projects.md` + `_data/projects.yml` |
| Experience | `/experience/` | `experience.md` + `_data/experience.yml` |
| Game | `/game/` | `game.html` + `assets/js/pet-care.js` |
| Contact | `/contact/` | `contact.md` |

The portfolio and navigation work without JavaScript. `assets/js/tama.js` adds ← / → arrow-key navigation and retro button sounds. The sounds are generated in the browser with the Web Audio API (no audio files), and a speaker icon on the LCD turns them on or off (the choice is remembered in the visitor's browser).

The Game button opens the pet-care screen. Meals fill two fullness hearts; treats add one fullness and one happiness heart; playing with a ball of yarn adds one happiness heart. Each meter holds four hearts and loses one per hour, including time away. The game uses JavaScript and saves in each visitor's browser, not in a shared account.

## Editing content

- **Name, email, LinkedIn, bio** – `_config.yml` (`description` is the bio shown on the home screen).
- **Projects** – edit the entries in `_data/projects.yml`.
- **Experience / resume** – edit the entries in `_data/experience.yml`.
- **Diary entries** – add a Markdown file to `_posts/` named `YYYY-MM-DD-title.md`:

  ```yaml
  ---
  title: My first real entry
  date: 2026-11-29 09:00:00 -0500
  ---
  Your entry in Markdown.
  ```

  The diary remains available at `/diary/` and in the RSS feed at `/feed.xml`, but no longer occupies a device button.
- **Placeholders** – the sample projects and diary entry carry a "Placeholder" badge. Remove `placeholder: true` (or the entry) when you replace them.
- **Buttons** – `_data/nav.yml` controls the button labels, links, and icons (icons live in `_includes/icons.html`).

## Run locally

```sh
bundle install
bundle exec jekyll serve
```

Then open <http://localhost:4000>. Use Ruby 3.x (3.3 is verified; a Homebrew or rbenv Ruby is recommended on macOS, since the system Ruby 2.6 can't compile native gems and Ruby 4 isn't supported by the `github-pages` gem yet).

## Publish with GitHub Pages

1. Merge to `main`.
2. In the repo, go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select `main` and `/ (root)`.
4. The site is served at <https://taylormileski.github.io>.

## Credits

- Font: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) (SIL Open Font License; see `assets/fonts/OFL.txt`).
- "Taylorgotchi" is an original design inspired by virtual pets and is not affiliated with Bandai.
