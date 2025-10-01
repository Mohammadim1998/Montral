import React, { useContext, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import CloseCircle from '@src/FrontHelpers/images/dashboardImages/CloseCircle'
import { toast } from 'react-toastify'

const FilterBranchPopUp = ({ filterBranchHandler, pageTitle, onApply }) => {
    const lng = FrontLang('dashboard')
    const { isMobile, finalData } = useContext(BusinessDashboard)

    const [selectedCategory, setSelectedCategory] = useState('all')
    const [selectedService, setSelectedService] = useState('all')
    const [selectedPersonnel, setSelectedPersonnel] = useState('all')
    // const [selectedBranch, setSelectedBranch] = useState('all')

    const uniqueCategories = [
        ...new Set(
            finalData[0]?.Services?.map((service) => service.category.name) ||
                []
        ),
    ]
    const filteredServices =
        selectedCategory === 'all'
            ? finalData[0]?.Services?.map((service) => service.name) || []
            : finalData[0]?.Services?.filter(
                  (service) => service.category.name === selectedCategory
              ).map((service) => service.name) || []
    const uniquePersonnel = [
        ...new Set(finalData[0]?.Specialists?.map((sp) => sp.FullName) || []),
    ]

    const handleApply = () => {
        onApply({
            category: selectedCategory,
            service: selectedService,
            personnel: selectedPersonnel,
            // branch: selectedBranch,
        })
        // filterBranchHandler()
    }

    const handleCancel = () => {
        setSelectedCategory('all')
        setSelectedService('all')
        setSelectedPersonnel('all')
        // setSelectedBranch('all')
        filterBranchHandler()
    }

    return (
        <div
            className={`fixed z-[70] bg-mainWhite rounded-[20px] ${
                isMobile
                    ? `w-[90%] left-[5%] ${
                          pageTitle === lng('GeneralReservationsReport') ||
                          pageTitle === lng('ReservationList') ||
                          pageTitle === lng('CancelledReports') ||
                          pageTitle === lng('StaffWorkingHours') ||
                          pageTitle === lng('PersonnelSalaryDetails') ||
                          pageTitle === lng('PersonnelPerformanceEvaluation')
                              ? 'top-[4%]'
                              : 'top-[10%]'
                      }`
                    : `w-[70%] left-[10%] ${
                          pageTitle === lng('GeneralReservationsReport') ||
                          pageTitle === lng('ReservationList') ||
                          pageTitle === lng('CancelledReports') ||
                          pageTitle === lng('StaffWorkingHours') ||
                          pageTitle === lng('PersonnelSalaryDetails') ||
                          pageTitle === lng('PersonnelPerformanceEvaluation')
                              ? 'top-[15%]'
                              : 'top-[25%]'
                      }`
            }`}
        >
            <div className="flex items-center justify-between p-7 border-b border-darkGrayLighter">
                <p className="text-[24px] font-semibold text-[#292D32]">
                    {lng('filter')}
                </p>
                <div
                    onClick={filterBranchHandler}
                    className="cursor-pointer scale-150"
                >
                    <CloseCircle width="20" height="20" stroke="#292D32" />
                </div>
            </div>
            <div
                className={`w-full space-y-5 ${isMobile ? 'p-5' : 'py-6 px-9'}`}
            >
                {pageTitle === lng('TotalCustomerList') ? (
                    <>
                        <div className="space-y-2">
                            <p className="text-[#292D32] text-[16px] font-medium">
                                {lng('customerCategory')}
                            </p>
                            <select
                                className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                    isMobile
                                        ? 'border-[1px] text-[12px]'
                                        : 'border-[2px]'
                                }`}
                            >
                                <option value="all">
                                    {lng('allCustomers')}
                                </option>
                                <option value="all">
                                    {lng('bitifoCustomers')}
                                </option>
                                <option value="all">
                                    {lng('salonCustomers')}
                                </option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[#292D32] text-[16px] font-medium">
                                {lng('location')}
                            </p>
                            <select
                                className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                    isMobile
                                        ? 'border-[1px] text-[12px]'
                                        : 'border-[2px]'
                                }`}
                            >
                                <option value="all">
                                    {lng('allLocations')}
                                </option>
                            </select>
                        </div>
                    </>
                ) : (
                    <>
                        {pageTitle === lng('StaffWorkingHours') ||
                        pageTitle === lng('StaffLeaveHours') ||
                        pageTitle === lng('PersonnelSalaryDetails') ||
                        pageTitle === lng('PersonnelPerformanceEvaluation') ? (
                            <>
                                <div className="space-y-2">
                                    <p className="text-[#292D32] text-[16px] font-medium">
                                        {lng('memberspersonnel')}
                                    </p>
                                    <select
                                        value={selectedPersonnel}
                                        onChange={(e) =>
                                            setSelectedPersonnel(e.target.value)
                                        }
                                        className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                            isMobile
                                                ? 'border-[1px] text-[12px]'
                                                : 'border-[2px]'
                                        }`}
                                    >
                                        <option value="all">
                                            {lng('allpersonnel')}
                                        </option>
                                        {uniquePersonnel.map((person, i) => (
                                            <option key={i} value={person}>
                                                {person}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-[#292D32] text-[16px] font-medium">
                                        {lng('branch')}
                                    </p>
                                    <select
                                        className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                            isMobile
                                                ? 'border-[1px] text-[12px]'
                                                : 'border-[2px]'
                                        }`}
                                    >
                                        <option value="all">
                                            {lng('allBranches')}
                                        </option>
                                    </select>
                                </div>
                            </>
                        ) : (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('location')}
                                </p>
                                <select
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('allLocations')}
                                    </option>
                                </select>
                            </div>
                        )}
                        {pageTitle === lng('StaffLeaveHours') ||
                        pageTitle === lng('StaffWorkingHours') ||
                        pageTitle === lng('PersonnelSalaryDetails') ||
                        pageTitle ===
                            lng('PersonnelPerformanceEvaluation') ? null : (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('Personnel')}
                                </p>
                                <select
                                    value={selectedPersonnel}
                                    onChange={(e) =>
                                        setSelectedPersonnel(e.target.value)
                                    }
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('AllPersonnel')}
                                    </option>
                                    {uniquePersonnel.map((person, i) => (
                                        <option key={i} value={person}>
                                            {person}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        )}
                        {pageTitle === lng('GeneralReservationsReport') ||
                        pageTitle === lng('ReservationList') ||
                        pageTitle === lng('CancelledReports') ||
                        pageTitle === lng('StaffWorkingHours') ||
                        pageTitle === lng('PersonnelSalaryDetails') ||
                        pageTitle === lng('PersonnelPerformanceEvaluation') ? (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('ServiceCategory')}
                                </p>
                                <select
                                    value={selectedCategory}
                                    onChange={(e) => {
                                        setSelectedCategory(e.target.value)
                                        setSelectedService('all')
                                    }}
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('allCategories')}
                                    </option>
                                    {uniqueCategories.map((cat, i) => (
                                        <option key={i} value={cat}>
                                            {cat}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        ) : null}
                        {pageTitle !== lng('StaffLeaveHours') ? (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('service')}
                                </p>
                                <select
                                    value={selectedService}
                                    onChange={(e) =>
                                        setSelectedService(e.target.value)
                                    }
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('allServices')}
                                    </option>
                                    {filteredServices.map((srv, i) => (
                                        <option key={i} value={srv}>
                                            {srv}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        ) : null}
                        {pageTitle === lng('GeneralReservationsReport') ||
                        pageTitle === lng('ReservationList') ? (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('salesChannel')}
                                </p>
                                <select
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('allChannels')}
                                    </option>
                                </select>
                            </div>
                        ) : null}
                        {pageTitle === lng('CancelledReports') ? (
                            <div className="space-y-2">
                                <p className="text-[#292D32] text-[16px] font-medium">
                                    {lng('reason')}
                                </p>
                                <select
                                    className={`border-[#E2E2E2] bg-mainWhite text-right w-full mx-auto h-12 px-3 text-[#575757] rounded-lg ${
                                        isMobile
                                            ? 'border-[1px] text-[12px]'
                                            : 'border-[2px]'
                                    }`}
                                >
                                    <option value="all">
                                        {lng('allReasons')}
                                    </option>
                                </select>
                            </div>
                        ) : null}
                    </>
                )}
                <div className="flex justify-center gap-4 mt-6 px-2">
                    <button
                        className="w-[100px] border border-[#E7E7E7] text-[#575757] rounded-3xl px-6 py-2 text-[14px]"
                        onClick={handleCancel}
                    >
                        {lng('cancellation')}
                    </button>
                    <button
                        className="w-[100px] bg-primary text-white rounded-[20px] px-6 py-2 text-[14px]"
                        onClick={() => {
                            handleApply()
                        }}
                    >
                        {lng('filter')}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default FilterBranchPopUp
