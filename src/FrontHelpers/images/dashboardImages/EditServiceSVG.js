import * as React from 'react'

const EditServiceSVG = ({ props, width, height, fill, stroke }) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 49 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect
            x="0.671875"
            width="48"
            height="48"
            rx="24"
            fill={fill}
            fillOpacity="0.2"
        />
        <g opacity="0.4">
            <path
                d="M24.7324 28.5V23.5"
                stroke={stroke}
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M27.1719 26H22.1719"
                stroke={stroke}
                strokeWidth="1.5"
                strokeMiterlimit="10"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
        <path
            d="M34.6719 23V29C34.6719 33 33.6719 34 29.6719 34H19.6719C15.6719 34 14.6719 33 14.6719 29V19C14.6719 15 15.6719 14 19.6719 14H21.1719C22.6719 14 23.0019 14.44 23.5719 15.2L25.0719 17.2C25.4519 17.7 25.6719 18 26.6719 18H29.6719C33.6719 18 34.6719 19 34.6719 23Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
        />
    </svg>
)

export default EditServiceSVG
