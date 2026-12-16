# Tashi D · Personal lab

[Homepage](https://tashiikid.github.io/) · [All projects](https://tashiikid.github.io/projects/) · [Loopweft](https://tashiikid.github.io/loopweft/) · [Astra vs Opus](https://tashiikid.github.io/astra-vs-opus/)

GitHub Pages builds the site with Jekyll from the root of `main`. The homepage features Loopweft. The separate [Projects page](https://tashiikid.github.io/projects/) lists entries in the order they appear in [`_data/projects.yml`](_data/projects.yml). Adding a project leaves the introduction and featured work unchanged.

## Add a project

1. Give the project a short, unique folder name like `wave-study`. This becomes its permanent URL at `https://tashiikid.github.io/wave-study/`.
2. Put the presentation in that folder as `index.html`. Include a cover image and any files it uses. Use relative paths like `images/chart.svg` and link back to the collection with `/projects/`. A self-contained HTML file works too.
3. [Upload the folder](https://github.com/TashiikiD/tashiikid.github.io/upload/main) and commit it to `main`. Only include material you want to make public.
4. [Edit the project list](https://github.com/TashiikiD/tashiikid.github.io/edit/main/_data/projects.yml). Paste an entry like this at the top, replacing the example text and filenames. Keep the indentation. Omit the last two lines if you don’t have those downloads.

```yaml
- title: "Wave study"
  slug: wave-study
  category: "Simulation"
  year: 2026
  summary: "A short sentence about the question you explored and what you found."
  cover: /wave-study/cover.jpg
  alt: "Ripples spreading outward from two points on a pond."
  pdf: presentation.pdf
  image: comparison.png
```

5. Commit the list to `main`. Check the [Pages deployment](https://github.com/TashiikiD/tashiikid.github.io/actions) and open [Projects](https://tashiikid.github.io/projects/). Use **Copy link** to share the new piece.

The slug must match the folder name exactly, including capitalization. Keep it unchanged so older links still work. Use the full site path for the cover image. For an existing GitHub Pages project like Loopweft, skip the upload and use its current path as the slug.

For a custom chat preview, put an `og:title`, `og:description`, and `og:image` in the project's HTML head. Use a full HTTPS URL for the image. The homepage and project collection have separate previews at `assets/personal-lab.jpg` and `assets/projects.jpg`.

## Site files

- `index.html` contains the personal introduction, featured project and About section.
- `projects/index.html` contains the reusable project layout and copy button.
- `assets/attractor.js` integrates the Lorenz trajectories and handles motion controls.
- `assets/loopweft.svg` visualizes the [Global Polycrisis example](https://github.com/TashiikiD/loopweft/blob/main/examples/polycrisis.loopweft).
- `assets/site.css` sets the responsive layout and typography.
- `assets/` includes local DM Sans, Instrument Serif and IBM Plex Mono fonts with their licenses.
- `astra-vs-opus/reports/` contains the four individual, downloadable reports.

No package install or local build is required to publish.
