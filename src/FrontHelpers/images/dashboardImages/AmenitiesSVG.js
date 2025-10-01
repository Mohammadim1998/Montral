import * as React from 'react'
const AmenitiesSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 20}
        height={height ? height : 18}
        viewBox="0 0 20 18"
        fill="none"
        {...props}
    >
        <path
            fill="#292D32"
            d="M6.5 0C3.19 0 .64 2.69.5 6v12h9v-7.54c1.1.99 2.5 1.54 4 1.54 3.31 0 6-2.69 6-6s-2.69-6-6-6h-7Zm0 2h2.54C8.05 3.1 7.5 4.5 7.5 6v3h-1v1h1v6h-5v-6h1V9h-1V6c0-2.21 1.79-4 4-4Zm7 0c2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4 1.79-4 4-4Zm0 2.25c-.97 0-1.75.78-1.75 1.75s.78 1.75 1.75 1.75 1.75-.78 1.75-1.75-.78-1.75-1.75-1.75ZM4.5 9v1h1V9h-1Z"
        />
    </svg>
)
export default AmenitiesSVG
