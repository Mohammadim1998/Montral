import * as React from 'react'
const UploadDocumentSVG = (props, width, height) => (
    <svg
        width={width ? width : 40}
        height={height ? height : 41}
        viewBox="0 0 40 41"
        fill="none"
        {...props}
    >
        <g
            stroke="#292D32"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            opacity={0.4}
        >
            <path d="M15 28.583v-10l-3.333 3.333M15 18.583l3.333 3.333" />
        </g>
        <path
            stroke="#292D32"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M36.666 16.916v8.334c0 8.333-3.333 11.666-11.666 11.666H15c-8.334 0-11.667-3.333-11.667-11.666v-10C3.333 6.916 6.666 3.583 15 3.583h8.333"
        />
        <path
            stroke="#292D32"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M36.666 16.916H30c-5 0-6.667-1.666-6.667-6.666V3.583l13.333 13.333Z"
        />
    </svg>
)
export default UploadDocumentSVG
