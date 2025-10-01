import { useContext, useState } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import CloseCircle from '../../../../../images/dashboardImages/CloseCircle'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import { useDispatch } from 'react-redux'
import { changeSpecialistWorkStatusAction } from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { toast } from 'react-toastify'

const PopUpChange = ({ handleOpenPopUpChange }) => {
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
    const changePersonnelWorkStatus = async (status, specialistID) => {
        const DATA = {
            specialistID,
            status,
            salonID,
        }
        const res = dispatch(changeSpecialistWorkStatusAction(DATA))
        console.log('response', res)
    }

    const handleArchiveLabel = (e, id) => {
        let reserve =
            e.currentTarget.nextElementSibling.nextElementSibling
                .nextElementSibling
        if (reserve.checked) {
            reserve.checked = false
            changePersonnelWorkStatus('archive', id)
        }
    }
    return (
        <div className="fixed z-[70] top-[25%] left-4 md:left-[20%] md:w-[50%] w-[93%] bg-mainWhite rounded-[20px] p-5">
            <div className="relative flex items-center justify-between">
                <div>
                    <span className="text-[16px] lg:text-[20px] text-darkGray mt-2">
                        {lng('changeTeamMembers')}
                    </span>
                    <p className="leading-[20px] pb-3 font-normal text-[#575757] text-[12px] lg:text-[14px] mt-4 md:mt-2">
                        {lng(
                            'determineWhichTeamMembersCanBeBookedAtThisLocation'
                        )}
                    </p>
                </div>
                <div
                    onClick={handleOpenPopUpChange}
                    className="cursor-pointer scale-150 ml-3 absolute left-2 top-2"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            <div className="flex flex-col my-4">
                <div className="flex gap-2 items-center mb-2">
                    <input
                        checked={
                            ReservationPersonnelData ===
                                finalData[0]?.Specialists && true
                        }
                        type="checkbox"
                        name="allTeamMembers"
                        id="allTeamMembers"
                        className="hidden"
                        onChange={(e) => {
                            selectReservationPersonnelData(e)
                        }}
                    />
                    <label
                        htmlFor="allTeamMembers"
                        className="cursor-pointer flex items-center gap-2 min-w-[213px] text-[12px] md:text-[16px]"
                    >
                        <span className="w-6 h-6 border border-[#BBB] rounded-md"></span>
                        {lng('AllTeamMembers')}
                    </label>
                    {!isMobile && (
                        <div className="w-1/2 hidden lg:flex flex-col justify-between items-center mx-auto">
                            <div className="w-full flex items-center justify-around text-[13px] xl:text-[16px]">
                                <span>{lng('archive')}</span>
                                <span>{lng('active')}</span>
                                <span>{lng('onlineReservePossible')}</span>
                            </div>
                            <div className="w-[85%] border-dashed border-black border-4 scale-y-[20%] relative top-2"></div>
                        </div>
                    )}
                </div>
                <div className="flex h-[180px] overflow-y-auto">
                    <div className="flex flex-col w-full gap-2 my-2">
                        {finalData[0]?.Specialists.map((item) => (
                            <div
                                className="flex items-center w-full gap-1 rounded-lg border border-[#BBB] lg:border-none"
                                key={item._id}
                            >
                                <div className="flex items-center gap-2 lg:border border-[#F6F6F6] rounded-lg p-2 min-w-[130px] s:min-w-[150px] lg:min-w-[213px]">
                                    {item.ProfilePicUrl ? (
                                        <img
                                            className="w-6 h-6 lg:w-9 lg:h-9 rounded-full"
                                            src={item.ProfilePicUrl}
                                            alt=""
                                        />
                                    ) : (
                                        <ImageProfile className="w-6 h-6 lg:w-9 lg:h-9" />
                                    )}
                                    <div className="text-[#292929] text-[11px] md:text-[14px]">
                                        {item.FullName}
                                    </div>
                                </div>
                                <div className="flex w-full lg:w-1/2 justify-end md:justify-around lg:justify-around items-center gap-1 md:gap-0 pl-1 s:pl-2 mx-auto">
                                    <input
                                        type="radio"
                                        name={`status-${item.FullName}`}
                                        id={`archive-${item.FullName}`}
                                        className="hidden"
                                        defaultChecked={
                                            item.workStatus[0] === 'archive'
                                                ? true
                                                : false
                                        }
                                    />
                                    <label
                                        htmlFor={`archive-${item.FullName}`}
                                        className="cursor-pointer flex items-center justify-center"
                                        onClick={(e) => {
                                            handleArchiveLabel(e, item._id)
                                        }}
                                    >
                                        <div
                                            className={`card lg:hidden w-full h-full rounded-md py-2 px-1.5 s:px-2 text-[10px] md:text-[12px] ${ReservationPersonnelData[item.FullName] === 'active' ? 'bg-primary text-white' : 'border border-[#BBB] text-[#B4B4B4]'}`}
                                        >
                                            {lng('archive')}
                                        </div>
                                        <span
                                            className={`hidden lg:block w-6 h-6 border border-[#BBB] rounded-md ${ReservationPersonnelData[item.FullName] === 'active' ? 'selectedPersonnel' : ''}`}
                                        ></span>
                                    </label>
                                    <input
                                        type="radio"
                                        name={`status-${item.FullName}`}
                                        id={`active-${item.FullName}`}
                                        className="hidden"
                                        onChange={(e) => {
                                            if (
                                                e.currentTarget
                                                    .nextElementSibling
                                                    .nextElementSibling.checked
                                            ) {
                                                changePersonnelWorkStatus(
                                                    ['active', 'onlineReserve'],
                                                    item._id
                                                )
                                            } else {
                                                changePersonnelWorkStatus(
                                                    'active',
                                                    item._id
                                                )
                                            }
                                        }}
                                        defaultChecked={
                                            item.workStatus[0] === 'active' ||
                                            item.workStatus[1] === 'active'
                                                ? true
                                                : false
                                        }
                                    />
                                    <label
                                        htmlFor={`active-${item.FullName}`}
                                        className="cursor-pointer flex items-center justify-center  relative lg:left-6 xl:left-8"
                                    >
                                        <div
                                            className={`card lg:hidden w-full h-full rounded-md py-2 px-1.5 s:px-2 text-[10px] md:text-[12px] ${ReservationPersonnelData[item.FullName] === 'active' ? 'bg-primary text-white' : 'border border-[#BBB] text-[#B4B4B4]'}`}
                                        >
                                            {lng('active')}
                                        </div>
                                        <span
                                            className={`hidden lg:block w-6 h-6 border border-[#BBB] rounded-md ${ReservationPersonnelData[item.FullName] === 'active' ? 'selectedPersonnel' : ''}`}
                                        ></span>
                                    </label>

                                    <input
                                        type="checkbox"
                                        id={`reserve-${item.FullName}`}
                                        className="hidden"
                                        onChange={(e) => {
                                            if (
                                                e.currentTarget
                                                    .previousElementSibling
                                                    .previousElementSibling
                                                    .checked
                                            ) {
                                                changePersonnelWorkStatus(
                                                    ['active', 'onlineReserve'],
                                                    item._id
                                                )
                                            } else {
                                                changePersonnelWorkStatus(
                                                    'onlineReserve',
                                                    item._id
                                                )
                                            }
                                        }}
                                        defaultChecked={
                                            item.workStatus[1] === 'onlineReserve' ||
                                            item.workStatus[0] ===
                                                'onlineReserve'
                                                ? true
                                                : false
                                        }
                                    />
                                    <label
                                        htmlFor={`reserve-${item.FullName}`}
                                        className="cursor-pointer flex items-center justify-center"
                                        onClick={(e) => {
                                            e.currentTarget
                                                .previousElementSibling
                                                .previousElementSibling
                                                .previousElementSibling
                                                .previousElementSibling
                                                .previousElementSibling
                                                .checked == true
                                                ? e.preventDefault()
                                                : null
                                        }}
                                    >
                                        <div
                                            className={`card lg:hidden w-full h-full whitespace-nowrap rounded-md py-2 px-1.5 s:px-2 text-[10px] md:text-[12px] ${ReservationPersonnelData[item.FullName] === 'active' ? 'bg-primary text-white' : 'border border-[#BBB] text-[#B4B4B4]'}`}
                                        >
                                            {lng('onlineReservePossible')}
                                        </div>
                                        <span
                                            className={`hidden lg:block w-6 h-6 border border-[#BBB] rounded-md ${ReservationPersonnelData[item.FullName] === 'active' ? 'selectedPersonnel' : ''}`}
                                        ></span>
                                    </label>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <div className="flex justify-center md:justify-end gap-4 items-center mt-10">
                <div
                    className="py-[6px] w-[190px] text-center text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                    onClick={() => {
                        toast.success(lng('theOperationWasSuccessful'))
                        handleOpenPopUpChange()
                    }}
                >
                    {lng('add')}
                </div>
                <div
                    className="py-[6px] w-[190px] text-center text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                    onClick={handleOpenPopUpChange}
                >
                    {lng('determent')}
                </div>
            </div>
        </div>
    )
}

export default PopUpChange
