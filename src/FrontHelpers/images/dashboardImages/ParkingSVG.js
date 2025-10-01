import * as React from 'react'
const ParkingSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 22}
        height={height ? height : 22}
        viewBox="0 0 22 22"
        fill="none"
        {...props}
    >
        <path
            stroke="#292d32"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 14.5v-2.8m0 0h2.857c.714 0 2.143 0 2.143-2.1s-1.429-2.1-2.143-2.1H9v4.2Z"
        />
        <path
            stroke="#292d32"
            strokeWidth={1.5}
            d="M11 21c5.523 0 10-4.477 10-10S16.523 1 11 1 1 5.477 1 11s4.477 10 10 10Z"
        />
    </svg>
)
export default ParkingSVG
