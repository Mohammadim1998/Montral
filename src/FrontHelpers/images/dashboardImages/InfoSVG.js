import * as React from 'react'
const InfoSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 19 19"
        fill="none"
        {...props}
    >
        <g clipPath="url(#a)">
            <path
                stroke="#4E4E4E"
                strokeLinecap="round"
                strokeWidth={1.5}
                d="M9.5 13.458v-4.75"
            />
            <circle
                cx={0.792}
                cy={0.792}
                r={0.792}
                fill="#4E4E4E"
                transform="matrix(1 0 0 -1 8.708 7.125)"
            />
            <path
                stroke="#4E4E4E"
                strokeLinecap="round"
                strokeWidth={1.5}
                d="M5.541 2.642a7.917 7.917 0 1 1-2.9 2.9"
            />
        </g>
        <defs>
            <clipPath id="a">
                <path fill="#fff" d="M0 0h19v19H0z" />
            </clipPath>
        </defs>
    </svg>
)
export default InfoSVG
