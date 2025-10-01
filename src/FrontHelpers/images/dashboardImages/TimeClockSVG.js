import * as React from 'react'
const TimeClockSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 24 25"
        fill="none"
        {...props}
    >
        <path
            fill="#FF9066"
            fillRule="evenodd"
            d="M10.846 7.918a.5.5 0 0 1 .498-.462h.196a.5.5 0 0 1 .498.45l.51 5.106 3.637 2.078a.5.5 0 0 1 .252.434v.166a.5.5 0 0 1-.632.483l-5.08-1.386a.5.5 0 0 1-.367-.52l.488-6.35Z"
            clipRule="evenodd"
            opacity={0.78}
        />
        <path
            fill="#FF9066"
            fillRule="evenodd"
            d="M6.032.613a.5.5 0 0 0-.869.206L3.866 6.256a.5.5 0 0 0 .515.615l5.593-.317a.5.5 0 0 0 .354-.82L8.935 4.072a9.439 9.439 0 0 1 3.06-.506A9.444 9.444 0 1 1 2.55 13.01c0-.875.119-1.733.35-2.557l-2.14-.6a11.677 11.677 0 0 0-.432 3.157c0 6.444 5.223 11.667 11.667 11.667 6.443 0 11.667-5.224 11.667-11.667S18.438 1.345 11.995 1.345c-1.622 0-3.166.33-4.57.928L6.032.613Z"
            clipRule="evenodd"
            opacity={0.901}
        />
    </svg>
)
export default TimeClockSVG
