<p align="center"><img src="logo.svg" alt="Sticky Notes logo" width="128"></p>

# Omarchy Sticky Notes

[![License: MIT](https://img.shields.io/badge/License-MIT-e53935.svg)](LICENSE)
[![Omarchy plugin](https://img.shields.io/badge/Omarchy-shell%20plugin-111111.svg)](https://omarchy.org/)
[![Qt Quick](https://img.shields.io/badge/Qt%20Quick-QML-41CD52.svg?logo=qt&logoColor=white)](https://doc.qt.io/qt-6/qtquick-index.html)
[![Quickshell](https://img.shields.io/badge/Quickshell-Wayland-1f6feb.svg)](https://quickshell.org/)
[![Hyprland](https://img.shields.io/badge/Hyprland-supported-58E1FF.svg?logo=hyprland&logoColor=black)](https://hypr.land/)
[![Last commit](https://img.shields.io/github/last-commit/RuffBudda/omarchy-sticky-notes.svg)](https://github.com/RuffBudda/omarchy-sticky-notes/commits/main)

A sticky notes plugin for the [Omarchy](https://omarchy.org/) shell. When you
click the bar icon, a panel opens. The panel shows your notes on a bento board.
Each note has one of six Post-it Poptimistic colors: Acid Lime (the default
color), Pink, Aqua Splash, Orange, Guava or Neon Green. The notes are only in the
panel. They are not on the desktop.

![Sticky notes panel open from the Omarchy bar](preview.png)

![Sticky notes in all six colors](preview-colors.png)

## Features

- **Bar icon** opens and closes the panel. Middle-click it for a quick new note.
- **Bento board**: notes pack together and size themselves to their text. A note
  is only as tall as its text, grows as you type and shrinks as you delete, so it
  never scrolls inside itself. A long note widens (up to four columns, the full
  board outside *View all*) before it gets very tall. The board scrolls only if
  all your notes outgrow the panel.
- **Type right away**: a new note gets the cursor as soon as it is created.
- **Links**: you can write a link in Markdown format, for example
  `[Omarchy](https://omarchy.org)`. When you do not edit the note, the note
  shows only the link text. Click the link text to open the web page in your
  browser. To edit the note, click a different part of the note. Only `http`
  and `https` links open.
- **Move the mouse pointer onto a note** to show four buttons:
  - **Pin**: pinned notes stay at the top.
  - **Color**: the circle shows the color of the note. Click the circle to open
    the palette. Then click a color to change the color of the note.
  - **Resize**: switches the note between narrow and wide. Height always follows
    the text.
  - **Delete**: the trash icon turns red; click again within 3 seconds to delete.
    Empty notes delete on the first click.
- **View all**: the panel shows 6 notes; *View all* widens it to every note.
- **Keys in the panel**: `Ctrl+N` new note, `Esc` close.
- **Saved automatically** to `~/.local/share/omarchy-sticky-notes/notes.json`, and kept
  in sync across monitors. Notes from versions before 2.3.0 were all yellow.
  When the plugin loads these notes, it changes their color to Acid Lime and
  saves them again. Only your account can read them: the folder is `0700` and
  the file `0600`, whatever your umask (files left readable by older versions are
  tightened when the plugin loads). If the folder or `notes.json` belongs to another
  account, or `notes.json` is a symlink, the plugin doesn't read or write notes there
  and says so in the panel.
- Panel colors follow your Omarchy theme.

## Requirements

- Omarchy with the Quickshell-based shell (`omarchy plugin` commands available).
- A Nerd Font for the icons (Omarchy's default JetBrainsMono Nerd Font works).

**External dependencies: none.** The plugin is a single QML file that uses only
what the Omarchy shell already provides. It runs no network requests and no
privileged commands. The only process it starts is a short `sh` command, run each
time the widget loads (once per bar), that sets its notes folder to `0700` and
`notes.json` to `0600`. If they are missing it creates them, with an empty note list
(and any missing parent folders, also owner-only). It first checks that the folder and `notes.json` are yours and that
`notes.json` is a real file, not a symlink. If not, it leaves them alone and the
panel shows why. It never changes your notes.
It never edits your Omarchy, Hyprland or bar configuration.

## Install

```bash
omarchy plugin add https://github.com/RuffBudda/omarchy-sticky-notes.git --enable
```

The icon goes on the left of the bar. To move it:

```bash
omarchy bar move io.github.ruffbudda.sticky-notes --section right
```

If the icon doesn't appear, restart the shell:

```bash
omarchy restart shell
```

### Optional: keyboard shortcut

Add this to `~/.config/hypr/bindings.lua` to open and close the panel with Super+M
(check first that Super+M isn't already bound on your system):

```lua
o.bind("SUPER + M", "Sticky notes", "omarchy-shell stickynotes toggle")
```

Then reload Hyprland with `hyprctl reload`.

## Commands

The plugin listens on the `stickynotes` IPC target:

```bash
omarchy-shell stickynotes toggle   # open / close the panel
omarchy-shell stickynotes open     # open the panel
omarchy-shell stickynotes all      # open in "View all" mode
omarchy-shell stickynotes add      # add a note and open the panel
```

## Update and uninstall

```bash
omarchy plugin update io.github.ruffbudda.sticky-notes
omarchy plugin remove io.github.ruffbudda.sticky-notes
```

Removing the plugin keeps your notes. Delete
`~/.local/share/omarchy-sticky-notes/` to remove them as well.

## Changes

### 2.3.1

- The plugin has a logo: `logo.svg`, and `logo.png` (512 × 512 pixels).
- When you connect or disconnect a monitor, the shell starts the bar again.
  Before 2.3.1, this could cause an error in the shell log. Now the plugin
  makes sure that a note card is still there before it uses the card.

### 2.3.0

- You can change the color of each note. There are six colors. Acid Lime is the
  default color.
- Notes from older versions change from yellow to Acid Lime. This change is
  permanent.
- You can click a Markdown link in a note to open it in your browser. This
  occurs only when you do not edit the note.

## License

[MIT](LICENSE)
