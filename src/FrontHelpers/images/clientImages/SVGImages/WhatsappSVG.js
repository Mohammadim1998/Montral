import * as React from 'react'
const WhatsappSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width}
        height={height}
        viewBox="0 0 25 25"
        fill="none"
        {...props}
    >
        <path
            stroke="#004096"
            strokeLinecap="square"
            strokeLinejoin="round"
            strokeWidth={1.5}
            d="M12.5 22.453c5.523 0 10-4.477 10-10s-4.477-10-10-10-10 4.477-10 10c0 1.512.335 2.945.936 4.23l-.713 4.395a1 1 0 0 0 1.152 1.146l4.355-.726a9.962 9.962 0 0 0 4.27.955Z"
        />
        <path
            fill="#004096"
            d="M16.5 15.564v-.436c0-.542-.33-1.03-.833-1.23l-.466-.187a1.08 1.08 0 0 0-1.368.52s-1.11-.222-2-1.111c-.889-.89-1.11-2-1.11-2a1.08 1.08 0 0 0 .519-1.367l-.187-.467a1.325 1.325 0 0 0-1.23-.833H9.39a.889.889 0 0 0-.889.889 7.111 7.111 0 0 0 7.111 7.111c.491 0 .889-.398.889-.889Z"
        />
    </svg>
)
export default WhatsappSVG
