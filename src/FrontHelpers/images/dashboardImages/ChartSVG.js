import * as React from 'react'
const ChartSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            fill="#4AD991"
            d="M2.92 21.074h19.445a1.296 1.296 0 0 1 0 2.592H1.625c-.717 0-1.297-.58-1.297-1.296V1.63a1.296 1.296 0 0 1 2.593 0v19.444Z"
        />
        <path
            fill="#4AD991"
            d="M7.75 15.479a1.296 1.296 0 0 1-1.892-1.773L10.72 8.52a1.296 1.296 0 0 1 1.787-.1l3.836 3.274 5-6.332a1.296 1.296 0 0 1 2.034 1.607l-5.833 7.389c-.456.577-1.3.66-1.86.182l-3.92-3.345L7.75 15.48Z"
            opacity={0.5}
        />
    </svg>
)
export default ChartSVG
