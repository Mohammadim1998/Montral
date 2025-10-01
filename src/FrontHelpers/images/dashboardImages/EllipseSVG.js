import * as React from 'react'

const EllipseSVG = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 12 13"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 6.5C12 9.81371 9.31371 12.5 6 12.5C2.68629 12.5 0 9.81371 0 6.5C0 3.18629 2.68629 0.5 6 0.5C9.31371 0.5 12 3.18629 12 6.5ZM1.82917 6.5C1.82917 8.80348 3.69652 10.6708 6 10.6708C8.30348 10.6708 10.1708 8.80348 10.1708 6.5C10.1708 4.19652 8.30348 2.32917 6 2.32917C3.69652 2.32917 1.82917 4.19652 1.82917 6.5Z"
            fill="#D9D9D9"
        />
    </svg>
)

export default EllipseSVG
