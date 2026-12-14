# Contributing

## Quick start

```bash
pnpm install
pnpm start
```

To use all the features from ewoksweb, an instance of
[ewoksserver](https://ewoksserver.readthedocs.io) must be running locally on the
port 5000.

Such an instance can be installed and run by running

```bash
pip install ewoksserver
ewoks-server
```

Another `ewoksserver` instance (remote for example) can be used instead by
setting its URL through the env variable `VITE_SERVER_URL` in `.env.local`
(default: `http://127.0.0.1:8000`).

Similarly, the env variable `VITE_SERVER_API_SUFFIX` can be changed to request a
different version of the `ewoksserver` API. Ex:

- `/api` (default): requests the latest version
- `/api/v1`: requests the latest v1.x version
- `/api/v1.0.0`: requests a specific version (`1.0.0` in this case)

The env variable `VITE_EWOKSSERVER_AUTH_ENABLED` must match the `enabled` field
of the `AUTH` setting of `ewoksserver`. It defaults to `false` (no login page).
Set it to `true` when the server runs with authentication enabled. It is read at
build time.

## Cypress tests

To run Cypress tests, the `ewoksweb` instance must be running (`pnpm start`) and
the `ewoksserver` instance must be configured appropriately to serve the test
resources:

```bash
ewoks-server --frontend-tests
```

Cypress tests can then be run with

```bash
pnpm cypress # in interactive GUI mode
# OR
pnpm cypress:run # to run all specs in CLI
```

### Authentication

The tests in `cypress/auth` need authentication to be enabled. Start
`ewoksserver` with the authentication test configuration and `ewoksweb` with the
matching flag:

```bash
ewoks-server --config pysrc/ewoksweb/tests/resources/config_auth.py
pnpm start:auth
pnpm cypress:run:auth
```

## Build

Building the `ewoksweb` python package

```bash
pnpm build:package
pip install build
python -m build -s
```

## Release

Since `ewoksweb` is a companion package of `ewoksserver`, it is released as a
Python package on [PyPI](https://pypi.org/project/ewoksweb/).

To do a new release:

1. Checkout `main` and verify that your working tree is clean.
1. Edit the version in `pyproject.toml`
1. Commit the change and push it to `main`. The CI will trigger and run the
   tests.

> If the CI fails, the package cannot be released. Try to relaunch it to see if
> it was a one-off failure (can happen with Cypress). If not, fix the CI first!

After the CI succeeds, go to the
[Release workflow](https://github.com/ewoks-kit/ewoksweb/actions/workflows/release.yml)
page

1. Click on "Run workflow". Leave the checkbox asking if the release should be
   done on TestPyPI unchecked and click on "Run workflow" button below.
2. Wait for the workflow to complete. Once it is done, a git tag will
   automatically be created with the version number.
3. Create a [Github release](https://github.com/ewoks-kit/ewoksweb/releases/new)
   out of the newly added tag
4. Write the release notes using the tags
   [Compare page](https://github.com/ewoks-kit/ewoksweb/compare/) to gather the
   relevant changes since last release. Try to match the style of previous
   release notes.
5. Click on _Publish release_

Congratulations, the release is done 😎!

## Documentation

The documentation is composed of RST files located in `doc`. You can look at the
[Sphinx doc](https://www.sphinx-doc.org/en/master/usage/restructuredtext/basics.html)
for information on how to write RST files.

If a new file is created, don't forget to reference it in one of the `toctree`
directive.

## Build documentation

The documentation is built with [Sphinx](https://www.sphinx-doc.org/en/master/)
that generates HTML pages out of the RST files. The configuration of Sphinx is
in `doc/conf.py`.

Requirements (including Sphinx) can be installed with

```bash
pip install [--user] .[doc]
```

Then, build the documentation with

```bash
sphinx-build doc build/sphinx/html -E -a
```

The generated HTML pages will be available in `build/sphinx/html`. You can
browse them by opening `build/sphinx/html/index.html` in your browser.

When developing/writing doc,
[sphinx-autobuild](https://github.com/executablebooks/sphinx-autobuild) can be
used to automatically rebuild the documentation on changes

```
sphinx-autobuild doc build/sphinx/html
```

The dynamic build will then be served on http://127.0.0.1:8000/.

## Code style

When writing React components, destructure `props` in the body, not when
defining the argument.
