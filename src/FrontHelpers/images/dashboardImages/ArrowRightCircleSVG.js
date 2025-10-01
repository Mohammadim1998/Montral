import * as React from 'react'

const ArrowRightCircleSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 42 43"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <g filter="url(#filter0_d_570_10680)">
            <path
                d="M21.0002 36.6663C30.2049 36.6663 37.6668 29.2044 37.6668 19.9997C37.6668 10.7949 30.2049 3.33301 21.0002 3.33301C11.7954 3.33301 4.3335 10.7949 4.3335 19.9997C4.3335 29.2044 11.7954 36.6663 21.0002 36.6663Z"
                stroke={stroke}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <g opacity="0.54">
                <path
                    d="M15.1665 20H25.1665"
                    stroke={stroke}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
                <path
                    d="M21.833 25L26.833 20L21.833 15"
                    stroke={stroke}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </g>
        </g>
        <defs>
            <filter
                id="filter0_d_570_10680"
                x="-2"
                y="-1"
                width="46"
                height="46"
                filterUnits="userSpaceOnUse"
                colorInterpolationFilters="sRGB"
            >
                <feFlood floodOpacity="0" result="BackgroundImageFix" />
                <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                />
                <feOffset dy="2" />
                <feGaussianBlur stdDeviation="1.5" />
                <feComposite in2="hardAlpha" operator="out" />
                <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 0.296562 0 0 0 0 0.282431 0 0 0 0 0.345833 0 0 0 1 0"
                />
                <feBlend
                    mode="normal"
                    in2="BackgroundImageFix"
                    result="effect1_dropShadow_570_10680"
                />
                <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="effect1_dropShadow_570_10680"
                    result="shape"
                />
            </filter>
        </defs>
    </svg>
)

export default ArrowRightCircleSVG
