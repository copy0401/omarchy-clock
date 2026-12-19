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

function termWithTime(jieQi) {
  var parts = String(jieQi.getSolar().toYmdHms()).split(/[- :]/) // yyyy, MM, dd, HH, mm, ss
  var time = parts[3] + ":" + parts[4]
  return Trad.t(jieQi.getName()) + "（" + parts[1] + "/" + parts[2] + " " + time + "）"
}

// Full almanac for the selected date. All strings are already Traditional
// Chinese, so QML only has to lay them out.
function forDate(year, month, day) {
  var lunar = lunarOf(year, month, day)
  // Solar terms covering the selected day: the term in effect that day
  // (including a term that starts on that day) and the next one to arrive.
  var current = lunar.getPrevJieQi(true)
  var next = lunar.getNextJieQi(true)
  var jieQiText = "當日：" + termWithTime(current) + "　下個：" + termWithTime(next)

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
    termText: jieQiText,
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
