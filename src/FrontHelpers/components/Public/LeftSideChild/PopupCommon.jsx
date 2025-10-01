import { useContext, useState } from 'react'
import CloseCircle from '../../../images/dashboardImages/CloseCircle'
import ArrowDashRight from '../../../images/dashboardImages/ArrowDashRight'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'

const PopupCommon = ({ data, handleOpenBell, orders }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const [selectedItem, setSelectedItem] = useState(data[0])

    return (
        <div className="p-5">
            {/* Header Section */}
            <div
                className={`flex items-center justify-between ${isMobile ? '' : 'h-12'} p-2 relative`}
            >
                {isMobile && (
                    <button
                        className="text-primary text-[14px]"
                        onClick={() => setSelectedItem(data[0])}
                    >
                        <ArrowDashRight
                            width="24"
                            height="24"
                            stroke="#222E44"
                        />
                    </button>
                )}
                {!isMobile && (
                    <p className="text-center text-[16px] font-bold absolute left-1/2 transform -translate-x-1/2">
                        {selectedItem.title}
                    </p>
                )}
                <div
                    onClick={handleOpenBell}
                    className={`cursor-pointer ${!isMobile ? 'absolute left-4' : ''}`}
                >
                    <CloseCircle
                        width={isMobile ? '24' : '35'}
                        height={isMobile ? '24' : '35'}
                        stroke={isMobile ? '#222E44' : '#004096'}
                    />
                </div>
            </div>
            {!isMobile && (
                <div className="w-[85%] mt-1 mx-auto h-[1px] bg-[#2E2B2B1A]"></div>
            )}
            {isMobile && (
                <p className="text-[14px] font-semibold text-[#222E44] my-3">
                    اطلاع رسانی
                </p>
            )}

            {/* Content Layout */}
            {isMobile ? (
                // Mobile Layout
                <div className="pt-2">
                    <div className="flex justify-evenly overflow-x-auto gap-3 py-2">
                        {data.map((item, index) => (
                            <div
                                key={index}
                                className="flex flex-col items-center cursor-pointer w-[80px]"
                                onClick={() => setSelectedItem(item)}
                            >
                                <div
                                    className={`w-[40px] h-[40px] md:w-[56px] md:h-[56px] flex items-center justify-center p-[8px] rounded-[10px] md:rounded-[15px] ${
                                        selectedItem.title === item.title
                                            ? 'bg-primary'
                                            : 'bg-blue-200'
                                    }`}
                                >
                                    {item.icon(
                                        selectedItem.title === item.title
                                    )}
                                </div>
                                <div className="mt-2 text-center text-[11px] md:text-[12px]">
                                    {item.title}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="border-t border-gray-300 my-3"></div>
                    <div className="text-[16px] text-[#222E44] mb-3">
                        {selectedItem.title}
                    </div>
                    <div className="mt-4">{selectedItem.component}</div>
                </div>
            ) : (
                // Desktop Layout
                <div>
                    <div className="flex gap-5 pt-2 max-h-[calc(100vh-100px)]">
                        <div className="min-h-full w-[60%]">
                            {selectedItem.component}
                        </div>
                        <div className="bg-[#2E2B2B1A] w-[1px] h-[calc(100vh-_90px)]"></div>
                        <div className="min-h-full w-[30%] p-5">
                            <ul className="text-[#222E44] text-[14px]">
                                {data.map((item, index) => (
                                    <li
                                        key={index}
                                        className="cursor-pointer my-4"
                                        onClick={() => setSelectedItem(item)}
                                    >
                                        <div
                                            className={`w-[56px] h-[56px] flex items-center justify-center p-[8px] rounded-[15px] mx-auto ${
                                                selectedItem.title ===
                                                item.title
                                                    ? 'bg-primary'
                                                    : 'bg-blue-200'
                                            }`}
                                        >
                                            {item.icon(
                                                selectedItem.title ===
                                                    item.title
                                            )}
                                        </div>
                                        <div className="mt-2 mx-auto text-center">
                                            {item.title}
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

export default PopupCommon
