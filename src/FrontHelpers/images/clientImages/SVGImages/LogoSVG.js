import * as React from 'react'
const LogoSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 29}
        height={height ? height : 32}
        viewBox='0 0 29 32'
        fill="none"
        {...props}
    >
        <path
            fill="#4A3AFF"
            d="M0 13.553C0 6.463 5.747.717 12.835.717v17.73c0 7.09-5.746 12.836-12.835 12.836v-17.73Z"
        />
        <path
            fill="#4CBFFF"
            d="M14.7 7.692a6.975 6.975 0 1 1 13.949 0v.403a6.975 6.975 0 0 1-13.95 0v-.403Z"
        />
        <path
            fill="#A32DFF"
            d="M14.7 23.906a6.975 6.975 0 0 1 13.949 0v.402a6.975 6.975 0 0 1-13.95 0v-.402Z"
        />
    </svg>
)
export default LogoSVG
