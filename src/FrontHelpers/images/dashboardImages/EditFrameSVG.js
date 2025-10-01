import * as React from 'react'

const EditFrameSVG = (props, width, height, stroke) => (
    <svg
        width={width}
        height={height}
        viewBox="0 0 25 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        {...props}
    >
        <path
            opacity="0.4"
            d="M11.3359 2H9.33594C4.33594 2 2.33594 4 2.33594 9V15C2.33594 20 4.33594 22 9.33594 22H15.3359C20.3359 22 22.3359 20 22.3359 15V13"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d="M16.3758 3.01976L8.49582 10.8998C8.19582 11.1998 7.89582 11.7898 7.83582 12.2198L7.40582 15.2298C7.24582 16.3198 8.01582 17.0798 9.10582 16.9298L12.1158 16.4998C12.5358 16.4398 13.1258 16.1398 13.4358 15.8398L21.3158 7.95976C22.6758 6.59976 23.3158 5.01976 21.3158 3.01976C19.3158 1.01976 17.7358 1.65976 16.3758 3.01976Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            opacity="0.4"
            d="M15.2458 4.1499C15.9158 6.5399 17.7859 8.4099 20.1859 9.0899"
            stroke={stroke}
            strokeWidth="1.5"
            strokeMiterlimit="10"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
)

export default EditFrameSVG
