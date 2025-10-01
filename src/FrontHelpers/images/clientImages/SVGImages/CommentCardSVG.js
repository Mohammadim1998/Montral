import * as React from 'react'
const CommentCardSVG = ({props, width, height , className}) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 310}
        height={height ? height : 150}
        viewBox="0 0 310 150"
        fill="none"
        {...props}
        className={className}
    >
        <mask id="a" fill="#fff">
            <path
                fillRule="evenodd"
                d="M310 13c0-7.18-5.82-13-13-13H13C5.82 0 0 5.82 0 13v124c0 7.18 5.82 13 13 13h148c7.18 0 13-5.82 13-13v-28c0-7.18 5.82-13 13-13h110c7.18 0 13-5.82 13-13V13Z"
                clipRule="evenodd"
            />
        </mask>
        <path
            fill="#fff"
            fillRule="evenodd"
            d="M310 13c0-7.18-5.82-13-13-13H13C5.82 0 0 5.82 0 13v124c0 7.18 5.82 13 13 13h148c7.18 0 13-5.82 13-13v-28c0-7.18 5.82-13 13-13h110c7.18 0 13-5.82 13-13V13Z"
            clipRule="evenodd"
        />
        <path
            fill="#E8E8E8"
            d="M13 1h284v-2H13v2ZM1 87V13h-2v74h2Zm0 9v-9h-2v9h2Zm0 41V96h-2v41h2Zm160 12H13v2h148v-2Zm12-40v28h2v-28h-2Zm124-14H187v2h110v-2Zm12-82v70h2V13h-2Zm-12 84c7.732 0 14-6.268 14-14h-2c0 6.627-5.373 12-12 12v2ZM-1 137c0 7.732 6.268 14 14 14v-2c-6.627 0-12-5.373-12-12h-2Zm176-28c0-6.627 5.373-12 12-12v-2c-7.732 0-14 6.268-14 14h2ZM297 1c6.627 0 12 5.373 12 12h2c0-7.732-6.268-14-14-14v2ZM161 151c7.732 0 14-6.268 14-14h-2c0 6.627-5.373 12-12 12v2ZM13-1C5.268-1-1 5.268-1 13h2C1 6.373 6.373 1 13 1v-2Z"
            mask="url(#a)"
        />
    </svg>
)
export default CommentCardSVG
