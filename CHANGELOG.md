# Changelog

All notable user-facing changes. Format: Keep a Changelog · SemVer.

## [Unreleased]

## [1.2.6] - 2026-12-08

### Added
- Below the frequently asked questions, a line says that GG Counter is also part of Quizmage, a free
  toolkit for quiz and game nights, with a link to its score keeper. In Bulgarian the link opens
  Quizmage in Bulgarian. The Privacy notice lists Quizmage among the linked sites.

## [1.2.5] - 2026-11-22

### Changed
- A shared leaderboard can now name the app it was made in (for use inside Quizzard). Here it still says
  GG Counter.

## [1.2.4] - 2026-11-22

### Changed
- GG Counter looks and works the same. Behind the scenes the score screen is now a building block that
  can also run inside Quizzard, so the same score keeper can be part of a bigger game-night app.
- The score history window and the windows that ask what to remove or clear load their content the
  first time you open them, so the app has a little less to load at start. You will not see a difference.

### Changed (repository only)
- The end-to-end tests are split into the score screen's flows (`tests/e2e/miniapp`, which Quizzard
  also runs behind `#/scores`) and the standalone page's (`tests/e2e/shell`).

## [1.2.3] - 2026-11-20

### Fixed
- The Add Player field and its Add button stay above the on-screen keyboard also when the page is
  slightly zoomed in.

## [1.2.2] - 2026-11-20

### Changed
- On Android the bar with the back and home buttons under the installed app is black, so it matches the
  dark theme. Reinstall GG Counter (or wait for Chrome to update it) to see the change.

## [1.2.1] - 2026-11-20

### Removed
- The share button in the header is gone. With no players it showed a wrong message ("Sharing and
  copying are blocked"), and Share is already in the Leaderboard card, the leaderboard window and the menu.

## [1.2.0] - 2026-11-20

### Added
- Small, quick animations show what just changed: a new player's card pops in, a removed one fades out
  and the others slide into its place, the score rolls up or down, a new change slides into the line
  above it, medals pop, the tint moves from card to card, and leaderboard rows slide to their new place.
  With "Reduce motion" turned on in your device settings they fade or stay still.

### Changed
- The shared leaderboard is easier to read: the date, a medal or place number and the score at the
  start of each line, the winner (or a tie), the number of players and the total — and a link to
  GG Counter at the end, so your friends can open it too. Bulgarian gets the same layout in Bulgarian.
- Where the device has no share menu, the leaderboard is copied with a short note at the bottom of the
  screen instead of a browser message; closing the share menu no longer copies anything.
- The score on each card is bigger and its button taller, so it is easier to tap for a custom amount.
  The cards stay the same size.
- The card of the player scored last keeps its tint and sits a little higher; the line of last changes
  no longer draws a pill around the newest change.

### Fixed
- The name field stays above the on-screen keyboard while you add players one after another, together
  with the **Add** button, and keeps the keyboard open after **Add** — also for the first player. A
  player's name field on a card moves above the keyboard too when you rename them.

## [1.1.0] - 2026-11-20

### Added
- Each player's card shows the latest score changes in a small line above the score, newest at the
  right (`+5  −2  +12`). Select the line to see every change with its time and remove a wrong one
  with **×** — the points come off the total at once, and **Restore** puts the change back.
- A medal in the corner of the cards in 1st, 2nd and 3rd place (🥇 🥈 🥉), updated with every point.
  Players with the same score share a medal, here and in the leaderboard; while every score is the
  same, nobody has one. The cards keep the order the players were added in.
- The card of the player whose points you entered last is tinted, with their newest change in a pill,
  so you always see whom you scored last.
- From the fifth player on, the cards are smaller, so more fit on the screen: a short score sits next
  to − and +, and wider screens show up to five cards per row.
- Clear session now asks what to clear: **Players and scores** (as before, selected) or **Scores only**, which
  keeps everyone in the game with 0 points — no more resetting players one by one for a new game. **Reset
  scores** opens the same window with **Scores only** selected.
- A player's delete button asks the same way: **Player and score** (as before, selected) or **Score only**,
  which keeps the player with 0 points.
- Every score change is now remembered with its time (up to the last 50 per player; quick taps in a row
  count as one change), saved on this device and in the export file. Files exported by 1.0.0 still import.

### Changed
- The tinted card now marks the player scored last; the leader has the 🥇 medal instead.

### Fixed
- The on-screen keyboard no longer covers the buttons of a window with a text field (for example Apply in Adjust score): the window now sits above the keyboard on Android and on iPhone.

## [1.0.0] - 2026-11-19
The first numbered release: GG Counter now follows the same standard as the other free tools by the
same author. The address, your saved games and installed copies keep working.

### Added
- Bulgarian: the whole app in Bulgarian (Settings → Language: English or Български). English stays
  the default; your choice is remembered on this device. The shared leaderboard
  text follows the language (the English text is unchanged).
- A menu in the header: Help, Settings, What's new, Share app, Install app, Report a problem, About
  and Support. It works with the keyboard too.
- Settings: choose the theme (System, Light, Dark), export your game to a file, import it again
  (on this or another device; you are asked before the current game is replaced) and Clear my
  data (asks first; other apps are not affected).
- Help inside the app, also offline: what it does, quick start, installing, privacy, limits and
  the FAQ. What's new shows the latest changes once after an update.
- Clear messages when a limit is reached: more than 50 players, a name longer than 40
  characters, or a score beyond −999,999…999,999.
- When a new version is ready, a "New version available — Reload" message appears; the app never
  reloads by itself in the middle of a game.
- If something unexpected breaks, an error screen offers Reload, Export my data and Report a
  problem instead of a blank page.
- How it works and FAQ on the page: below the leaderboard, five steps and seven common questions
  with answers (free, offline, where scores are saved, how many players, sharing, installing).
- Terms, Privacy, AI notice, Legal notice and a Support page: in the menu (About) and the footer, as
  dialogs inside the app and as pages of their own (`/GG-counter/privacy/` …) that work offline and
  print well. They say exactly what the app stores on your device and how to delete it. The texts
  are in English; in Bulgarian the labels are translated and say so.
- About links to the full licence texts of every open-source package the app includes.
- Search and share preview: a page title and description, a preview image for links shared in
  chats and social apps, and a real "Page not found" page for wrong addresses.

### Changed
- Your saved game and theme are kept: on the first start they are copied once to new storage names
  (`gg-counter:v1:…`, the format of every forge app) and the copy is checked; the old entries stay
  untouched for now and are removed in a later release. Other apps' data on the same site is never
  read or changed. If the browser does not allow saving, the game still works until the page closes.
- A dark theme is applied before the page appears, so it no longer flashes light while loading.
- A renamed player can have up to 40 characters, the same as a new one (was 32).
- On phones the theme is chosen in Menu → Settings; the theme button stays in the header on wider
  screens. The header title is no longer cut off on small phones.
- A clearer focus outline for keyboard users, larger text in input fields, and readable text on
  red buttons in the dark theme.
- A new look, the same as the other free tools by the same author: a calm light grey or black page,
  white or dark cards with soft shadows instead of lines, a see-through header that gets a shadow
  when you scroll, the Inter font where the system font is not available, and GG Counter's blue for
  the main button. Light, dark and system themes as before; the browser bar follows the theme.
- Player cards: the score has its own row, so six-digit scores fit on a phone; − and + are two
  equal buttons under it. The trash buttons are grey, not red.
- Buttons, fields and menu entries are at least 44 px tall; dialogs open as sheets from the bottom on
  phones; the leaderboard is one list with medals for the top three.
- Links are shown in blue and bold, without underlines, also in the policy pages; the policy pages
  and the "Page not found" page use the same colours as the app.
- The preview image for shared links has the new look.
- The app starts a little faster: the menus load right after the first screen (first download
  about 14 % smaller).

### Changed (repository only)
- Tests that lock today's behaviour, pnpm, the licence file, lint rules and CI that deploys only
  after the checks pass.
- One storage module for the app with tested export, import and clear functions (used by Settings later).
- The repo `LICENSE` and `third-party-licenses.txt` are generated (current year, full licence texts).
- All app texts in one English dictionary, ready for a second language; the menu and footer come
  from `app.config.ts`; the service worker and its tests follow the forge PWA rules.
- Design tokens (`design/tokens.css`) from the forge and Tailwind CSS 4 mapped to them; the accent
  colours are generated from `app.config.ts` and checked for contrast at every build.

### Fixed
- The offline banner no longer says changes "will sync" — nothing is synced; your game stays on this device.

### Security
- Every page (the app, the policy pages and "Page not found") has a strict content security policy:
  the browser loads only the app's own files and refuses scripts, styles and connections from
  anywhere else, which blocks most ways injected code could run.
