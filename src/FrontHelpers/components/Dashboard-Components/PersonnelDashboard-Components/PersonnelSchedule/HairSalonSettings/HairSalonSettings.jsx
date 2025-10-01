import { useContext, useEffect } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonLeaveAction } from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

const HairSalonSettings = () => {

    const { salonID } = useContext(BusinessDashboard)
    const myState = useSelector((state) => state.SalonUserPanelReducer.Salons[0])
    const dispatch = useDispatch()


    useEffect(() => {
        const Data = { salonID }
        dispatch(getSalonLeaveAction(Data))
    }, [])


    const lng = FrontLang('dashboard')
    return (
        <div className="w-full h-full bg-slateGray fixed z-50">
            <div className="w-[1050px] mx-20 flex justify-between items-center mt-20">
                <p className="text-darkGrayLess">
                    {lng('SettingsClosureOfTheBarberShop')}
                </p>
                <button className="bg-primary text-mainWhite p-2 w-[180px] h-[40px] rounded-[20px]">
                    {lng('newClosingDate')}
                </button>
            </div>
            <div className="bg-lightIndigo w-[1050px] h-[80px] flex flex-col justify-center p-3 rounded-[10px] mx-20 mt-10">
                <p className="text-darkGray text-[14px]">
                    {lng('hairSalonClosingPeriod')}
                </p>
                <p className="text-darkGrayLess text-[12px]">
                    {lng('determineHowLongYourBusinessWillBeClosed')}
                </p>
            </div>
            <div className="bg-transparent border-[1px] border-darkGray w-[1050px]  flex flex-col gap-4 justify-center p-3 rounded-[10px] mx-20 mt-10">
                {
                    myState?.Leaves.map((item) => (
                        <div key={item._id}>
                            <div className='flex items-center gap-[3px] font-bold'>

                                <p className="text-darkGray text-[14px]">
                                    {new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: "short" }).format(item.startTime)}
                                </p>
                                <span>-</span>
                                <p className="text-darkGray text-[14px]">
                                    {new Intl.DateTimeFormat('fa-IR', { year: 'numeric', month: '2-digit', day: '2-digit', weekday: "short" }).format(item.endTime)}
                                </p>
                            </div>
                            <div className='flex items-center gap-[3px] font-medium'>
                                <p className="text-darkGrayLess text-[12px]">
                                    {lng('branchs')}:
                                </p>
                                <p className='text-darkGrayLess text-[12px]'>
                                    همه  شعبه ها
                                </p>
                            </div>
                            <div className='flex items-center gap-[3px] font-medium'>
                                <p className='text-darkGrayLess text-[12px]'>
                                    {lng('description')}:
                                </p>
                                <p className='text-darkGrayLess text-[12px]'>
                                    {item.description}
                                </p>
                            </div>
                        </div>
                    )
                    )
                }
            </div>
        </div>
    )
}

export default HairSalonSettings
