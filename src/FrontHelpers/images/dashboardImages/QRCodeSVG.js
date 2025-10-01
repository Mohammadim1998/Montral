import * as React from 'react'
const QRCodeSVG = (props, width, height) => (
    <svg
        width={width ? width : 32}
        height={height ? height : 32}
        viewBox="0 0 32 32"
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M29.333 11.028V5.641c0-2.12-.853-2.973-2.973-2.973h-5.387c-2.12 0-2.973.853-2.973 2.973v5.387c0 2.12.853 2.973 2.973 2.973h5.387c2.12 0 2.973-.853 2.973-2.973ZM14 11.361V5.308c0-1.88-.854-2.64-2.974-2.64H5.639c-2.12 0-2.973.76-2.973 2.64v6.04c0 1.893.853 2.64 2.973 2.64h5.387c2.12.013 2.973-.747 2.973-2.627ZM14 26.36v-5.387c0-2.12-.854-2.973-2.974-2.973H5.639c-2.12 0-2.973.853-2.973 2.973v5.387c0 2.12.853 2.973 2.973 2.973h5.387c2.12 0 2.973-.853 2.973-2.973Z"
        />
        <path
            stroke="#004096"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M20 20.668h8M20 26h8"
            opacity={0.4}
        />
    </svg>
)
export default QRCodeSVG
