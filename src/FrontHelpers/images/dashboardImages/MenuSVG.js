import * as React from 'react'

const MenuSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        stroke={stroke}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M4 9.33301H28"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
        />
        <path
            opacity="0.34"
            d="M4 16H28"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
        />
        <path
            d="M4 22.667H28"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
        />
    </svg>
)

export default MenuSVG
