import { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'

export default function SimpleTooltip({
    children,
    text = 'Tooltip',
    position = 'top', // top | right | bottom | left
    bgColor = 'bg-black',
    textColor = 'text-white',
    rounded = 'rounded-md',
    padding = 'px-2 py-1',
    arrowColor = 'black',
    trigger = 'click', // "hover" | "click"
    delay = 100,
    className = '',
}) {
    const [visible, setVisible] = useState(false)
    const [coords, setCoords] = useState({ top: 0, left: 0 })
    const triggerRef = useRef(null)
    const tooltipRef = useRef(null)
    let timeout

    const showTooltip = () => {
        timeout = setTimeout(() => setVisible(true), delay)
    }

    const hideTooltip = () => {
        clearTimeout(timeout)
        setVisible(false)
    }

    useEffect(() => {
        if (visible && triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect()
            let top = 0,
                left = 0

            switch (position) {
                case 'top':
                    top = rect.top - 8
                    left = rect.left + rect.width / 2
                    break
                case 'bottom':
                    top = rect.bottom + 8
                    left = rect.left + rect.width / 2
                    break
                case 'left':
                    top = rect.top + rect.height / 2
                    left = rect.left - 8
                    break
                case 'right':
                    top = rect.top + rect.height / 2
                    left = rect.right + 8
                    break
                default:
                    break
            }
            setCoords({ top, left })
        }
    }, [visible, position])
    // for closing when clicked outside the tooltip
    useEffect(() => {
        if (trigger !== 'click' || !visible) return
        function handleClickOutside(e) {
            if (
                tooltipRef.current &&
                !tooltipRef.current.contains(e.target) &&
                triggerRef.current &&
                !triggerRef.current.contains(e.target)
            ) {
                setVisible(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [visible, trigger])
    const triggerProps =
        trigger === 'hover'
            ? {
                  onMouseEnter: () => showTooltip(),
                  onMouseLeave: () => hideTooltip(),
              }
            : {
                  onClick: () => setVisible((prev) => !prev),
              }

    return (
        <>
            <span ref={triggerRef} className="inline-block" {...triggerProps}>
                {children}
            </span>

            {visible &&
                createPortal(
                    <div
                        ref={tooltipRef}
                        className={`${bgColor} ${textColor} ${rounded} ${padding} text-sm shadow-lg ${className}`}
                        style={{
                            position: 'fixed',
                            top: coords.top,
                            left: coords.left,
                            transform: 'translate(-50%, -100%)', // for top
                            zIndex: 9999,
                        }}
                    >
                        {text}
                        {/* triangle*/}
                        <div
                            className="absolute w-0 h-0 border-8 border-transparent"
                            style={{
                                top: '100%',
                                left: '50%',
                                transform: 'translateX(-50%)',
                                borderTopColor: arrowColor,
                            }}
                        />
                    </div>,
                    document.body
                )}
        </>
    )
}
