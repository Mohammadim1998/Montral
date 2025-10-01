import * as React from 'react'

const LineArrowRight = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 25 25"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M14.9299 6.43005L20.9999 12.5001L14.9299 18.5701"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M4 12.5H20.83"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default LineArrowRight
