import * as React from 'react'
const AddSVG = (props, width, height) => (
    <svg
        width={width ? width : 15}
        height={height ? height : 14}
        viewBox="0 0 15 14"
        fill="none"
        {...props}
    >
        <path
            stroke="#000"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M1.5 7h12M7.5 13V1"
        />
    </svg>
)
export default AddSVG
