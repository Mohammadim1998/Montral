import * as React from 'react'

const ArrowTopSVG = (props, width, height) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 11 8"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M0.274178 6.80024C0.638178 7.16424 1.22618 7.16424 1.59018 6.80024L5.21151 3.17891L8.83285 6.80024C9.19685 7.16424 9.78485 7.16424 10.1488 6.80024C10.5128 6.43624 10.5128 5.84824 10.1488 5.48424L5.86485 1.20024C5.50085 0.836241 4.91285 0.836241 4.54885 1.20024L0.264845 5.48424C-0.089822 5.83891 -0.089822 6.43624 0.274178 6.80024Z"
            className="fill-mainSlate"
        />
    </svg>
)

export default ArrowTopSVG
