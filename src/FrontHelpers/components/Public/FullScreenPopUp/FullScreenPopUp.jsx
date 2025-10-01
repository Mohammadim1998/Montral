import './FullScreenPopUp.css'

const FullScreenPopUp = ({
    children,
    className
}) => {
    return (
        <div className={`fixed z-[90] top-0 left-0 h-full w-full bg-secondary ${className}`}>
            {children}
        </div>
    )
}

export default FullScreenPopUp
