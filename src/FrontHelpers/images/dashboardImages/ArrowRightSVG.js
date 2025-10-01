import * as React from 'react'

const ArrowRightSVG = (props, width, height,fill) => (
    <svg
        width={width}
        height={height}
        fill={fill}
        viewBox="0 0 24 25"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        className="mt-[10px] ml-[10px]"
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M1.01922 0.420928C0.460391 0.979754 0.460391 1.88247 1.01922 2.4413L6.57882 8.0009L1.01922 13.5605C0.460391 14.1193 0.460391 15.0221 1.01922 15.5809C1.57804 16.1397 2.48076 16.1397 3.03959 15.5809L9.61654 9.00393C10.1754 8.4451 10.1754 7.54238 9.61654 6.98355L3.03959 0.406599C2.49509 -0.137898 1.57804 -0.137898 1.01922 0.420928Z"
            className="fill-mainSlate"
        />
    </svg>
)

export default ArrowRightSVG
