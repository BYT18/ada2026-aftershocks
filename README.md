# Aftershocks: the data story

Live site: https://byt18.github.io/ada2026-aftershocks/
Analysis code and notebook: the course repository `epfl-ada/ada2026-ada-2026-project-group-83`.

## Where things are

```
index.md                     stitches the sections together, in reading order
_includes/sections/          one file per section: edit only your own
  00-intro.md                Brandon
  01-epicentre.md            Greg     (RQ1)
  02-panic.md                Karl     (RQ2)
  03-shelters.md             Luis     (RQ3, incl. the interactive "crash a sector" chart)
  04-recovery.md             Louis    (RQ4a)
  05-survivorship.md         Brandon  (RQ4b, the "but wait" thread)
  06-takeaways.md            everyone (Brandon assembles)
  99-how-we-did-it.md        data, cleaning, methods link, team
_includes/charts/            interactive charts: GENERATED, never edit by hand
assets/img/                  static figures: GENERATED
_layouts/story.html          page shell (top bar, title, footer)
assets/css/style.css         all styling
_config.yml                  title, team, and the section list used by the top bar
```

## Adding your figures

Figures are produced by code in the course repo, never by hand, so they can be regenerated.

1. Clone this repo **next to** the course repo (or set `AFTERSHOCKS_SITE_DIR`).
2. In the course repo, write a function in `src/story/charts.py` that returns a Plotly figure (call `style(fig)` for the shared look), and add an export line to `src/scripts/build_story.py`.
3. Run `python -m src.scripts.build_story`. It writes `_includes/charts/<name>.html` (interactive) or `assets/img/<name>.png` (static) here.
4. Embed it in your section:

```liquid
{% include chart.html name="<name>" title="A headline that states the finding"
   subtitle="What is plotted, units" howto="Hover to ..." caption="Source, definitions." %}

{% include figure.html src="<name>.png" alt="What the figure shows" title="..." caption="..." %}
```

## Writing rules

- Plain language, no formulas (the maths lives in `results.ipynb`). Short sentences.
- Lead with the finding, then the evidence. Chart titles state the finding ("Treasuries rose on the worst days"), not the variable.
- Every number in the text must match the notebook.
- End your section with a `<div class="but-wait" markdown="1"> ... </div>` box when survivorship changes what we can say.
- Remove your yellow `<div class="todo">` box when your section is done.
- Keep HTML flush-left: in Markdown, lines indented by 4+ spaces become code blocks.

## Preview locally

GitHub builds the site automatically on every push to `main` (Settings → Pages → Branch `main`, folder `/`). To preview before pushing, with a recent Ruby:

```bash
gem install jekyll webrick
jekyll serve --baseurl /ada2026-aftershocks   # then open http://127.0.0.1:4000/ada2026-aftershocks/
```
