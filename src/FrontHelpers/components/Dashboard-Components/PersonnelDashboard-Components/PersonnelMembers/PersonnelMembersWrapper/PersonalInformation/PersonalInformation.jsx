import React, { useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import EditFrameSVG from '../../../../../../images/dashboardImages/EditFrameSVG'
//CONVERT DATE
import ShopSVG from '../../../../../../images/dashboardImages/ShopSVG'
import moment from 'moment-jalaali'
import FullScreenPopUp from '../../../../../Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../../../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'

const PersonalInformation = ({ selectedPerssonel, handleOpenPopUp }) => {
    const [EditPersonnelDataForm, setEditPersonnelDataForm] = useState({
        FullName: selectedPerssonel.FullName,
        Email: selectedPerssonel.Email,
        PhoneNumber: selectedPerssonel.PhoneNumber,
        CalenderColor: selectedPerssonel.CalendarColor,
        JobTitle: selectedPerssonel.JobTitle,
        StartTime: selectedPerssonel.StartTime,
        EndTime: selectedPerssonel.EndTime,
    })
    const [isEdit, setIsEdit] = useState(false)
    moment.loadPersian({ usePersianDigits: false })

    //CONVERT DATE FROM STAMP TO SHAMSI
    const startTimeJalali = moment(
        Math.floor(EditPersonnelDataForm.StartTime)
    ).format('jD jMMMM')

    // const endTimeJalali = moment(Math.floor(EditPersonnelDataForm.EndTime)).format(
    //     'jD jMMMM'
    // )

    const handleEditPage = () => {
        setIsEdit((prev) => !prev)
    }

    const lng = FrontLang('dashboard')
    const inputClassName =
        'w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] my-1 text-[10px] text-lightGray px-2'
    return (
        <>
            <div className="min-w-full h-screen flex flex-col">
                <div className="flex justify-center md:justify-end my-6 md:my-0 text-[14px] p-4">
                    <div
                        className="bg-[#E0EDFF] text-[#292D32] w-[101px] h-[36px] flex gap-2 rounded-lg justify-center items-center cursor-pointer"
                        onClick={handleEditPage}
                    >
                        <EditFrameSVG
                            width="18"
                            height="18"
                            className="[&>*]:stroke-primary"
                        />
                        <span>{lng('edit')}</span>
                    </div>
                </div>

                <form className='overflow-y-auto p-4 pb-16'>
                    <label>{lng('fullName')}</label>
                    <input
                        disabled
                        type="text"
                        name="FullName"
                        className={inputClassName}
                        value={EditPersonnelDataForm.FullName}
                    />
                    <label>{lng('phoneNumber')}</label>
                    <input
                        disabled
                        type="text"
                        name="PhoneNumber"
                        className={inputClassName}
                        value={EditPersonnelDataForm.PhoneNumber}
                    />
                    <label>{lng('service')}</label>
                    <input
                        disabled
                        type="text"
                        name="service"
                        className={inputClassName}
                        value={EditPersonnelDataForm.JobTitle}
                    />
                    <label>{lng('email')}</label>
                    <input
                        disabled
                        type="text"
                        name="Email"
                        className={inputClassName}
                        value={EditPersonnelDataForm.Email}
                    />
                    <div className="my-2">
                        <span>{lng('calendarColor')}</span>
                        <div className="flex items-center gap-2 w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] my-1 text-[10px] text-lightGray px-2">
                            <div
                                className={`bg-[${EditPersonnelDataForm.CalenderColor}] rounded-full w-[20px] h-[20px]`}
                            ></div>
                        </div>
                    </div>
                    <div className="border-primary border-[1px] rounded-[10px] p-3 flex items-center my-2 gap-5">
                        <ShopSVG width="40" height="40" stroke="#004096" />
                        <p className="flex flex-col">
                            <span className="font-medium text-[#292929] text-[16px]">
                                {lng('branch')}
                            </span>
                            <span className="text-[#575757] text-[14px]">
                                {lng('address')}
                            </span>
                        </p>
                    </div>

                    <div className="my-2">
                        <span className="text-[12px]">{lng('employDate')}</span>
                        <div className="flex items-center gap-2 w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] my-1 text-[10px] text-lightGray px-2">
                            <span>{lng('from')}</span>
                            <span>{startTimeJalali}</span>
                            <span>{lng('to')}</span>
                            <span>{lng('now')}</span>
                            {/* <span>{endTimeJalali}</span> */}
                        </div>
                    </div>
                </form>
            </div>
            {isEdit ? (
                <FullScreenPopUp>
                    <PopUpNewMembershipWrapper
                        selectedPerssonel={selectedPerssonel}
                        title={lng('profileEdit')}
                        isEditPersonnel
                        handleOpenPopUp={handleOpenPopUp}
                        handleClosePopUp={handleOpenPopUp}
                    />
                </FullScreenPopUp>
            ) : null}
        </>
    )
}

export default PersonalInformation
