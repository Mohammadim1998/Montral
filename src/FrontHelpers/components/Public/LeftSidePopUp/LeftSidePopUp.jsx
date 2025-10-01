import { useContext, useEffect } from 'react'
import ReactDOM from 'react-dom'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'

const LeftSidePopUp = ({ handleOpenPopUp, children }) => {
    const { isMobile } = useContext(BusinessDashboard)
    useEffect(() => {
        document.body.style.overflow = 'hidden'

        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [])
    return ReactDOM.createPortal(
        <>
            <div
                onClick={(e) => {
                    handleOpenPopUp()
                }}
                className="fixed top-0 left-0 w-full h-full bg-black bg-opacity-50 !z-[60] cursor-pointer"
            ></div>

            <div
                className={`fixed top-0 left-0 !z-[70] h-svh md:h-screen overflow-y-auto ${
                    isMobile
                        ? 'w-full '
                        : 'w-1/2 shadow-neumorphism rounded-br-[20px] rounded-tr-[20px]'
                } bg-[#FCFCFC]`}
            >
                <div className="min-h-full">{children}</div>
            </div>
        </>,
        document.body
    )
}

export default LeftSidePopUp
