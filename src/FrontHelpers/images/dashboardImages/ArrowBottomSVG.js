import * as React from 'react'

const ArrowBottomSVG = (props, width, height) => (
    <svg
        width={width ?? 12}
        height={height ?? 6}
        viewBox="0 0 12 6"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M11.057 1.25c0 .11-.04.222-.128.31L7.125 5.361a1.598 1.598 0 0 1-2.251 0L1.07 1.56a.44.44 0 0 1 0-.618.44.44 0 0 1 .619 0l3.803 3.803c.28.28.735.28 1.015 0L10.31.941a.44.44 0 0 1 .619 0 .459.459 0 0 1 .128.309Z"
            className="fill-mainSlate"
        />
    </svg>
)

export default ArrowBottomSVG
