import * as React from 'react'
const SvgComponent = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={25}
        height={25}
        fill="none"
        {...props}
    >
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M9.25 11.252h7"
            opacity={0.4}
        />
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M7.75 19.182h4l4.45 2.96a.997.997 0 0 0 1.55-.83v-2.13c3 0 5-2 5-5v-6c0-3-2-5-5-5h-10c-3 0-5 2-5 5v6c0 3 2 5 5 5Z"
        />
    </svg>
)
export default SvgComponent
