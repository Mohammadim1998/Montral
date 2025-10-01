import * as React from 'react'
const SvgComponent = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={41}
        height={41}
        fill="none"
        {...props}
    >
        <rect
            width={40}
            height={40}
            x={0.5}
            y={0.59}
            fill="#5D38DE"
            fillOpacity={0.2}
            rx={20}
        />
        <path
            stroke="#222E44"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M19.5 10.59h-2c-5 0-7 2-7 7v6c0 5 2 7 7 7h6c5 0 7-2 7-7v-2"
            opacity={0.4}
        />
        <path
            stroke="#222E44"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="m24.54 11.61-7.88 7.88c-.3.3-.6.89-.66 1.32l-.43 3.01c-.16 1.09.61 1.85 1.7 1.7l3.01-.43c.42-.06 1.01-.36 1.32-.66l7.88-7.88c1.36-1.36 2-2.94 0-4.94-2-2-3.58-1.36-4.94 0Z"
        />
        <path
            stroke="#222E44"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeMiterlimit={10}
            strokeWidth={1.5}
            d="M23.41 12.74a7.144 7.144 0 0 0 4.94 4.94"
            opacity={0.4}
        />
    </svg>
)
export default SvgComponent
