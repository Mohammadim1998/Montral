import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import WarningSVG from '../../../../../../images/dashboardImages/WarningSVG'
import GrowthSVG from '../../../../../../images/dashboardImages/GrowthSVG'
import moment from 'moment-jalaali'
import 'moment/locale/fa'

moment.loadPersian({ dialect: 'persian-modern', usePersianDigits: false })

const Sale = ({ selected }) => {
    const lng = FrontLang('dashboard')

    let day = moment().format('jD')
    let month = moment().format('jMMMM')
    return (
        <>
            <div className="border-[1px] border-darkGrayLess rounded-[10px] p-3 w-full h-[140px] mt-4">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-[14px]">{lng('sale')}</p>
                </div>
            </div>
            {selected === 'روزانه' && (
                <div className="text-[12px] w-full my-1 flex justify-evenly items-center h-[36px] bg-[#F6F6F6] rounded-[5px]">
                    <p>{day + " " + month}</p>
                    <p>{lng('time')}</p>
                </div>
            )}
            {selected === 'هفتگی' && (
                <div className="flex w-full gap-7 text-[11px] mt-2 justify-evenly items-center  h-[36px] bg-[#F6F6F6] rounded-[5px]">
                    <div className="flex justify-between gap-5">
                        <p className="text-[12px] my-1 flex justify-center">
                            {Math.floor(day) + 1 + month}
                        </p>
                        <p className="text-[12px] my-1 flex justify-center">
                            {Math.floor(day) + 2 + month}
                        </p>
                        <p className="text-[12px] my-1 flex justify-center">
                            {Math.floor(day) + 3 + month}
                        </p>
                        <p className="text-[12px] my-1 flex justify-center">
                            {Math.floor(day) + 4 + month}
                        </p>
                    </div>
                    <p>{lng('time')}</p>
                </div>
            )}
            <div className="bg-[#F6F6F6] rounded-[10px] p-4 mt-2">
                <div className="flex flex-col lg:flex-row justify-between items-center">
                    <p className="text-[20px] text-[#292929] mb-2 lg:mb-0">
                        {lng('sale')}
                    </p>
                    <div className="flex items-center gap-2">
                        <span>0 {lng('Toman')}</span>
                        <WarningSVG width="24" height="24" fill="#4F51E1" />
                    </div>
                </div>
                <div className="flex md:flex-col min-[870px]:flex-row justify-between items-center mt-2">
                    <div className="flex justify-between items-center gap-1">
                        <GrowthSVG width="24" height="24" fill="#4F51E1" />
                        <span className="text-[#01A939] text-[14px]">
                            0% {lng('increase')}
                        </span>
                    </div>
                    <span className="hidden text-[14px] text-[#575757] md:block lg:hidden my-2">
                        {lng('comparedToPreviousPeriod')}
                    </span>
                </div>
                <div className="flex items-center justify-between md:justify-center lg:justify-between mt-2 text-[14px]">
                    <span className="text-[#575757] md:hidden lg:block">
                        {lng('comparedToPreviousPeriod')}
                    </span>
                    <span className="text-primary font-normal cursor-pointer">
                        {lng('fullViewOfTheDashboard')}
                    </span>
                </div>
            </div>
        </>
    )
}

export default Sale
