# Weekly copy of sites and domains → OneDrive

Every Sunday at 08:17 UTC, `.github/workflows/weekly-copy.yml` copies FFC's GitHub
organization and its Cloudflare domain records to OneDrive. If either account were lost, every
charity's site and domain records would still be there. WHMCS has its own nightly copy: see
[`BACKUPS.md`](BACKUPS.md).

## What is in a copy

Everything sits in `1-Backups/Weekly copy of sites and domains`.

| Folder          | What it holds                                                                                                                                                                                                                                    | Kept                                      |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------- |
| `Sites/<date>/` | One `.bundle` file per repository, with every branch and the full history. A `.large-files.zip` beside it where a site keeps large files in Git LFS. `github-data.zip` with issues, pull requests, comments and settings. `copy.json`, the list. | The last 4, then one a month for 6 months |
| `Domains/`      | `domains-<date>.zip`, with a `.zone` file and a `.json` file per domain, in both of FFC's Cloudflare accounts                                                                                                                                    | One year                                  |
| `Tag Manager/`  | `tag-manager-<date>.zip`, the newest export from the hub's workflow 504                                                                                                                                                                          | One year                                  |

Not in it: the values of keys and passwords (they live in the key vault), repository wikis and
discussions, WHMCS, and Zeffy.

## Restore a website

1. Open the newest folder in `Sites` and download that site's `.bundle` file.
2. Turn it back into a repository: `git clone FFC-EX-example.org.bundle my-site`
3. If there is a `.large-files.zip` with the same name, unzip it into `my-site/.git/lfs/objects`
   and run `git lfs checkout` in `my-site`.
4. Push it to a new repository, on GitHub or another host, and run the site's normal build.
5. Check the pages, then point the domain at the new address.

## Restore a domain

1. Open the newest zip in `Domains` and take that domain's `.zone` file.
2. Add the domain at a DNS host and import the file.
3. Compare the result with the `.json` file next to it, which also holds redirects and settings.
4. Change the name servers where the domain is registered.

A domain registered at Cloudflare must use Cloudflare's name servers, so step 4 is not possible
for it until it has been moved to another registrar.

## How you know it worked

- A run fails unless the number of repositories and domains copied equals the number that exist,
  every file opens, and OneDrive's checksum of every upload matches ours.
- `copy.json` says `complete`, or names what is missing. The public log prints counts only.
- `.github/workflows/weekly-copy-restore-test.yml` runs four times a year. It rebuilds one site
  from its file and compares it with the live one, and compares one domain's saved records with
  the answers the internet gives.
- The backup monitor, `cpanel-backup-freshness.yml`, opens one issue labelled `weekly-copy`,
  assigned to Clarke, when the copy or its restore test fails or is missed. It closes the issue
  after the next good run.

## What the job can reach

- **Reads with:** three read-only keys named in `scripts/weekly_copy/clouds.py`, fetched with the
  same key vault sign-in as the nightly WHMCS copy.
- **Writes with:** the OneDrive backup app in
  [`onedrive-backup-app-only-auth.md`](onedrive-backup-app-only-auth.md). The script refuses any
  path outside its own folder.
- **Removes:** only its own old copies, and only after a complete new one. A site copy must sit
  directly in `Sites`, be named for its date and hold a `copy.json` this job wrote. More than three
  at once stops the clean-up. Removed copies go to OneDrive's recycle bin.

## Run it by hand

`gh workflow run weekly-copy.yml -f mode=check` counts everything and looks at the room on
OneDrive without writing anything. `-f mode=run` makes a copy. A second copy on the same day
replaces that day's files.
