import * as React from 'react'
const CloseSVg = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={props.width ? props.width : 40}
        height={props.width ? props.width : 40}
        fill="none"
        {...props}
    >
        <rect
            width={3.726}
            height={29.809}
            fill="#292D32"
            rx={1.863}
            transform="scale(.98775 1.0121) rotate(-45 18.194 -4.569)"
        />
        <rect
            width={3.726}
            height={29.809}
            fill="#292D32"
            rx={1.863}
            transform="scale(.98775 1.0121) rotate(45 3.792 39.516)"
        />
    </svg>
)
export default CloseSVg
