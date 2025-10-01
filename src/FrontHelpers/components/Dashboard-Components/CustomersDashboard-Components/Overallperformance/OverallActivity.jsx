import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const OverallActivity = ({ selectedItemToShow }) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <div className="w-full min-h-full px-3 py-4">
            <h1 className="text-[20px] mt-2">{selectedItemToShow}</h1>
            <div
                className={`h-full w-full flex
                ${!isMobile ? 'flex flex-row flex-wrap justify-center gap-x-8' : 'flex-col justify-between'}
                `}
            >
                <div
                    className={`border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex pb-4 justify-between p-4 mt-8
                    ${!isMobile ? ' w-[160px]' : 'w-full'}
                    `}
                >
                    <p>پرداخت های مشتری</p>
                    <div
                        className={`w-full flex 
                        ${!isMobile ? 'w-[111px] p-1 bg-[#5D38DE33] rounded-[8px] justify-center items-center' : 'justify-end'}
                        `}
                    >
                        <p>0 تومان</p>
                    </div>
                </div>
                <div
                    className={`border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex pb-4 justify-between p-4 mt-8
                    ${!isMobile ? ' w-[160px]' : 'w-full'}
                    `}
                >
                    <p>رزروهای مشتری</p>
                    <div
                        className={`w-full flex 
                        ${!isMobile ? 'w-[111px] p-1 bg-[#5D38DE33] rounded-[8px] justify-center items-center' : 'justify-end'}
                        `}
                    >
                        <p>0 رزرو</p>
                    </div>
                </div>
                <div
                    className={`border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex pb-4 justify-between p-4 mt-8
                    ${!isMobile ? ' w-[160px]' : 'w-full'}
                    `}
                >
                    <p>گیفت کارت های مشتری</p>
                    <div
                        className={`w-full flex 
                        ${!isMobile ? 'w-[111px] p-1 bg-[#5D38DE33] rounded-[8px] justify-center items-center' : 'justify-end'}
                        `}
                    >
                        <p>0 گیفت</p>
                    </div>
                </div>
                <div
                    className={`border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-4 flex pb-4 justify-between p-4 mt-8
                    ${!isMobile ? ' w-[160px]' : 'w-full'}
                    `}
                >
                    <p>امتیاز مشتری</p>
                    <div
                        className={`w-full flex 
                        ${!isMobile ? 'w-[111px] p-1 bg-[#5D38DE33] rounded-[8px] justify-center items-center' : 'justify-end'}
                        `}
                    >
                        <p>0 امتیاز</p>
                    </div>
                </div>
                <div
                    className={`w-full border-[1px] text-[14px] border-[#B1C9E9] flex-col rounded-[10px] gap-2 flex pb-4 justify-between p-4 mt-8
                    ${!isMobile ? '' : ''}
                    `}
                >
                    <p>کنسل شده های مشتری</p>
                    <div
                        className={`w-full flex 
                        ${!isMobile ? 'w-[111px] p-1 bg-[#5D38DE33] rounded-[8px] justify-center items-center' : 'justify-end'}
                        `}
                    >
                        <p>0 کنسلی</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default OverallActivity
