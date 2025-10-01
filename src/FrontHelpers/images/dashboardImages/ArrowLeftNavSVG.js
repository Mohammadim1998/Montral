import * as React from 'react'

const ArrowLeftNavSVG = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 24 25"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        className="mt-[10px] ml-[12px]"
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M9.61652 0.420928C10.1754 0.979754 10.1754 1.88247 9.61652 2.4413L4.05692 8.0009L9.61652 13.5605C10.1754 14.1193 10.1754 15.0221 9.61652 15.5809C9.0577 16.1397 8.15498 16.1397 7.59615 15.5809L1.0192 9.00393C0.460373 8.4451 0.460373 7.54238 1.0192 6.98355L7.59615 0.406599C8.14065 -0.137898 9.0577 -0.137898 9.61652 0.420928Z"
            className={`${fill ? fill : 'fill-mainSlate'}`}
        />
    </svg>
)

export default ArrowLeftNavSVG
