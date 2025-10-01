import * as React from 'react'

const AddCircleSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 17 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        // className="whiteColor"
    >
        <path
            d="M4.5 8H12.5"
            // stroke="#004096"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M8.5 12V4"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default AddCircleSVG
