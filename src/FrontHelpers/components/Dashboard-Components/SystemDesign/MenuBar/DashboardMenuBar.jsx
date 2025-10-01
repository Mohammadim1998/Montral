import ArrowLeftBlack from '../../../../images/dashboardImages/ArrowLeftBlack'
import ArrowDashRight from '../../../../images/dashboardImages/ArrowDashRight'
import ArrowLeftNavSVG from '../../../../images/dashboardImages/ArrowLeftNavSVG'
import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const DashboardMenuBar = ({
    handleSelectedItem,
    SelectedItem,
    MenuBarData,
    title,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <ul
            className={`relative z-10 flex min-h-screen items-center flex-col pt-12 ${isMobile ? 'w-full' : `w-[269px] gap-4 border-l-[1px] border-grayMid `}`}
        >
            <div
                className={`font-bold  ${isMobile ? 'text-darkGray flex items-center justify-start h-[70px] text-[14px] text-center border-b-[1px] border-slateLight' : 'text-primary text-[17px] h-[55px]'}`}
            >
                <div className="w-full flex items-center justify-center">
                    {isMobile ? (
                        <div className="cursor-pointer">
                            <ArrowDashRight
                                width="25"
                                height="25"
                                stroke="#001633"
                            />
                        </div>
                    ) : (
                        ''
                    )}
                    <h1 className="w-full text-center">{title}</h1>
                </div>
            </div>
            {MenuBarData?.map((item) => (
                <li
                    key={item.id}
                    onClick={() => handleSelectedItem(item.title)}
                    className={`text-primary w-[90%] mt-1 flex justify-between items-center cursor-pointer gap-[24px] py-[16px] px-[10px] ${isMobile ? 'text-darkGray h-[57px] hover:bg-lightIndigo text-[14px] border-b-[1px] border-slateLight ' : 'text-primary rounded-[10px] text-[10px] lg:text-[16px] hover:bg-primaryLess'}  ${SelectedItem === item.title ? 'bg-primaryLess' : ''}`}
                >
                    <div className='w-full'>
                        <p
                            className={`font-bold ${isMobile ? 'text-darkGray' : 'text-primary '}`}
                        >
                            {item.title}
                        </p>
                        {isMobile ? (
                            <p className="text-darkGray">{item.description}</p>
                        ) : (
                            ''
                        )}
                    </div>
                    {isMobile ? (
                        <ArrowLeftNavSVG
                            width="25"
                            height="25"
                            fill="#222e44"
                        />
                    ) : (
                        ''
                    )}
                </li>
            ))}
            {isMobile ? (
                ''
            ) : (
                <div className="absolute z-[30] bg-white flex justify-center items-center border-[1px] border-grayMid rounded-full w-8 h-8 p-2 top-4 left-[-16px]">
                    <div className="">
                        <ArrowLeftBlack width="25" height="25" />
                    </div>
                </div>
            )}
        </ul>
    )
}

export default DashboardMenuBar
