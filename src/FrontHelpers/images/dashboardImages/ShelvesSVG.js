import * as React from 'react'
const ShelvesSVG = ({ props, width, height }) => (
    <svg
        width={width ? width : 17}
        height={height ? height : 20}
        viewBox="0 0 17 20"
        fill="none"
        {...props}
    >
        <path
            fill="#292D32"
            d="M2.5 0a2 2 0 0 0-2 2v15c0 1.11.89 2 2 2v1h2v-1h8v1h2v-1c1.11 0 2-.89 2-2V2a2 2 0 0 0-2-2h-12Zm0 2h5v15h-5V2Zm7 0h5v15h-5V2Zm-5 6v3h2V8h-2Zm6 0v3h2V8h-2Z"
        />
    </svg>
)
export default ShelvesSVG
