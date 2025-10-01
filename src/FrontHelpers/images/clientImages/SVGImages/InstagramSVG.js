import * as React from 'react'
const InstagramSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox='0 0 22 22'
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M1.5 11c0-4.478 0-6.718 1.391-8.11C4.282 1.5 6.521 1.5 11 1.5c4.478 0 6.718 0 8.109 1.39C20.5 4.283 20.5 6.52 20.5 11c0 4.478 0 6.718-1.391 8.109-1.391 1.39-3.63 1.39-8.109 1.39-4.478 0-6.718 0-8.109-1.39C1.5 17.718 1.5 15.479 1.5 10.999Z"
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M16.508 5.5h-.01M15.5 11a4.5 4.5 0 1 1-9 0 4.5 4.5 0 0 1 9 0Z"
        />
    </svg>
)
export default InstagramSVG
