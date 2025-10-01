import { useContext, useEffect } from 'react'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { toast } from 'react-toastify'

import { useDispatch } from 'react-redux'
import {
    changeOnSelectingDate,
    getSalonCRM,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'

import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const CustomToast = ({ message }) => (
    <div className="flex items-center gap-3 text-white justify-center font-iranSans">
        <span className="font-bold text-lg">{message}</span>
    </div>
)

const AddButton = ({
    setSelectedTimeStamp,
    handleOpenPopUp,
    isOpenAddButton,
    setIsOpenAddButton,
    setIsOpenAllPersonnel,
    setIsOpenBranches,
    setSelected,
    calendarTimeStamp,
}) => {
    const lng = FrontLang('dashboard')
    const { salonID } = useContext(BusinessDashboard)
    const dispatch = useDispatch()

    useEffect(() => {
        dispatch(getSalonCRM({ salonID }))
    }, [dispatch, salonID])

    const addOptions = [
        { ID: 'newTurn', title: lng('newTurn') },
        { ID: 'canceledAppointment', title: lng('blockingTimeRegistration') },
    ]

    const handleDropdownToggle = () => {
        setIsOpenAddButton((prev) => !prev)
        setIsOpenAllPersonnel(false)
        setIsOpenBranches(false)
    }

    const handleOptionSelect = (title, id) => {
        setSelectedTimeStamp(undefined)
        setSelected(title)
        setIsOpenAddButton(false)
        handleOpenPopUp()
        // dispatch(changeOnSelectingDate(true))

        let toastMessage = ''
        if (id === 'newTurn') {
            toastMessage = 'یک تایم رزرو انتخاب کنید'
        } else if (id === 'canceledAppointment') {
            toastMessage = 'یک تایم مسدودی انتخاب کنید'
        }

        toast(<CustomToast message={toastMessage} />, {
            position: 'top-center',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            style: {
                backgroundColor: '#004096',
                borderRadius: '12px',
                fontSize: '60px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                width: '400px',
            },
            progressStyle: {
                background: '#fff',
            },
        })
    }

    return (
        <div className="relative">
            <button
                onClick={handleDropdownToggle}
                className={`bg-primary text-white flex items-center justify-between w-[120px] h-[48px] px-[8px] ${
                    isOpenAddButton ? 'rounded-t-[20px]' : 'rounded-[20px]'
                }`}
            >
                {lng('add')}
                <ArrowBottomSVG
                    width="15"
                    height="15"
                    stroke="#fff"
                    style={{
                        transform: isOpenAddButton
                            ? 'rotate(180deg)'
                            : 'rotate(0deg)',
                        transition: 'transform 0.3s ease',
                    }}
                />
            </button>

            {isOpenAddButton && (
                <div className="absolute top-[50px] right-0 bg-white shadow-md rounded-b-[20px] w-[120px] z-10 px-[8px]">
                    <ul className="py-2">
                        {addOptions.map((item) => (
                            <li
                                key={item.ID}
                                onClick={() =>
                                    handleOptionSelect(item.title, item.ID)
                                }
                                className="px-1 py-0.5 hover:bg-primaryLess cursor-pointer rounded-[10px]"
                            >
                                {item.title}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    )
}

export default AddButton
