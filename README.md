# Hotel Friedman

A React app for browsing hotel rooms and filtering them by type, capacity,
price, size, and amenities. Room data is stored locally in the project.

## Development

Use Node.js 24 LTS (Node 22.12+ is also supported). The included `.nvmrc`
selects Node 24 for local development and Netlify builds.

```sh
npm ci
npm start
npm test
npm run build
```

The production files are written to `build/`. Deploy its contents at the root
of your web server. The included Netlify redirect supports direct links to
room pages; other hosts need an equivalent SPA fallback to `index.html`.

## Dependabot auto-merge

Dependabot checks npm packages and GitHub Actions weekly. The auto-merge
workflow only handles patch and minor updates authored entirely by Dependabot;
major updates and updates without a recognized version change need review.
Security alerts are not themselves pull requests, so alerts without a
Dependabot fix still need attention.

After merging these workflows into `master`:

1. In GitHub repository **Settings → General → Pull Requests**, enable
   **Allow auto-merge**.
2. In **Settings → Branches**, protect `master` and require the GitHub Actions
   `build-and-test` status check before merging. This applies to all PRs.
3. Under **Settings → Actions → Policies**, allow the `pull_request_target`
   event for `.github/workflows/dependabot-auto-merge.yml`. Scope the policy to
   that workflow and allow only Dependabot and the repository owner to trigger
   it. GitHub blocks this event by default for public repositories.
4. Ask Dependabot to rebase any existing PRs by commenting
   `@dependabot rebase`, so CI and the auto-merge workflow run on the update.

The auto-merge workflow refuses to enable merging unless the `master` branch
protection requires the GitHub Actions `build-and-test` check. It does not
check out or execute PR code with its write token. Additional branch rules or
required reviews can still prevent a merge. Review failures and remaining
alerts periodically.
