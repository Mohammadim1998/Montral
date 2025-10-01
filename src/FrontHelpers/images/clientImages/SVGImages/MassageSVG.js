import * as React from 'react'
const MassageSVG = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 30}
        height={height ? height : 30}
        viewBox="0 0 30 30"
        fill="none"
        {...props}
    >
        <path
            fill="#242424"
            fillRule="evenodd"
            d="M21.875 1.25h2.5V2.5a1.25 1.25 0 0 1 1.25 1.25v4.375H27.5v1.25H15v-1.25h5.625V3.75a1.25 1.25 0 0 1 1.25-1.25V1.25Zm2.5 2.5v4.375h-2.5V3.75h2.5ZM15 16.25v-1.875H3.75v1.875h-.625a1.875 1.875 0 0 0-1.875 1.875v3.125h2.5v5.625h2.5v1.875H7.5v-1.875H15V21.25h3.858l4.267 4.267v3.233h1.25v-6.875A.624.624 0 0 1 25 21.25h3.75v-3.125a1.875 1.875 0 0 0-1.875-1.875H15ZM2.5 20h1.25v-2.5h-.625a.625.625 0 0 0-.625.625V20Zm11.25-3.125a1.25 1.25 0 0 0-1.25-1.25H6.25A1.25 1.25 0 0 0 5 16.875v8.75h8.75v-8.75ZM15 17.5V20h12.5v-1.875a.624.624 0 0 0-.625-.625H15Zm8.125 6.25-2.5-2.5H22.5a.624.624 0 0 1 .625.625v1.875Z"
            clipRule="evenodd"
        />
    </svg>
)
export default MassageSVG
