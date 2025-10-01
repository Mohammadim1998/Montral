import * as React from 'react'
const ShowWeeklySVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        width={width ? width : 24}
        height={height ? height : 24}
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 22h6c5 0 7-2 7-7V9c0-5-2-7-7-7H9C4 2 2 4 2 9v6c0 5 2 7 7 7Z"
        />
        <g
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            opacity={0.4}
        >
            <path d="M2 12h20M8.25 12v9.5M15.75 22V12M8.25 12V2M15.75 12V2.54" />
        </g>
    </svg>
)
export default ShowWeeklySVG
