import * as React from 'react'
const CalendarMinSVG = (props, width, height) => (
    <svg
        width={width ? width : 23}
        height={height ? height : 22}
        viewBox="0 0 23 22"
        fill="none"
        {...props}
    >
        <path
            stroke="#000"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M13.333 20.167H9.666c-3.457 0-5.185 0-6.26-1.074-1.073-1.074-1.073-2.802-1.073-6.26V11c0-3.457 0-5.185 1.074-6.26 1.074-1.073 2.802-1.073 6.26-1.073h3.666c3.457 0 5.185 0 6.26 1.074 1.073 1.074 1.073 2.802 1.073 6.26v1.833c0 3.457 0 5.185-1.074 6.26-.598.598-1.4.863-2.592.98M6.917 3.667V2.292M16.083 3.667V2.292M20.208 8.25h-9.854m-8.021 0h3.552"
        />
    </svg>
)
export default CalendarMinSVG
