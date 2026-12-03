# gh-pages

This branch hosts the Helm chart repository index (`index.yaml`) published
by `.github/workflows/helm_chart_release.yaml` via
[chart-releaser](https://github.com/helm/chart-releaser). It is maintained
automatically -- the chart package itself is attached to a GitHub Release,
not stored here.

Bootstrapped empty on 2026-12-03 so chart-releaser has a `gh-pages` branch
to push its generated `index.yaml` onto; it had none before, which made
every push touching `charts/**` fail outright
(`fatal: invalid reference: origin/gh-pages`).
