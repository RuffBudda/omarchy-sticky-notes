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

- **Bar icon**: click the bar icon to open or close the panel. To add a note
  quickly, click the bar icon with the middle mouse button.
- **Bento board**: the notes fill the board without gaps. The height of a note
  is the same as the height of its text:
  - When you type, the note becomes taller.
  - When you delete text, the note becomes shorter.
  - Thus, the text in a note does not scroll.

  If a note has much text, the note becomes wider before it becomes very tall.
  A note can become four columns wide. In the usual panel, four columns is the
  full width of the board. The board scrolls only when the notes do not fit in
  the panel.
- **Type immediately**: when you add a note, the cursor goes into the new note.
  You can type at once.
- **Links**: you can write a link in Markdown format, for example
  `[Omarchy](https://omarchy.org)`. When you do not edit the note, the note
  shows only the link text. Click the link text to open the web page in your
  browser. To edit the note, click a different part of the note. Only `http`
  and `https` links open. The plugin examines links only in notes that have
  20,000 characters or fewer. A longer note shows plain text.
- **Move the mouse pointer onto a note** to show four buttons:
  - **Pin**: click the pin to keep the note at the top of the board.
  - **Color**: the circle shows the color of the note. Click the circle to open
    the palette. Then click a color to change the color of the note.
  - **Resize**: click to change the width of the note between narrow and wide.
    The height always changes with the text.
  - **Delete**: click the trash icon. The icon becomes red. To delete the note,
    click the icon again in 3 seconds. If the note is empty, the first click
    deletes it.
- **View all**: the panel shows 6 notes. Click *View all* to make the panel
  wider and show all the notes.
- **Keys**: in the panel, push `Ctrl+N` to add a note. Push `Esc` to close the
  panel.
- **Automatic save**: the plugin saves your notes automatically in
  `~/.local/share/omarchy-sticky-notes/notes.json`. All monitors show the same
  notes.
  - Notes from versions before 2.3.0 were all yellow. When the plugin loads
    these notes, it changes their color to Acid Lime and saves them again.
  - Only your account can read the notes. The folder has the permissions `0700`
    and the file has the permissions `0600`.
  - The plugin sets these permissions each time it loads, whatever your umask.
    Thus, it also corrects the files of older versions.
  - If the folder or `notes.json` belongs to a different account, the plugin does
    not read or write the notes. If `notes.json` is a symbolic link, the plugin
    also does not read or write the notes. In these two conditions, the panel
    shows the cause.
- **Theme**: the panel uses the colors of your Omarchy theme.

## Requirements

- Omarchy with the shell that uses Quickshell. The `omarchy plugin` commands
  must be available.
- A Nerd Font for the icons. The default Omarchy font, JetBrainsMono Nerd Font,
  is satisfactory.

**External dependencies: none.** The plugin is one QML file. It uses only the
parts that the Omarchy shell supplies. It does not send network requests, and
it does not use privileged commands.

The plugin starts only one process: a short `sh` command. This command runs each
time the widget loads (one time for each bar). The command does these steps:

1. It makes sure that the notes folder and `notes.json` belong to your account.
   It also makes sure that `notes.json` is a real file, not a symbolic link. If
   this is not true, the command stops and does not change the folder or the
   file. The panel then shows the cause.
2. If the folder or the file is missing, the command makes it. A new
   `notes.json` has an empty list of notes. Missing parent folders are also
   made, and only your account can open them.
3. The command sets the folder to `0700` and `notes.json` to `0600`.

The command does not change your notes. The plugin does not change your Omarchy,
Hyprland or bar configuration.

## Install

To install the plugin, type this command:

```bash
omarchy plugin add https://github.com/RuffBudda/omarchy-sticky-notes.git --enable
```

The icon goes on the left side of the bar. To move the icon to the right side,
type this command:

```bash
omarchy bar move io.github.ruffbudda.sticky-notes --section right
```

If the icon does not show, start the shell again:

```bash
omarchy restart shell
```

### Optional: keyboard shortcut

To open and close the panel with Super+M, do these steps:

1. Make sure that Super+M has no other function on your system.
2. Add this line to `~/.config/hypr/bindings.lua`:

   ```lua
   o.bind("SUPER + M", "Sticky notes", "omarchy-shell stickynotes toggle")
   ```

3. Load the Hyprland configuration again:

   ```bash
   hyprctl reload
   ```

## Commands

The plugin receives commands on the `stickynotes` IPC target:

```bash
omarchy-shell stickynotes toggle   # open or close the panel
omarchy-shell stickynotes open     # open the panel
omarchy-shell stickynotes all      # open the panel in "View all" mode
omarchy-shell stickynotes add      # add a note and open the panel
```

## Update and uninstall

To update the plugin, type this command:

```bash
omarchy plugin update io.github.ruffbudda.sticky-notes
```

To remove the plugin, type this command:

```bash
omarchy plugin remove io.github.ruffbudda.sticky-notes
```

When you remove the plugin, your notes stay on your computer. To delete the
notes, delete the folder `~/.local/share/omarchy-sticky-notes/`.

## Tests

To test the link detection, type this command in the repository folder:

```bash
node tests/links.test.mjs
```

The test needs Node.js. The plugin does not need Node.js.

## Changes

### 2.3.2

- A very long note cannot stop the desktop. Before 2.3.2, the link detection
  examined all the text of a note after each change. Some long text made the
  shell stop for a long time, also when the panel opened a saved note. Now the
  plugin examines links only in notes that have 20,000 characters or fewer. It
  also makes the link version of a note only when the note shows it.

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
