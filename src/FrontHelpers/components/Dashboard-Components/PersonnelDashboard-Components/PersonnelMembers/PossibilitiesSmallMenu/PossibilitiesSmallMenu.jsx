import { useContext } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
 import axios from "axios"
 import { useSearchParams } from 'next/navigation'

const PossibilitiesSmallMenu = ({
    handleSelectedPossibilitiesItem,
    isOpenMenuPossibilities,
    setSelectedPerssonel,
    data,
    handleSelectedPerssonel,
    setIsOpenPopUp,
    handleCloseOptionPopUp,
}) => {
    const {
        isMobile,
        setSelectMenuItem,
        setDefaultSubItem,
        setSelectedItemSide,
        setIsOpen,
        isOpen,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const possibilitiesData = [
        { id: 'edit', title: lng('edit') },
        { id: 'calendar', title: lng('calendar') },
        { id: 'thePersonnelSchedule', title: lng('thePersonnelSchedule') },
        { id: 'downtime', title: lng('downtime') },
        { id: 'forwardedVerifyLink', title: 'لینک احراز هویت' },
    ]
  

    const searchParams = useSearchParams()
const possibilitiesHandler = async (title) => {
    console.log({ title })
const salonID = searchParams.get('salonID')

    handleSelectedPossibilitiesItem(title)
    setSelectedPerssonel(data)
    setIsOpenPopUp(false)

    if (title === 'لینک احراز هویت') {
         console.log("📌 Personnel data:", data)
        try {
            const res = await axios.post(
                `/api/salon/${salonID}/specialists/${data._id}/resendVerification`
            )
            alert("لینک احراز هویت مجدداً ارسال شد ✅")
        } catch (err) {
            console.error("❌ Error resending verification link:", err)
            alert("ارسال مجدد لینک با خطا مواجه شد")
        }
    }

    if (title === lng('edit')) {
        handleSelectedPerssonel(data)
        setSelectMenuItem('personal')
        setIsOpenPopUp(true)
    }
    if (title === lng('thePersonnelSchedule')) {
        setSelectedItemSide('schedule')
        setDefaultSubItem('schedule')
        setIsOpen(false)
    }
    if (title === lng('calendar')) {
        setSelectedItemSide('calendar')
        setDefaultSubItem('calendar')
    }
    if (title === lng('downtime')) handleCloseOptionPopUp()
}

    return (
        <ul
            className={`absolute bg-[#FEFEFE] left-[0px] top-[36px] rounded-[10px] w-[146px] min-h-fit space-y-2 md:space-y-0 md:w-[150px] ${isOpenMenuPossibilities ? '!z-[60]' : '!z-[50]'} p-[10px]`}
        >
            {possibilitiesData.map((item) => (
                <li
                    key={item.id}
                    onClick={() => {
                        possibilitiesHandler(item.title)
                    }}
                    className={`${isMobile ? `text-center text-[12px] h-[28px]` : `h-[32px]`} text-[#575757] hover:bg-[#F0EFFA] rounded-lg px-[6px] py-[4px]`}
                >
                    {item.title}
                </li>
            ))}
        </ul>
    )
}

export default PossibilitiesSmallMenu
