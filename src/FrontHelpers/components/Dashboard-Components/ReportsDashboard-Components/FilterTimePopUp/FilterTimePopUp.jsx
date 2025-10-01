import React, { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import CloseCircle from '@src/FrontHelpers/images/dashboardImages/CloseCircle'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import MultiDatePicker from '../../../Public/TimePicker/MultiDatePicker/MultiDatePicker'

const FilterTimePopUp = ({
    filterTimeHandler,
    setSelected,
    setTimeRange,
    filterTypeTime,
    setFilterTypeTime,
    startTime,
    setStartTime,
    endTime,
    setEndTime,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
    const [tempSelected, setTempSelected] = useState(lng('daily'))

    return (
        <div
            className={`fixed z-[70] bg-mainWhite rounded-[20px] ${
                isMobile
                    ? 'w-[90%] top-[10%] left-[5%]'
                    : 'w-[70%] top-[30%] left-[10%]'
            }`}
        >
            <div className="flex items-center justify-between p-8 border-b border-darkGrayLighter">
                <p className="text-[24px] text-[#222E44]">
                    {lng('filterTime')}
                </p>
                <div
                    onClick={filterTimeHandler}
                    className="cursor-pointer scale-150"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>

            <div
                className={`w-full space-y-5 ${isMobile ? 'p-4' : 'py-5 px-9'}`}
            >
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="space-y-2 col-span-4">
                        <p className="text-[#292D32] text-[16px] font-medium">
                            {lng('filterType')}
                        </p>
                        <select
                            className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                isMobile
                                    ? 'border-[1px] text-[12px]'
                                    : 'border-[2px]'
                            }`}
                            value={filterTypeTime}
                            onChange={(e) => setFilterTypeTime(e.target.value)}
                        >
                            <option value={lng('timeSet')}>
                                {lng('timeSet')}
                            </option>
                            <option value={lng('timeRange')}>
                                {lng('timeRange')}
                            </option>
                        </select>
                    </div>
                    {filterTypeTime === lng('timeSet') ? (
                        <div className="space-y-2 col-span-4">
                            <p className="text-[#292D32] text-[16px] font-medium">
                                {lng('timeRange')}
                            </p>
                            <select
                                className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                    isMobile
                                        ? 'border-[1px] text-[12px]'
                                        : 'border-[2px]'
                                }`}
                                onChange={(e) => {
                                    setTimeRange({
                                        startTime: null,
                                        endTime: null,
                                    })
                                    setTempSelected(
                                        e.target.value || lng('daily')
                                    )
                                }}
                            >
                                <option value={lng('daily')}>
                                    {lng('daily')}
                                </option>
                                <option value={lng('weekly')}>
                                    {lng('weekly')}
                                </option>
                                <option value={lng('monthly')}>
                                    {lng('monthly')}
                                </option>
                                <option value={lng('seasonly')}>
                                    {lng('seasonly')}
                                </option>
                                <option value={lng('yearly')}>
                                    {lng('yearly')}
                                </option>
                            </select>
                        </div>
                    ) : (
                        <div className="col-span-4 flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                            <div>
                                <h3 className="mb-2 text-[16px] text-[#292D32]">
                                    {lng('start')}
                                </h3>
                                <MultiDatePicker
                                    isSel={Math.floor(startTime)}
                                    setTime={setStartTime}
                                    onlyInput
                                    withBorder
                                    withCalendar
                                    addPersonnel
                                    inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-[42px]"
                                />
                            </div>
                            <div>
                                <h3 className="mb-2 text-[16px] text-[#292D32]">
                                    {lng('end')}
                                </h3>
                                <MultiDatePicker
                                    isSel={Math.floor(endTime)}
                                    setTime={setEndTime}
                                    onlyInput
                                    withBorder
                                    withCalendar
                                    addPersonnel
                                    inputClass="pr-3 text-graySlate placeholder:text-[#808080] rounded-lg !border-none !h-[42px]"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex justify-center gap-4 mt-6 py-6 border-t border-darkGrayLighter">
                <button
                    className="w-[100px] border border-[#E7E7E7] text-[#575757] rounded-3xl px-6 py-2 text-[14px]"
                    onClick={filterTimeHandler}
                >
                    {lng('cancellation')}
                </button>
                <button
                    className="w-[100px] bg-primary text-white rounded-[20px] px-6 py-2 text-[14px]"
                    onClick={() => {
                        if (filterTypeTime === lng('timeRange')) {
                            setTimeRange({
                                startTime: startTime,
                                endTime: endTime,
                            })
                            setSelected('')
                        } else {
                            setSelected(tempSelected)
                        }
                        filterTimeHandler()
                    }}
                >
                    {lng('filter')}
                </button>
            </div>
        </div>
    )
}

export default FilterTimePopUp
