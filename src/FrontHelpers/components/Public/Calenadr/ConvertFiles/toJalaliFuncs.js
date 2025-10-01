import moment from "moment-jalaali";
import jMoment from "moment-jalaali";
import "moment/locale/fa";

const StringsChange = () => {
  moment.defineLocale("fa", {
    // months: [
    //   "فروردین",
    //   "اردیبهشت",
    //   "خرداد",
    //   "تیر",
    //   "مرداد",
    //   "شهریور",
    //   "مهر",
    //   "آبان",
    //   "آذر",
    //   "دی",
    //   "بهمن",
    //   "اسفند",
    // ],
    // monthsShort: [
    //   "فروردین",
    //   "اردیبهشت",
    //   "خرداد",
    //   "تیر",
    //   "مرداد",
    //   "شهریور",
    //   "مهر",
    //   "آبان",
    //   "آذر",
    //   "دی",
    //   "بهمن",
    //   "اسفند",
    // ],
    weekdays: [
      "یکشنبه",
      "دوشنبه",
      "سه‌شنبه",
      "چهارشنبه",
      "پنجشنبه",
      "جمعه",
      "شنبه",
    ],
    // weekdaysShort: ["ی", "د", "س", "چ", "پ", "ج", "ش"],
    // weekdaysMin: ["ی", "د", "س", "چ", "پ", "ج", "ش"],
    longDateFormat: {
      LT: "HH:mm",
      LTS: "HH:mm:ss",
      L: "jYYYY/jMM/jDD",
      LL: "jD jMMMM jYYYY",
      LLL: "jD jMMMM jYYYY LT",
      LLLL: "dddd، jD jMMMM jYYYY LT",
    },
    meridiemParse: /قبل از ظهر|بعد از ظهر/,
    isPM: function (input) {
      return /بعد از ظهر/.test(input);
    },
    meridiem: function (hour, minute, isLower) {
      if (hour < 12) {
        return "قبل از ظهر";
      } else {
        return "بعد از ظهر";
      }
    },
    calendar: {
      sameDay: "[امروز ساعت] LT",
      nextDay: "[فردا ساعت] LT",
      nextWeek: "dddd [ساعت] LT",
      lastDay: "[دیروز ساعت] LT",
      lastWeek: "dddd [پیش] [ساعت] LT",
      sameElse: "L",
    },
    relativeTime: {
      future: "در %s",
      past: "%s پیش",
      s: "چند ثانیه",
      ss: "ثانیه %d",
      m: "یک دقیقه",
      mm: "%d دقیقه",
      h: "یک ساعت",
      hh: "%d ساعت",
      d: "یک روز",
      dd: "%d روز",
      M: "یک ماه",
      MM: "%d ماه",
      y: "یک سال",
      yy: "%d سال",
    },
  });

  return moment;
};
