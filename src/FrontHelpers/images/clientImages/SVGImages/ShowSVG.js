import * as React from 'react'
const ShowSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 28}
        height={height ? height : 14}
        viewBox="0 0 28 14"
        fill="none"
        {...props}
    >
        <path
            fill="#004096"
            fillRule="evenodd"
            d="M.442 5.894a1.607 1.607 0 0 0 0 2.212C2.255 10.08 6.544 14 12 14c5.456 0 9.745-3.92 11.558-5.894a1.607 1.607 0 0 0 0-2.212C21.745 3.92 17.456 0 12 0 6.544 0 2.255 3.92.442 5.894ZM12 2C7.683 2 4.046 5.058 2.206 7c1.84 1.942 5.477 5 9.794 5s7.954-3.058 9.794-5C19.954 5.058 16.317 2 12 2Z"
            clipRule="evenodd"
        />
        <path
            fill="#004096"
            fillOpacity={0.5}
            fillRule="evenodd"
            d="M9 7a3 3 0 1 0 6 0 3 3 0 0 0-6 0Zm2 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0Z"
            clipRule="evenodd"
        />
    </svg>
)
export default ShowSVG
