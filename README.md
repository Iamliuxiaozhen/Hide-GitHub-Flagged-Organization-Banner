# Hide GitHub Flagged Organization Banner

Tampermonkey userscript for removing GitHub's flagged organization error banner.

## Install

1. Open Tampermonkey.
2. Create a new script.
3. Paste the contents of `github-hide-flagged-org-banner.user.js`.
4. Save and refresh GitHub.

## Configuration

The organization name is configured in:

```js
const ORGANIZATION_NAME = 'oliver-ForkHub';
```

The script removes only the matching GitHub error banner whose heading is:

```text
The oliver-ForkHub organization has been flagged.
```
