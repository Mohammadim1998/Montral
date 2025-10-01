import * as React from 'react'
const ClockSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 18}
        viewBox="0 0 18 18"
        fill="none"
        {...props}
    >
        <path
            stroke="#606060"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.25}
            d="M9 4v5l3.333 1.667m5-1.667A8.333 8.333 0 1 1 .667 9a8.333 8.333 0 0 1 16.666 0Z"
        />
    </svg>
)
export default ClockSVG
