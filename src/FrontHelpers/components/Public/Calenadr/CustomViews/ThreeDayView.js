import React from 'react'
import moment from 'moment'
import * as dates from 'date-arithmetic'
import { Navigate } from 'react-big-calendar'
import TimeGrid from 'react-big-calendar/lib/TimeGrid'

const ThreeDayView = ({ date, ...props }) => {
  const range = ThreeDayView.range(date)

  return <TimeGrid {...props} range={range} eventOffset={15} />
}

ThreeDayView.range = date => {
  let start = dates.startOf(date, 'day')
  let end = dates.add(start, 2, 'day')

  let current = start
  let range = []

  while (dates.lte(current, end, 'day')) {
    range.push(current)
    current = dates.add(current, 1, 'day')
  }
  return range
}

ThreeDayView.navigate = (date, action) => {
  switch (action) {
    case Navigate.PREVIOUS:
      return dates.add(date, -3, 'day')

    case Navigate.NEXT:
      return dates.add(date, 3, 'day')

    default:
      return date
  }
}

ThreeDayView.title = date => {
  const m = moment(date)
  const mAnd2 = moment(date).add(2, 'd')
  return `${m.format('MMMM DD')} - ${mAnd2.format('DD')}`
}

export default ThreeDayView
