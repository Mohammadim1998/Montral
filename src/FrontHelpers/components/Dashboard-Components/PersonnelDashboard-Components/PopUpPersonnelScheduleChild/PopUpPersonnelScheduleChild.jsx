import { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'
import { useDispatch } from 'react-redux'
import { addSalonLeaveAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import { toast } from 'react-toastify'

const PopUpPersonnelScheduleChild = ({ handleClosePopUp }) => {
    const {
        salonID,
        isMobile,
        finalData,
        salonBranchState,
        setSelectedItemSide,
        setDefaultSubItem,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [startTime, setStartTime] = useState(new Date().getTime())
    const [endTime, setEndTime] = useState(new Date().getTime())
    const [description, setDescription] = useState('')
    const [branches, setBranches] = useState(finalData[0].Branches)
    const dispatch = useDispatch()
    const Data = {
        salonID,
        body: {
            startTime,
            endTime,
            description,
            branches,
        },
    }
    const handleBranches = (branch) => {
        if (branch == 'AllBranches') setBranches(finalData[0].Branches)
        else setBranches([{ branchID: branch }])
    }

    const sendSalonLeaveHandler = () => {
        dispatch(addSalonLeaveAction(Data))
        handleClosePopUp()
        setSelectedItemSide('salonLeave')
        setDefaultSubItem('salonLeave')
        toast.success(lng('scheduleUpdated'))
    }

    return (
        <div className="w-full p-5 flex flex-col gap-4 overflow-y-scroll h-[400px]">
            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                <div>
                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                        {lng('TheStartDateOfTheHoliday')}
                    </h3>
                    <MultiDatePicker
                        setTime={setStartTime}
                        onlyInput
                        withBorder
                        withCalendar
                        addPersonnel
                        inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none"
                    />
                </div>
                <div>
                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                        {lng('TheEndDateOfTheHoliday')}
                    </h3>
                    <MultiDatePicker
                        setTime={setEndTime}
                        onlyInput
                        withBorder
                        withCalendar
                        addPersonnel
                        inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none"
                    />
                </div>
            </div>
            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full">
                <div>
                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                        {lng('description')}
                    </h3>
                    <textarea
                        className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[120px] p-3 text-graySlate placeholder:text-[#808080] resize-none rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-[2px]'}`}
                        type="text"
                        placeholder="....."
                        name="description"
                        onChange={(e) => setDescription(e.target.value)}
                        value={description}
                    />
                </div>
            </div>
            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                <div>
                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                        {lng('branch')}
                    </h3>
                    <select
                        className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                        name="branch"
                        id="branch"
                        onChange={(e) => handleBranches(e.target.value)}
                    >
                        <option value={'AllBranches'}>
                            {lng('AllBranches')}
                        </option>
                        <option value={finalData[0]?._id}>
                            {finalData[0]?.name}
                        </option>
                        {salonBranchState?.map((branch, index) => (
                            <option key={index} value={branch._id}>
                                {finalData[0]?.name + (index + 1)}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="flex justify-between items-center mt-8 gap-2">
                    <div
                        className="py-2 w-[50%] max-w-[150px] text-center text-[16px] bg-[#004096] text-white rounded-xl cursor-pointer"
                        onClick={sendSalonLeaveHandler}
                    >
                        {lng('add')}
                    </div>
                    <div
                        className="py-2 w-[50%] max-w-[150px] text-center text-[16px] border border-[#004096] text-[#004096] rounded-xl cursor-pointer"
                        onClick={handleClosePopUp}
                    >
                        {lng('determent')}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PopUpPersonnelScheduleChild
