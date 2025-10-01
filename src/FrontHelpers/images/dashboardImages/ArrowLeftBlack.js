import * as React from 'react'

const ArrowLeftBlack = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 25 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="svgColor"
    >
        <path
            d="M15.3553 19.9201L8.83531 13.4001C8.06531 12.6301 8.06531 11.3701 8.83531 10.6001L15.3553 4.08008"
            stroke={stroke}
            // stroke="#717171"
            strokeWidth="2"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ArrowLeftBlack
