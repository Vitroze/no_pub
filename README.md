# No Pub

A browser extension that automatically skips or speeds through ads on:

- [Canal+ and myCANAL](https://www.canalplus.com/)
- [YouTube](https://www.youtube.com/)
- [Disney+](https://www.disneyplus.com/)

Accept the site-access request during installation; no further setup is needed.

## Why use this extension?

No Pub is focused on a few streaming and video platforms instead of trying to be a general-purpose ad blocker.

- **Purpose-built:** its ad detection is tailored to Canal+, YouTube, and Disney+.
- **Simple:** accept site access during installation, then playback resumes automatically when an ad is detected.
- **Focused:** it does not require an account or a separate configuration panel.
- **No network-level ad blocking:** No Pub detects ad indicators in the player and tries to seek past the ad or use YouTube's skip button; it does not block ad network requests. This is a different approach, not an undetectable one: streaming platforms may still detect playback manipulation or change their players.
- **Public source:** the code is available on GitHub and contributions are welcome.

Other extensions may provide broader web coverage or additional features. No Pub is useful when you want a small extension dedicated to these specific platforms.

<div align="center">
  <a href="https://github.com/Vitroze/no_pub/stargazers">
    <img src="https://img.shields.io/github/stars/Vitroze/no_pub?style=social" alt="Star No Pub on GitHub">
  </a>
  <br>
  <sub>If No Pub helps you, please give the project a star on GitHub.</sub>
</div>

## Supported sites

- `https://*.canalplus.com/*`
- `https://*.youtube.com/*`
- `https://*.disneyplus.com/*`

## Request support for another platform

Want No Pub to support another streaming platform? [Open an issue](https://github.com/Vitroze/no_pub/issues/new) and include the platform name, the page URL, your browser and version, and how the ads behave. Do not include passwords or other sensitive information.

## Installation

### Firefox

1. Open the [latest release](https://github.com/Vitroze/no_pub/releases/latest).
2. Download `no-pub.xpi` from the Assets section.
3. Open the file in Firefox and confirm the installation.

### Chrome, Edge, Brave, and other Chromium browsers

1. Download and extract the Source code (zip) archive from the latest release.
2. Open the extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
3. Enable developer mode.
4. Click **Load unpacked** and select the extracted folder.

## Usage

Open a supported website and start a video. After you accept the site-access request during installation, the extension detects ads and advances playback automatically.

## Contributing

Bug reports and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and contribution guidelines.
