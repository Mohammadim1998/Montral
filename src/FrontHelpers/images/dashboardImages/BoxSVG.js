import * as React from 'react'
const BoxSVG = (props, width, height) => (
    <svg
        width={width ? width : 26}
        height={height ? height : 29}
        viewBox="0 0 26 29"
        fill="none"
        {...props}
    >
        <path
            fill="#FEC53D"
            fillRule="evenodd"
            d="m.5 10.264 10.75 6.206c.116.067.238.116.361.146v12.038L1.267 22.532A1.562 1.562 0 0 1 .5 21.187V10.264Zm25.002-.165v11.088c0 .552-.292 1.064-.767 1.345l-10.344 6.122V16.51l.075-.04 11.036-6.372Z"
            clipRule="evenodd"
        />
        <path
            fill="#FEC53D"
            fillRule="evenodd"
            d="M.836 7.25a1.56 1.56 0 0 1 .49-.408l10.938-5.826a1.563 1.563 0 0 1 1.469 0L24.67 6.842c.15.08.282.18.395.3l-11.992 6.923a1.394 1.394 0 0 0-.218.155 1.403 1.403 0 0 0-.217-.155L.836 7.25Z"
            clipRule="evenodd"
            opacity={0.499}
        />
    </svg>
)
export default BoxSVG
