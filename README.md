# No Pub

`No Pub` is a browser extension that detects advertisements on Canal+, myCanal, YouTube, and Disney+ and automatically skips or speeds through them.

The extension runs on supported pages and acts when an advertisement is detected, with no additional configuration required.

## Why use this extension?

Advertisements can interrupt playback on some platforms. This extension aims to resume playback automatically as soon as an advertisement is detected and finished.

It allows you to:

- skip or speed through advertisements on Canal+ and myCanal,
- skip or speed through advertisements on YouTube,
- skip or speed through advertisements on Disney+,
- display a welcome page on first use,
- request the required permissions only when they are used.

## How it works

The extension uses a background script and a `content script` declared in `manifest.json`.

It runs on the following domains:

- `https://*.canalplus.com/*`
- `https://*.youtube.com/*`
- `https://*.disneyplus.com/*`

The content script monitors the page, detects advertisements, and advances playback past them. The background script manages permissions and opens the welcome page.

## What the extension does

### 1. Canal+ and myCanal

The extension detects advertisements on Canal+ pages and advances playback quickly until the advertisement is over.

### 2. YouTube

The extension monitors YouTube advertisements and attempts to skip them automatically when possible.

### 3. Disney+

The extension detects advertisements on Disney+ pages and advances playback quickly until the advertisement is over.

### 4. Welcome page

A simple welcome page explains the extension features and allows the required permissions to be managed.

---

## Installation

### Firefox and Firefox-compatible browsers

1. Open the [latest Release](https://github.com/Vitroze/no_pub/releases/latest).
2. Download `no-pub.xpi` from the **Assets** section.
3. Open the downloaded file with Firefox and confirm the installation.

The XPI file is signed by Mozilla before publication. Firefox-based browsers may apply their own signature or compatibility restrictions.

### Chrome, Edge, Brave, Opera, and Vivaldi

These browsers do not support the XPI format. To install the extension from source:

1. Download the **Source code (zip)** archive from the Release Assets and extract it.
2. Open the browser extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave: `brave://extensions`
   - Opera: `opera://extensions`
   - Vivaldi: `vivaldi://extensions`
3. Enable developer mode.
4. Click **Load unpacked** and select the extracted folder containing `manifest.json`.

## Usage

Once installed:

- open Canal+, YouTube, or Disney+,
- start a video,
- the extension automatically checks for advertisements,
- playback resumes normally after the advertisement.
