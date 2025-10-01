import * as React from 'react'

const EllipseFillSVG = (props, width, height, fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 12 13"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M12 6.5C12 9.81371 9.31371 12.5 6 12.5C2.68629 12.5 0 9.81371 0 6.5C0 3.18629 2.68629 0.5 6 0.5C9.31371 0.5 12 3.18629 12 6.5ZM1.47757 6.5C1.47757 8.99767 3.50233 11.0224 6 11.0224C8.49767 11.0224 10.5224 8.99767 10.5224 6.5C10.5224 4.00233 8.49767 1.97757 6 1.97757C3.50233 1.97757 1.47757 4.00233 1.47757 6.5Z"
            fill={fill}
        />
        <circle cx="6" cy="6.5" r="3" fill={fill} />
    </svg>
)

export default EllipseFillSVG
