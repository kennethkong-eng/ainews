# Installing the Daily AI Briefing desktop widget

This widget runs on [Übersicht](https://tracesof.net/uebersicht/), a free macOS app that renders HTML/JS widgets directly on your desktop wallpaper.

## 1. Install Übersicht

- Download from https://tracesof.net/uebersicht/ and drag it to Applications, **or**
- With Homebrew: `brew install --cask ubersicht`

Open Übersicht once. It puts a small icon in your menu bar.

## 2. Add the widget

1. In the menu bar, click the Übersicht icon → **Open Widgets Folder**.
   (It lives at `~/Library/Application Support/Übersicht/widgets/`.)
2. Copy `ai-briefing.jsx` into that folder.
3. Click the Übersicht icon → **Refresh** (or it auto-loads).

The briefing card appears in the top-right of your desktop. Adjust position by editing the `top:` / `right:` values in the `className` block of `ai-briefing.jsx`.

## Updating the content

This is a static widget showing the June 28, 2026 briefing. To update it, edit the `data` array near the top of `ai-briefing.jsx` (or regenerate the file from a fresh briefing) and hit Refresh.
