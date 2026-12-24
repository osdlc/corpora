# Versions and releases

Every schema and corpus here is an npm package with a version, a CHANGELOG and tags of its own. A
fix to the muscles does not touch the nutrients. Each release has a git tag and a GitHub release
named `<package>@<version>`, such as `@osdlc/corpus-muscles@0.1.0`. A package with
`"private": true` is not released.

## When you change a package

Run `pnpm changeset` at the root, pick the packages you changed and the size of the change, and
write a line for the people who use them. Put the file it makes in `.changeset/` in your pull
request. Leave `version` and `CHANGELOG.md` alone, except in a package that is not released yet.

A change that only touches a README, this folder or `site/` needs none.

### How big is it

| Change | Before 1.0 | From 1.0 | Schema | Data or research |
| --- | --- | --- | --- | --- |
| **Breaking**: a note, link or app that worked can stop working | minor | major | A type or field is removed or renamed. A field becomes required, takes fewer values, or changes its meaning or unit | An id is removed, renamed or moved to another type. A title changes. A field is removed or changes its unit |
| **Addition** | patch | minor | A new type, optional field or allowed value | A new record. A value where there was none |
| **Fix** | patch | patch | Wording, the notes in `starter/` | A corrected value, text or source |

- **An id is for good.** Apps and links use it as the key. If one has to go, say in the changeset
  what replaces it.
- **A title is a file name in a vault**, so a new one breaks the links people made to the old one.
- **Say what a corrected value was** and what it is now, since people may have used the old one.
- Before 1.0 an addition is a patch, because `^0.1.0` takes 0.1.1 and not 0.2.0. Then new records
  reach everyone, and a breaking change reaches no one who did not ask for it.

Start a breaking change's line with `**Breaking:**`.

### Packages that build on the one you changed

`health/measures` builds on `tracking/profile`, and each research package on its data. They name it as
a peer dependency, such as `^0.1.0`.

- **A fix or an addition** still fits that range, so nothing else is released.
- **A breaking change** does not. Give the packages that build on it a breaking changeset too, in the
  same pull request, since whoever takes the new one has to take both. Without it the release still
  moves their range and gives them a patch, which is too small.

`pnpm run validate` checks every package against the others as they are in the repository.

## What happens after the merge

1. `packages-publish.yml` runs on every push to `main`. While there are changesets, it opens or
   updates one pull request, **Version Packages**, with the new versions and CHANGELOG entries.
2. Merge that pull request when you want the release. Until then no new version is published.
3. The workflow publishes each version that is not on npm yet, then tags it and makes its GitHub
   release from the CHANGELOG entry.

The release job is the one osdlc/osdlc uses. Its
[ts-packages README](https://github.com/osdlc/osdlc/blob/main/packages/gh-actions/ts-packages/README.md)
says how it works. If npm refuses a package, fix the cause and re-run the failed jobs. A version
that is already on npm is skipped.

## Adding a package

There is nothing to register. The workspace, `pnpm run validate` and the release find every
`<topic>/<name>/` that has a `package.json`. Run `pnpm install` so that the lockfile has it too. A
new package starts at `0.1.0`, with a CHANGELOG entry for it written by hand and no changeset.

npm lets a workflow publish only a package that exists, so the owner puts each new one there once.
After the merge, on an up-to-date `main`, logged in to npm as an owner of `@osdlc` and to `gh` as an
admin of this repository:

```sh
pnpm dlx @osdlc/package-checks publish --dry-run
pnpm dlx @osdlc/package-checks publish
```

It lists every package that has not had its first release, and asks before it goes on. For each it
publishes a placeholder, `0.0.1-stage`, and makes `packages-publish.yml` its trusted publisher. Then
it re-runs the workflow, which publishes `0.1.0`.

**Until that is done the workflow stops and names the package, and no other package is released
either.** To merge a package that is not ready for npm, set `"private": true` in its `package.json`.

## Setting it up

Once for the repository:

1. Install the GitHub App that opens the Version Packages pull request on this repository. It needs
   write access to contents and pull requests. osdlc/osdlc uses `osdlc-release`.
2. Make an environment named `release-plz` that only `main` can use, with the App's private key as
   the secret `RELEASE_PLZ_APP_PRIVATE_KEY`.
3. Add the App's client ID as the repository variable `RELEASE_PLZ_APP_CLIENT_ID`.

The first release of a package does not need these. The first changeset does.

## Withdrawing a release

A version on npm cannot be used again, and people may have it already. Mark it instead, then release a
fix:

```sh
npm deprecate @osdlc/<package>@<version> "Broken: use <fixed version>"
```
