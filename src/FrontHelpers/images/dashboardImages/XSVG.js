import * as React from 'react'
const XSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 13}
        height={height ? height : 14}
        viewBox="0 0 13 14"
        fill="none"
        {...props}
    >
        <path
            fill="#292D32"
            d="M12.776 1.609a.625.625 0 1 0-.884-.884L6.5 6.116 1.11.726a.625.625 0 1 0-.884.883L5.616 7l-5.39 5.392a.625.625 0 0 0 .883.884L6.5 7.884l5.392 5.392a.625.625 0 1 0 .884-.884L7.384 7l5.392-5.391Z"
        />
    </svg>
)
export default XSVG
