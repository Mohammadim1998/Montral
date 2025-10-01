import * as React from 'react'
const EyebrowServicesSVG = (props, width, height, stroke) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        fill="none"
        {...props}
    >
        <path
            stroke={stroke}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            d="M23.6 27h-5.4v10.9h5.4V27ZM20.9 12v15M18.3 15.5h5.1M17 18.4h7.7M18.8 21.2h4.1M33.1 21.9h-5.3v16h5.3v-16ZM27.8 25.4h5.3"
        />
    </svg>
)
export default EyebrowServicesSVG
