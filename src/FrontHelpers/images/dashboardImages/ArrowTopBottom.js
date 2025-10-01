import * as React from 'react'

const ArrowTopBottom = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 17 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            d="M13.7797 10.0334L9.43306 5.68676C8.91973 5.17342 8.07973 5.17342 7.56639 5.68676L3.21973 10.0334"
            stroke="#717171"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M3.22027 21.9666L7.56694 26.3132C8.08027 26.8266 8.92027 26.8266 9.43361 26.3132L13.7803 21.9666"
            stroke="#717171"
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default ArrowTopBottom
