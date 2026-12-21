# Contributing to No Pub

Thank you for contributing to No Pub. All contributions should be clear, focused, and follow the guidelines below.

## Branches and scope

- Never make changes directly on the main branch (`main`).
- Create a dedicated branch before starting your work.
- One feature or fix per branch. Keep each branch and pull request focused on a single objective and separate unrelated changes.
- Use a descriptive branch name, such as `feature/disney-ad-detection` or `fix/youtube-skip-button`.
- Search existing issues and pull requests before opening a new one.

## JavaScript and extension quality

- Follow the style of the surrounding code and limit changes to what is required for the branch objective.
- Use clear, descriptive names and prefer existing patterns.
- Avoid unrelated cleanup, formatting changes, or refactoring.
- Update `README.md` when installation or supported-platform behavior changes.
- Update `manifest.json` when domains or permissions change.
- Do not add an unnecessary dependency for a simple change.
- Do not expose secrets, credentials, tokens, or private information.

## Development setup

1. Clone the repository.
2. Open `chrome://extensions/` or the equivalent page in your browser.
3. Enable developer mode.
4. Click **Load unpacked** and select the repository folder.
5. Reload the extension after making changes.

Firefox can also be tested by loading the repository as a temporary extension.

## Pull requests

Open a pull request from your dedicated branch to `main`. The description must explain the proposal clearly and formally so it can be understood and reviewed without assumptions.

Include the following sections:

- **Context and objective:** The problem or need addressed by the change.
- **Changes:** What was changed and, when relevant, important implementation or design decisions.
- **Validation:** Checks and tests performed. Include the browser and version used, affected platform, test scenario, and any validation commands. Clearly mention checks that could not be performed.
- **Impact:** Behavior changes, compatibility concerns, or required configuration.
- **References:** Related issues or discussions, if applicable.

Your pull request must also:

- Keep the change limited to the objective of the branch.
- Avoid unrelated changes and submit them in a separate branch and pull request.
- Include screenshots or a short recording for visible interface or playback changes when useful.
- Include an accurate, concise title.
- Be responsive to review comments and requested changes.

## Bug reports

Please include:

- Browser name and version
- Extension version
- Affected platform
- Steps to reproduce the issue
- Expected and actual behavior
- Console errors or screenshots, if available
