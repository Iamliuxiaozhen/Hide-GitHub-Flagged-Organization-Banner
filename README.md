# Hide GitHub Flagged Organization Banner

Tampermonkey userscript for removing GitHub's flagged organization error banner.

Project URL: <https://github.com/Iamliuxiaozhen/Hide-GitHub-Flagged-Organization-Banner>

## Install

Click to install:

<https://raw.githubusercontent.com/Iamliuxiaozhen/Hide-GitHub-Flagged-Organization-Banner/main/github-hide-flagged-org-banner.user.js>

Tampermonkey should open the install page automatically.

Manual install:

1. Open Tampermonkey.
2. Create a new script.
3. Paste the contents of `github-hide-flagged-org-banner.user.js`.
4. Save and refresh GitHub.

## Behavior

The script removes GitHub error banners whose heading matches the flagged organization message pattern:

```text
The <organization> organization has been flagged.
```

No organization name configuration is required.
