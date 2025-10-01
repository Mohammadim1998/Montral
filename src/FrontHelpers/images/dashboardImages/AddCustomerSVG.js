import * as React from 'react'

const AddCustomerSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 56 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <g opacity="0.4">
            <path
                d="M43.1668 45.5H33.8335"
                // stroke="#2E2B2B"
                stroke="#2E2B2B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
            <path
                d="M38.5 50.1663V40.833"
                stroke="#2E2B2B"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </g>
        <path
            opacity="0.4"
            d="M28.3736 25.3637C28.1402 25.3403 27.8602 25.3403 27.6036 25.3637C22.0502 25.177 17.6402 20.627 17.6402 15.027C17.6169 9.31033 22.2602 4.66699 27.9769 4.66699C33.6936 4.66699 38.3369 9.31033 38.3369 15.027C38.3369 20.627 33.9036 25.177 28.3736 25.3637Z"
            stroke="#2E2B2B"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M27.9768 50.8896C23.7301 50.8896 19.5068 49.8163 16.2868 47.6696C10.6401 43.8896 10.6401 37.7296 16.2868 33.9729C22.7034 29.6796 33.2268 29.6796 39.6434 33.9729"
            stroke="#004096"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default AddCustomerSVG
