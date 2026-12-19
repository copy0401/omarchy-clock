# Omarchy Clock (narrow weekday, lunar calendar & 黃曆)

A small fork of Omarchy's built-in `omarchy.clock` bar widget that adds a
`yyyy/MM/dd (n) HH:mm` display preset, lunar dates under every calendar day,
and a Chinese almanac (黃曆) panel for the selected date.

```text
2026/12/19 (六) 15:50
```

Everything else from the built-in clock is kept: calendar popup, week numbers,
timezone selector, and the right-click format cycling.

## Features

- `yyyy/MM/dd (n) HH:mm` preset in the right-click format ring.
- Custom `n` token that expands to the locale's narrow weekday name
  (`Locale.NarrowFormat`), e.g. `六` in `zh-TW`.
- Lunar date under every day in the month grid (`初一` shows the lunar month
  name, e.g. `冬月`, `閏六月`; other days show `初二`, `十一`, `廿三`, …).
- Clicking a date selects it and shows that day's 日曆 below the calendar:
  - 日曆（西曆日期）與農曆（農曆年月日與干支生肖）分行對齊顯示
  - 節氣（當日節氣與下一個節氣的日期、時間）
  - 胎神
  - 喜神、財神
  - 日煞、日沖
  - 宜、忌
  - 每個時辰的凶／吉（13 時辰單列排列，每欄直向顯示時段、時辰、天神與吉凶）
- All lunar/almanac text is converted to Traditional Chinese.

## What changed

- Added `"yyyy/MM/dd (n) HH:mm"` to the right-click format ring.
- Added a custom `n` token in `expandClockTokens()` in `Model.js`.
- Added `Almanac.js` (QML JS) with lunar date and almanac helpers.
- Added vendored `Lunar.js` from
  [lunar-javascript](https://github.com/6tail/lunar-javascript) v1.7.9 (MIT,
  see `LICENSE-lunar-javascript`), exposed as a plain module for QML.
- Added `Trad.js` with Traditional Chinese mappings generated from OpenCC
  (s2tw) for the almanac terms.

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
format is saved to `~/.config/omarchy/shell.json`. Left-clicking opens the
calendar and 黃曆 panel.

## Credits

- Based on Omarchy's built-in clock plugin (`omarchy.clock`), MIT licensed.
- Lunar and almanac calculations by
  [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript), MIT.
