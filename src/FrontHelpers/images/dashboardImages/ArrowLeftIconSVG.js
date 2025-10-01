import * as React from 'react'

const ArrowLeftIconSVG = (props, width, height,fill) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 24 25"
        fill="none"
        {...props}
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d="M14.9998 21.1695C14.8098 21.1695 14.6198 21.0995 14.4698 20.9495L7.94979 14.4295C6.88979 13.3695 6.88979 11.6295 7.94979 10.5695L14.4698 4.04953C14.7598 3.75953 15.2398 3.75953 15.5298 4.04953C15.8198 4.33953 15.8198 4.81953 15.5298 5.10953L9.00979 11.6295C8.52979 12.1095 8.52979 12.8895 9.00979 13.3695L15.5298 19.8895C15.8198 20.1795 15.8198 20.6595 15.5298 20.9495C15.3798 21.0895 15.1898 21.1695 14.9998 21.1695Z"
            fill={fill}
        />
    </svg>
)

export default ArrowLeftIconSVG
