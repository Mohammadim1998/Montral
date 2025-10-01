import * as React from 'react'
const CardSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 28}
        height={height ? height : 32}
        viewBox="0 0 28 32"
        fill="none"
        {...props}
    >
        <path
            fill="#004096"
            fillOpacity={0.2}
            d="M26.571 0H6v6.857C6 18.218 15.21 27.43 26.571 27.43V0Z"
        />
        <path
            fill="#004096"
            d="M22 4.57H1.427v6.857C1.428 22.79 10.638 32 21.999 32V4.57Z"
        />
    </svg>
)
export default CardSVG
