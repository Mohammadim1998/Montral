import * as React from 'react'
const AddLocationSVG = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.width ? props.width : 89}
        height={props.width ? props.width : 89}
        fill="none"
        {...props}
    >
        <g
            stroke="#9DA0A4"
            strokeLinecap="round"
            strokeWidth={2.5}
            opacity={0.4}
        >
            <path d="M34.417 40.833h20.166M44.5 50.917V30.75" />
        </g>
        <path
            stroke="#9DA0A4"
            strokeWidth={2.5}
            d="M13.773 31.63C20.997-.123 68.04-.087 75.227 31.667c4.216 18.626-7.37 34.393-17.527 44.146-7.37 7.114-19.03 7.114-26.437 0-10.12-9.753-21.706-25.556-17.49-44.183Z"
        />
    </svg>
)
export default AddLocationSVG
