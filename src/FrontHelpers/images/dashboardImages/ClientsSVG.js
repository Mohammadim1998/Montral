import * as React from 'react'
const ClientsSVG = (props, width, height) => (
    <svg
        width={width ? width : 28}
        height={height ? height : 20}
        viewBox="0 0 28 20"
        fill="none"
        {...props}
    >
        <path
            fill="#8280FF"
            fillRule="evenodd"
            d="M6.227 4.444a4.444 4.444 0 1 0 8.888 0 4.444 4.444 0 0 0-8.888 0ZM17 9.334a3.333 3.333 0 1 0 6.667 0 3.333 3.333 0 0 0-6.667 0Z"
            clipRule="evenodd"
            opacity={0.588}
        />
        <path
            fill="#8280FF"
            fillRule="evenodd"
            d="M10.653 11.111c-5.246 0-9.55 2.696-9.98 8-.024.288.529.89.807.89h18.355c.835 0 .848-.673.835-.89-.326-5.452-4.697-8-10.017-8Zm9.575 2.223A11.062 11.062 0 0 1 22.448 20h4.283c.602 0 .612-.504.602-.666-.232-4.044-3.321-5.957-7.105-6Z"
            clipRule="evenodd"
        />
    </svg>
)
export default ClientsSVG
