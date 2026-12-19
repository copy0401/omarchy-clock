# Omarchy Clock (narrow weekday, lunar calendar & 日曆)

A small fork of Omarchy's built-in `omarchy.clock` bar widget that adds a
`yyyy/MM/dd (n) HH:mm` display preset, lunar dates under every calendar day,
and a Chinese almanac (日曆) panel for the selected date.

```text
2026/12/19 (六) 15:50
```

## Preview

![My Clock panel](preview.png)

The bar label shows `2026/12/19 (六) 15:50`; left-clicking it opens the
calendar with lunar dates and the selected day's 日曆 below.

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

## 資料來源 / Data source

The lunar calendar, solar terms (節氣), and every almanac field in the 日曆
panel — 胎神, 宜/忌, 喜神/財神, 日煞, 日沖, and each 時辰's 天神 (time-lord),
黃道/黑道, and 吉/凶 — are computed on the fly by
[6tail/lunar-javascript](https://github.com/6tail/lunar-javascript) v1.7.9
(MIT), vendored as `Lunar.js`.

- Solar terms come from `lunar.getPrevJieQi(true)` / `getNextJieQi(true)`.
- 時辰吉凶 come from `lunar.getTimes()`, whose 天神 and 吉/凶 follow the
  日干支 → 黃道十二神 (青龍、明堂、天刑、朱雀、金匱、天德、白虎、玉堂、
  天牢、玄武、司命、勾陳) rule in `LunarUtil.TIAN_SHEN`.
- The library outputs Simplified Chinese; `Trad.js` converts the resulting
  strings to Traditional Chinese (generated once with OpenCC `s2tw`).

The 天神/吉凶 data is therefore derived by the library's astronomical and
almanac tables — it is not hand-curated here.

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
calendar and 日曆 panel.

## Credits

- Based on Omarchy's built-in clock plugin (`omarchy.clock`), MIT licensed.
- Lunar and almanac calculations by
  [6tail/lunar-javascript](https://github.com/6tail/lunar-javascript), MIT.
- Traditional Chinese conversion generated with
  [OpenCC](https://github.com/BYVoid/OpenCC) (`s2tw`).
