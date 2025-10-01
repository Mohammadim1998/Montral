import * as React from 'react'
const EyelashServicesSVG = (props, width, height, stroke) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        fill="none"
        {...props}
    >
        <path
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M41.037 15H9v20.5h32.037V15ZM9 30.923h32.037"
        />
        <path
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M21.49 21.674c-.667 1.526-2.097 2.575-3.909 2.575-1.811 0-3.241-1.05-3.909-2.575M17.581 24.344v1.43M19.107 24.058l.763 1.526M16.056 24.058l-.763 1.526M20.919 22.818l.762 1.526M14.244 22.818l-.763 1.526M36.365 21.674c-.667 1.526-2.098 2.575-3.91 2.575-1.81 0-3.24-1.05-3.908-2.575M32.456 24.344v1.43M33.981 24.058l.763 1.526M30.93 24.058l-.667 1.526M35.888 22.818l.668 1.526M29.119 22.818l-.763 1.526"
        />
    </svg>
)
export default EyelashServicesSVG
