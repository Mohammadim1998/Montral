import * as React from 'react'

const AddCircleSVG = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 61 60"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <rect x="2.33203" y="2" width="56" height="56" rx="28" fill="#582FFF" />
        <rect
            x="2.33203"
            y="2"
            width="56"
            height="56"
            rx="28"
            stroke="white"
            strokeWidth="4"
        />
        <path
            d="M30.332 40C35.832 40 40.332 35.5 40.332 30C40.332 24.5 35.832 20 30.332 20C24.832 20 20.332 24.5 20.332 30C20.332 35.5 24.832 40 30.332 40Z"
            stroke="white"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <g opacity="0.4">
            <path
                d="M26.332 30H34.332"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M30.332 34V26"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    </svg>
)

export default AddCircleSVG
