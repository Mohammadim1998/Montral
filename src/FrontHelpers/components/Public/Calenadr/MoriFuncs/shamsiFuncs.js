import moment from 'moment-jalaali'
import 'moment/locale/fa'

export const persianMonthNames = [
  'فروردین',
  'اردیبهشت',
  'خرداد',
  'تیر',
  'مرداد',
  'شهریور',
  'مهر',
  'آبان',
  'آذر',
  'دی',
  'بهمن',
  'اسفند'
]

export const FinalMomentShamsi = () => {
  moment.locale('fa-IR')
  moment.loadPersian({ usePersianDigits: false })

  return { moment }
}

export const OldFinalFormatShamsi = {
  dateFormat: 'jYYYY/jMM/jDD',
  dayHeaderFormat: (date, culture, localizer) =>
    localizer.format(date, 'dddd jD jMMMM jYYYY', culture),
  monthHeaderFormat: (date, culture, localizer) => {
    const monthIndex = moment(date).jMonth()
    const persianMonth = persianMonthNames[monthIndex]
    const year = moment(date).jYear()
    return `${persianMonth} ${year}`
  }
}

export const FinalFormatShamsi = {
  dateFormat: 'jYYYY/jMM/jDD',

  dayFormat: (date, culture, localizer) => {
    const dayOfWeek = localizer.format(date, 'dddd', culture)
    const persianDay = localizer.format(date, 'jD', culture)
    return `${persianDay} ${dayOfWeek}`
  },

  dayHeaderFormat: (date, culture, localizer) => {
    localizer.format(date, 'dddd jD jMMMM jYYYY', culture)
  },
  monthHeaderFormat: (date, culture, localizer) => {
    const monthIndex = moment(date).jMonth()
    const persianMonth = persianMonthNames[monthIndex]
    const year = moment(date).jYear()
    return `${persianMonth} ${year}`
  },
  weekdayFormat: (date, culture, localizer) => {
    const monthIndex = moment(date).jMonth()
    const persianMonth = persianMonthNames[monthIndex]
    const year = moment(date).jYear()
    return `${persianMonth} ${year}`
  },
  dayRangeHeaderFormat: ({ start, end }, culture, localizer) => {
    const startMonth = moment(start).jMonth()
    const endMonth = moment(end).jMonth()
    const startYear = moment(start).jYear()
    const endYear = moment(end).jYear()

    if (startMonth === endMonth && startYear === endYear) {
      return `${persianMonthNames[startMonth]} ${startYear}`
    } else if (startYear === endYear) {
      return `${persianMonthNames[startMonth]} - ${persianMonthNames[endMonth]} ${startYear}`
    } else {
      return `${persianMonthNames[startMonth]} ${startYear} - ${persianMonthNames[endMonth]} ${endYear}`
    }
  },
  agendaDateFormat: (date, culture, localizer) =>
    localizer.format(date, 'dddd jD jMMMM jYYYY', culture),
  agendaTimeFormat: (date, culture, localizer) =>
    localizer.format(date, 'h:mm A', culture),
  agendaTimeRangeFormat: ({ start, end }, culture, localizer) =>
    `${localizer.format(start, 'h:mm A', culture)} - ${localizer.format(
      end,
      'h:mm A',
      culture
    )}`
}
