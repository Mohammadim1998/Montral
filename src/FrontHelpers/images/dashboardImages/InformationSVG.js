import * as React from 'react'

const InformationSVG = (props, width, height, fill, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <rect width="56" height="56" rx="15" fill={fill} fillOpacity="0.5" />
        <path
            d="M36.3335 43H19.6668C13.0002 43 11.3335 41.3333 11.3335 34.6667V21.3333C11.3335 14.6667 13.0002 13 19.6668 13H36.3335C43.0002 13 44.6668 14.6667 44.6668 21.3333V34.6667C44.6668 41.3333 43.0002 43 36.3335 43Z"
            // stroke="#222E44"
            stroke={stroke}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <g opacity="0.4">
            <path
                d="M31.3335 21.333H39.6668"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M33 28H39.6667"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M36.3335 34.667H39.6668"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M22.1675 26.8165C23.8336 26.8165 25.1842 25.4659 25.1842 23.7999C25.1842 22.1338 23.8336 20.7832 22.1675 20.7832C20.5015 20.7832 19.1509 22.1338 19.1509 23.7999C19.1509 25.4659 20.5015 26.8165 22.1675 26.8165Z"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M28.0002 35.216C27.7668 32.7993 25.8502 30.8993 23.4335 30.6826C22.6002 30.5993 21.7502 30.5993 20.9002 30.6826C18.4835 30.916 16.5668 32.7993 16.3335 35.216"
                stroke={stroke}
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    </svg>
)

export default InformationSVG
