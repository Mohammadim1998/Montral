import * as React from 'react'
const YoutubeSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 25 25"
        fill="none"
        {...props}
    >
        <rect
            width={20}
            height={18}
            x={2.5}
            y={3.453}
            stroke="#004096"
            strokeWidth={1.5}
            rx={4}
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="m10.947 9.177 4.764 2.382a1 1 0 0 1 0 1.789l-4.764 2.381a1 1 0 0 1-1.447-.894v-4.764a1 1 0 0 1 1.447-.894Z"
        />
    </svg>
)
export default YoutubeSVG
