import * as React from 'react'
const SvgComponent = (props, width, height) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 19}
        viewBox="0 0 18 19"
        fill="none"
        {...props}
    >
        <path
            fill="#21DDB8"
            d="M9 10.625a2.812 2.812 0 1 1 0-5.624 2.812 2.812 0 0 1 0 5.624Zm0-4.5A1.687 1.687 0 1 0 9 9.5a1.687 1.687 0 0 0 0-3.375Z"
        />
        <path
            fill="#21DDB8"
            d="m9 17.375-4.745-5.596a19.485 19.485 0 0 1-.196-.254 6.131 6.131 0 0 1-1.247-3.713 6.187 6.187 0 0 1 12.376 0 6.131 6.131 0 0 1-1.246 3.711l-.001.002s-.169.222-.194.251L9 17.375Zm-4.043-6.528s.131.173.161.21L9 15.637l3.887-4.585c.025-.03.156-.205.157-.206a5.006 5.006 0 0 0 1.018-3.033 5.063 5.063 0 0 0-10.124 0 5.006 5.006 0 0 0 1.02 3.035Z"
        />
    </svg>
)
export default SvgComponent
