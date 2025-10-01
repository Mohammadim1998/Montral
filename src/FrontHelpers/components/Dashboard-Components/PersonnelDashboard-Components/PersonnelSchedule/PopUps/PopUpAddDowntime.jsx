import { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import { useDispatch } from 'react-redux'
import { changeSpecialistWorkStatusAction } from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { toast } from 'react-toastify'

const PopUpAddDowntime = ({ handleOpenPopUpChange }) => {
    const { finalData, isMobile, salonID } = useContext(BusinessDashboard)
    const [ReservationPersonnelData, setReservationPersonnelData] = useState([])

    const arrayAreEqual = (arr1, arr2) => {
        if (arr1.length !== arr2.length) return false
        for (let i = 0; i < arr1.length; i++) {
            if (arr1[i] !== arr2[i]) return false
        }
        return true
    }

    const selectReservationPersonnelData = (e, data) => {
        const { name, value } = e.target

        if (
            arrayAreEqual(ReservationPersonnelData, finalData[0]?.Specialists)
        ) {
            setReservationPersonnelData([])
        } else if (name === 'allTeamMembers') {
            setReservationPersonnelData(finalData[0]?.Specialists)
        } else if (!ReservationPersonnelData.includes(data)) {
            setReservationPersonnelData([...ReservationPersonnelData, data])
        } else if (ReservationPersonnelData.includes(data)) {
            setReservationPersonnelData(
                ReservationPersonnelData.filter((item) => item._id !== data._id)
            )
        }
    }
    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()

    return (
        <div className="fixed z-[72] top-[25%] left-4 md:left-[20%] md:w-[50%] w-[93%] bg-mainWhite rounded-[20px]">
            <div className="relative flex items-center justify-between p-5 mt-2">
                <span className="text-[16px] lg:text-[20px] text-darkGray">
                    {lng("vacationTime")}
                </span>
                <div
                    onClick={handleOpenPopUpChange}
                    className="cursor-pointer scale-150 ml-3 absolute left-4 top-6"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            <div className="w-full h-[1px] bg-lighterGray"></div>
            <div className="flex flex-col my-4 p-5"></div>
            <div className="flex justify-center gap-4 items-center mt-10 p-5">
                <div
                    className="py-2 w-[100px] text-center text-[14px] border border-[#E7E7E7] rounded-full cursor-pointer"
                    onClick={handleOpenPopUpChange}
                >
                    {lng('determent')}
                </div>
                <div
                    className="py-2 w-[100px] text-center text-[14px] bg-[#004096] text-white rounded-full cursor-pointer"
                    onClick={() => {
                        toast.success(lng('theOperationWasSuccessful'))
                        handleOpenPopUpChange()
                    }}
                >
                    {lng('add')}
                </div>
            </div>
        </div>
    )
}

export default PopUpAddDowntime
