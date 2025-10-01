import * as React from 'react'

const AddSmallSVG = (props, width, height, fill, stroke) => (
    <svg
        width={width}
        height={height}
        stroke={stroke}
        viewBox="0 0 25 25"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12.5 22.5C18 22.5 22.5 18 22.5 12.5C22.5 7 18 2.5 12.5 2.5C7 2.5 2.5 7 2.5 12.5C2.5 18 7 22.5 12.5 22.5Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <g opacity="0.4">
            <path
                d="M8.5 12.5H16.5"
                stroke={stroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M12.5 16.5V8.5"
                stroke={stroke}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    </svg>
)

export default AddSmallSVG
