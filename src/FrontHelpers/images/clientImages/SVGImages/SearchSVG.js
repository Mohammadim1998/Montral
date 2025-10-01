import * as React from 'react'
const SearchSVG = ({ props, width, height }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width={width ? width : 18}
        height={height ? height : 18}
        viewBox="0 0 18 18"
        fill="none"
        {...props}
    >
        <path
      fill="#242424"
      d="M7.001 3.602a.563.563 0 0 0-.176-1.111 4.312 4.312 0 0 0-3.584 3.584.562.562 0 1 0 1.11.176 3.187 3.187 0 0 1 2.65-2.65Z"
    />
    <path
      fill="#242424"
      fillRule="evenodd"
      d="M8.25.188a7.313 7.313 0 1 0 0 14.625 7.313 7.313 0 0 0 0-14.626ZM2.062 7.5a6.188 6.188 0 1 1 12.376 0 6.188 6.188 0 0 1-12.376 0Z"
      clipRule="evenodd"
    />
    <path
      fill="#242424"
      d="M14.648 13.102a.563.563 0 0 0-.796.796l3 3a.563.563 0 0 0 .796-.796l-3-3Z"
    />
    </svg>
)
export default SearchSVG
