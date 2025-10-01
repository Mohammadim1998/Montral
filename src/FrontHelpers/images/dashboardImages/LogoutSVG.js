import * as React from 'react'

const LogoutSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
        className="svgColor"
    >
        <path
            d="M14.8335 12.5999C15.3502 6.5999 18.4335 4.1499 25.1835 4.1499H25.4002C32.8502 4.1499 35.8335 7.13324 35.8335 14.5832V25.4499C35.8335 32.8999 32.8502 35.8832 25.4002 35.8832H25.1835C18.4835 35.8832 15.4002 33.4666 14.8502 27.5666"
            stroke={stroke}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <g opacity="0.4">
            <path
                d="M24.9984 20H6.03174"
                stroke={stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M9.74984 14.4175L4.1665 20.0008L9.74984 25.5841"
                stroke={stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
    </svg>
)

export default LogoutSVG
