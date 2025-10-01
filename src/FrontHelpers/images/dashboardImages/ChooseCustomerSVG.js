import * as React from 'react'
const ChooseCustomerSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <circle cx={11} cy={6} r={4} stroke="#fff" strokeWidth={1.5} />
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="m17 10.3 1.333 1.2L21 8.5"
        />
        <path
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M18.997 18c.003-.164.003-.331.003-.5 0-2.485-3.582-4.5-8-4.5s-8 2.015-8 4.5S3 22 11 22c2.231 0 3.84-.157 5-.437"
        />
    </svg>
)
export default ChooseCustomerSVG
