import * as React from 'react'
const CustomerReportSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M9 16c.85.63 1.885 1 3 1s2.15-.37 3-1"
        />
        <path
            fill="#5D38DE"
            d="M16 10.5c0 .828-.448 1.5-1 1.5s-1-.672-1-1.5.448-1.5 1-1.5 1 .672 1 1.5Z"
        />
        <ellipse cx={9} cy={10.5} fill="#5D38DE" rx={1} ry={1.5} />
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M7 3.338A9.954 9.954 0 0 1 12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12c0-1.821.487-3.53 1.338-5"
        />
    </svg>
)
export default CustomerReportSVG
