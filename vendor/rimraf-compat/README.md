# rimraf-compat

Drop-in for the `rimraf(path, [options], callback)` and `rimraf.sync(path)` calls that
`puppeteer-extra-plugin-user-data-dir` makes. It removes the directory with `node:fs` `rm`
(recursive, forced, retried on busy files), so the unmaintained `rimraf@3` and its
vulnerable `glob@7` are not installed. It is wired in through the `overrides` block in the
root `package.json` (a `file:` dependency named `rimraf`, referenced from the override with `$rimraf`).
