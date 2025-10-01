import * as React from 'react'
const CopySVG = (props, width, height) => (
    <svg
        width={width ? width : 34}
        height={height ? height : 34}
        viewBox="0 0 34 34"
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M25 19.24v4.8c0 6.4-2.56 8.96-8.96 8.96H9.96C3.56 33 1 30.44 1 24.04v-6.08C1 11.56 3.56 9 9.96 9h4.8"
            opacity={0.4}
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M25 19.24h-5.12c-3.84 0-5.12-1.28-5.12-5.12V9L25 19.24Z"
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M9 5.8C9 3.144 11.144 1 13.8 1h9.6M33 10.602v9.904a4.5 4.5 0 0 1-4.496 4.496"
            opacity={0.4}
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M33 10.6h-4.8c-3.6 0-4.8-1.2-4.8-4.8V1l9.6 9.6Z"
        />
    </svg>
)
export default CopySVG
