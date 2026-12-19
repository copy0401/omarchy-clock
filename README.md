# Omarchy Clock (narrow weekday format)

A small fork of Omarchy's built-in `omarchy.clock` bar widget that adds a
`yyyy/MM/dd (n) HH:mm` display preset, for example:

```text
2026/12/19 (六) 15:50
```

Everything else from the built-in clock is kept: calendar popup, week numbers,
timezone selector, and the right-click format cycling.

## What changed

- Added `"yyyy/MM/dd (n) HH:mm"` to the right-click format ring.
- Added a custom `n` token that expands to the locale's narrow weekday name
  (`Locale.NarrowFormat`), e.g. `六` in `zh-TW`.
- `expandClockTokens()` in `Model.js` expands `n` and the existing `ww` ISO-week
  token while leaving quoted literals alone.
- The default configured format used by the author is `yyyy/MM/dd (n) HH:mm`.

## Install

```bash
omarchy plugin add https://github.com/copy0401/omarchy-clock.git --enable
```

Or copy this folder to `~/.config/omarchy/plugins/cc.clock`, then:

```bash
omarchy plugin enable cc.clock
omarchy bar set cc.clock format 'yyyy/MM/dd (n) HH:mm'
```

Right-clicking the clock cycles through the available formats; the chosen
format is saved to `~/.config/omarchy/shell.json`.

## Credits

Based on Omarchy's built-in clock plugin (`omarchy.clock`), MIT licensed.
