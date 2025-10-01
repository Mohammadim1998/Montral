import * as React from 'react'

const CloseCircle = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M19.9997 36.6663C29.1663 36.6663 36.6663 29.1663 36.6663 19.9997C36.6663 10.833 29.1663 3.33301 19.9997 3.33301C10.833 3.33301 3.33301 10.833 3.33301 19.9997C3.33301 29.1663 10.833 36.6663 19.9997 36.6663Z"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <g opacity="0.4">
            <path
                d="M15.2832 24.7165L24.7165 15.2832"
                stroke={stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M24.7165 24.7165L15.2832 15.2832"
                stroke={stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    </svg>
)

export default CloseCircle
