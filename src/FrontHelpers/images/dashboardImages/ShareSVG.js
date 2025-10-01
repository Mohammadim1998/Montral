import * as React from 'react'
const ShareSVG = (props, width, height) => (
    <svg
        width={width ? width : 32}
        height={height ? height : 32}
        viewBox="0 0 32 32"
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M22.666 29.335H9.333c-3.667 0-6.667-3-6.667-6.667V9.335c0-3.667 3-6.667 6.667-6.667h13.333c3.667 0 6.667 3 6.667 6.667v13.333c0 3.667-3 6.667-6.667 6.667Z"
        />
        <g
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            opacity={0.4}
        >
            <path d="M18.853 12.615 16 9.762l-2.854 2.853M16 18.428V9.762" />
        </g>
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M11.334 22.238h9.333"
            opacity={0.4}
        />
    </svg>
)
export default ShareSVG
