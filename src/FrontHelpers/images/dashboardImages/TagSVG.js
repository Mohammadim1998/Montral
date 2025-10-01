import * as React from 'react'
const TagSVG = (props, width, height) => (
    <svg
        width={width ? width : 24}
        height={height ? height : 24}
        viewBox="0 0 24 24"
        fill="none"
        {...props}
    >
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M16.137 4.728c-1.546-1.545-2.318-2.318-3.321-2.605-1.003-.288-2.068-.042-4.197.45l-1.228.283c-1.792.413-2.688.62-3.302 1.233-.613.614-.82 1.51-1.233 3.302l-.284 1.228c-.491 2.13-.737 3.194-.45 4.197.288 1.003 1.061 1.775 2.606 3.32l1.83 1.83C9.248 20.657 10.592 22 12.262 22c1.671 0 3.015-1.345 5.704-4.034C20.657 15.277 22 13.933 22 12.262c0-1.342-.868-2.474-2.604-4.262"
        />
        <path
            stroke="#5D38DE"
            strokeLinecap="round"
            strokeWidth={1.5}
            d="M8.61 10.879a2 2 0 1 0-2-2M11.54 18.5l1-1m5.978-5.98-3.52 3.522"
        />
    </svg>
)
export default TagSVG
