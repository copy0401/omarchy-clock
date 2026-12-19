.pragma library
.import "Lunar.js" as LunarCore
.import "Trad.js" as Trad

// Lunar calendar and almanac helper for the clock panel.
// Months are 0-based like JS Date / QML month numbers; days are 1-based.

function lunarOf(year, month, day) {
  return LunarCore.Solar.fromYmd(year, Number(month) + 1, Number(day)).getLunar()
}

// Text under each solar day in the month grid: on the first lunar day show
// the lunar month name ("冬月", "閏六月"), otherwise the lunar day ("十一").
function lunarLabel(year, month, day) {
  var lunar = lunarOf(year, month, day)
  if (lunar.getDay() === 1)
    return Trad.t(lunar.getMonthInChinese()) + "月"
  return Trad.t(lunar.getDayInChinese())
}

function pad2(value) {
  var n = Number(value)
  return (n < 10 ? "0" : "") + n
}

function joinTerms(list) {
  return (list || []).map(Trad.t).join("、")
}

// Full almanac for the selected date. All strings are already Traditional
// Chinese, so QML only has to lay them out.
function forDate(year, month, day) {
  var lunar = lunarOf(year, month, day)
  var jieQi = Trad.t(lunar.getJieQi())
  var next = lunar.getNextJieQi()
  var nextName = Trad.t(next.getName())
  var stamp = String(next.getSolar().toYmdHms())
  var parts = stamp.split(/[- :]/) // yyyy, MM, dd, HH, mm, ss
  var time = parts[3] + ":" + parts[4]
  var jieQiText = jieQi !== ""
    ? jieQi + "（今日 " + time + "）"
    : "下個節氣：" + nextName + "（" + parts[1] + "/" + parts[2] + " " + time + "）"

  var times = lunar.getTimes().map(function(t) {
    var minHm = String(t.getMinHm())
    var maxHm = String(t.getMaxHm())
    var startHour = parseInt(minHm.substr(0, 2), 10)
    var endHour = parseInt(maxHm.substr(0, 2), 10) + 1
    return {
      zhi: Trad.t(t.getZhi()),
      tianShen: Trad.t(t.getTianShen()),
      type: Trad.t(t.getTianShenType()),
      luck: Trad.t(t.getTianShenLuck()),
      range: pad2(startHour) + "–" + pad2(endHour)
    }
  })

  var yi = joinTerms(lunar.getDayYi())
  var ji = joinTerms(lunar.getDayJi())

  return {
    yearGanZhi: Trad.t(lunar.getYearInGanZhi()),
    shengXiao: Trad.t(lunar.getYearShengXiao()),
    monthName: Trad.t(lunar.getMonthInChinese()) + "月",
    dayName: Trad.t(lunar.getDayInChinese()),
    lunarText: Trad.t(lunar.getYearInGanZhi()) + "年（" + Trad.t(lunar.getYearShengXiao()) + "）" + Trad.t(lunar.getMonthInChinese()) + "月" + Trad.t(lunar.getDayInChinese()),
    jieQi: jieQi,
    jieQiText: jieQiText,
    taiShen: Trad.t(lunar.getDayPositionTai()),
    xiShen: Trad.t(lunar.getDayPositionXiDesc()),
    caiShen: Trad.t(lunar.getDayPositionCaiDesc()),
    sha: Trad.t(lunar.getDaySha()),
    chong: Trad.t(lunar.getDayChongDesc()),
    yi: yi,
    ji: ji,
    times: times
  }
}

if (typeof module !== "undefined") {
  module.exports = { lunarLabel: lunarLabel, forDate: forDate }
}
