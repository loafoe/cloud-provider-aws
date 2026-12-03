// Self-hosted Renovate global config, run via .github/workflows/renovate.yml
// on a GitHub-hosted runner, authenticated with the workflow's own default
// GITHUB_TOKEN -- no separate RENOVATE_TOKEN PAT to create, store or
// rotate. That's the point: this repo is a GitHub *fork* of
// kubernetes/cloud-provider-aws that we keep in sync via periodic merge
// (see README/AGENTS notes on the sync procedure), and Renovate's job here
// is narrower than on an original repo -- catch drift *between* merges,
// not fight the merges themselves.
//
// No separate bot account: PRs are authored and opened as whichever
// identity GITHUB_TOKEN resolves to (github-actions[bot]) on this
// single-maintainer fork, same reasoning loafoe/centcom's self-hosted
// config uses for its own single-user Forgejo instance.
module.exports = {
  platform: "github",
  gitAuthor: "Renovate Bot <renovate@users.noreply.github.com>",
  onboarding: false,
  // This repo IS a real GitHub fork of kubernetes/cloud-provider-aws (not
  // just fork-shaped like loafoe/centcom) -- Renovate's self-hosted
  // default is to skip forks unless this is explicit.
  forkProcessing: "enabled",
  repositories: ["loafoe/cloud-provider-aws"],
  enabledManagers: ["gomod", "dockerfile", "github-actions"],
  packageRules: [
    {
      matchFileNames: ["go.mod", "go.sum"],
      matchDatasources: ["go"],
      description:
        "Go module deps: upstream (kubernetes/cloud-provider-aws) owns go.mod and bumps it on its own master/release branches, which we merge in periodically. A Renovate bump here fills the gap between merges; expect the next upstream merge to just re-converge (a trivial 'take theirs' conflict at worst, see the sync procedure).",
    },
    {
      matchFileNames: ["Dockerfile", ".ko.yaml", "cloudbuild.yaml"],
      matchDatasources: ["docker"],
      description:
        "Base image pins (golang / distroless go-runner): same merge-gap reasoning as the go.mod rule above -- these three files all pin the same two images and upstream bumps them together.",
    },
    {
      matchManagers: ["github-actions"],
      description:
        "Action versions across every workflow, including .github/workflows/ci.yml -- this fork's own ecr-credential-provider release pipeline, which does not exist upstream at all and so is never touched by a merge.",
    },
  ],
};
