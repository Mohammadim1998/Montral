import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import RouteSVG from '../../../../images/dashboardImages/RouteSVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import CalendarMinSVG from '../../../../images/dashboardImages/CalendarMinSVG'
import moment from 'moment-jalaali'
import OutPut from './OutPut'
import * as XLSX from 'xlsx'

const PersonnelPage = ({
    pageTitle,
    handleDropdownToggle,
    isOpenAddButton,
    selected,
    setSelected,
    filterTimeHandler,
    backBtnHandler,
    personnel,
    customers,
    timeRange,
    filterByTimeRange,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
    const [isworkingHours, setIsWorkingHours] = useState(false)
    const [isLeaveHours, setIsLeaveHours] = useState(false)
    const [isSalaryDetails, setIsSalaryDetails] = useState(false)
    const [isPerformance, setIsPerformance] = useState(false)

    const exportToExcel = () => {
        try {
            const dataSource =
                isSalaryDetails ||
                isPerformance ||
                isworkingHours ||
                isLeaveHours
                    ? personnel
                    : customers
            if (!dataSource || !Array.isArray(dataSource)) {
                alert('هیچ داده‌ای برای دانلود وجود ندارد!')
                return
            }

            const data = dataSource.map((item) => {
                if (isSalaryDetails) {
                    return {
                        [lng('PersonnelName')]: item.personnelName,
                        [lng('branch')]: item.branch,
                        [lng('DateWord')]: moment(
                            item.date,
                            'YYYY/MM/DD'
                        ).format('jYYYY/jMM/jDD'),
                        [lng('totalWorkingHours')]: item.totalWorkingHours,
                        [lng('salary')]: item.salary,
                        [lng('reservesCounts')]: item.reserves,
                        [lng('numberOfCustomer')]: item.numberOfCustomer,
                        [lng('commissions')]: item.commission,
                        [lng('reward')]: item.reward,
                        [lng('totalSalary')]: item.totalSalary,
                    }
                } else if (isPerformance) {
                    return {
                        [lng('PersonnelName')]: item.personnelName,
                        [lng('DateWord')]: moment(
                            item.date,
                            'YYYY/MM/DD'
                        ).format('jYYYY/jMM/jDD'),
                        [lng('branch')]: item.branch,
                        [lng('ServiceCategory')]: item.serviceCategory,
                        [lng('ServiceName')]: item.serviceName,
                        [lng('customers')]: item.customers,
                        [lng('newCustomes')]: item.newCustomes,
                        [lng('reservesCounts')]: item.reserves,
                        [lng('canceles')]: item.cancelled,
                        [lng('numberOfRaters')]: item.numberOfRaters,
                        [lng('totalRate')]: item.totalRate,
                        [lng('feedbacks')]: item.comments,
                    }
                } else if (isworkingHours) {
                    return {
                        [lng('PersonnelName')]: item.personnelName,
                        [lng('branch')]: item.branch,
                        [lng('DateWord')]: moment(
                            item.date,
                            'YYYY/MM/DD'
                        ).format('jYYYY/jMM/jDD'),
                        [lng('ServiceCategory')]: item.serviceCategory,
                        [lng('ServiceName')]: item.serviceName,
                        [lng('totalReservableHours')]:
                            item.totalReservableHours,
                        [lng('totalWorkingHours')]: item.totalWorkingHours,
                        [lng('employmentRatePercent')]:
                            item.employmentRatePercent,
                    }
                } else if (isLeaveHours) {
                    return {
                        [lng('PersonnelName')]: item.personnelName,
                        [lng('branch')]: item.branch,
                        [lng('DateWord')]: moment(
                            item.date,
                            'YYYY/MM/DD'
                        ).format('jYYYY/jMM/jDD'),
                        [lng('totalLeave')]: item.totalLeave,
                    }
                } else {
                    return {
                        [lng('customerName')]: item.customerName,
                        [lng('customerAge')]: item.customerAge,
                        [lng('customerPhoneNumber')]: item.customerPhoneNumber,
                        [lng('customerEmail')]: item.customerEmail,
                        [lng('addedBy')]: item.addedBy,
                        [lng('firstReserve')]: item.firstReserve,
                        [lng('lastReserve')]: item.lastReserve,
                        [lng('reservesCount')]: item.reservesCount,
                        [lng('canceles')]: item.canceles,
                        [lng('totalPoints')]: item.totalPoints,
                        [lng('DateWord')]: item.date,
                        [lng('totalPayments')]: item.totalPayments,
                    }
                }
            })

            if (!data.length) {
                alert('هیچ داده‌ای برای دانلود وجود ندارد!')
                return
            }

            const ws = XLSX.utils.json_to_sheet(data)
            const wb = XLSX.utils.book_new()
            const sheetName =
                isSalaryDetails ||
                isPerformance ||
                isworkingHours ||
                isLeaveHours
                    ? 'PersonnelReport'
                    : 'CustomerReport'
            const fileName =
                isSalaryDetails ||
                isPerformance ||
                isworkingHours ||
                isLeaveHours
                    ? 'PersonnelReport.xlsx'
                    : 'CustomerReport.xlsx'
            XLSX.utils.book_append_sheet(wb, ws, sheetName)
            XLSX.writeFile(wb, fileName)
        } catch (error) {
            console.error('خطا در تولید فایل اکسل:', error)
            alert('خطایی در تولید فایل اکسل رخ داد!')
        }
    }

    const times = [
        { title: lng('daily') },
        { title: lng('monthly') },
        { title: lng('weekly') },
        { title: lng('seasonly') },
        { title: lng('yearly') },
    ]

    useEffect(() => {
        if (pageTitle === lng('StaffWorkingHours')) setIsWorkingHours(true)
        else if (pageTitle === lng('StaffLeaveHours')) setIsLeaveHours(true)
        else if (pageTitle === lng('PersonnelSalaryDetails'))
            setIsSalaryDetails(true)
        else if (pageTitle === lng('PersonnelPerformanceEvaluation'))
            setIsPerformance(true)
    }, [])

    return (
        <div className="p-5 min-h-screen" dir="rtl">
            {isMobile && (
                <div className="flex items-center justify-center gap-5">
                    <div className="relative">
                        <button
                            onClick={handleDropdownToggle}
                            className="bg-white border border-[#E7E7E7] md:text-[16px] font-medium text-darkGray flex items-center justify-center gap-2 p-1 rounded-[10px] h-[40px] w-[120px] px-[8px]"
                        >
                            {selected || lng('yearly')}
                            <ArrowBottomSVG
                                width="15"
                                height="15"
                                className="[&>*]:fill-[#292D32]"
                                style={{
                                    transform: isOpenAddButton
                                        ? 'rotate(180deg)'
                                        : 'rotate(0deg)',
                                    transition: 'transform 0.3s ease',
                                }}
                            />
                        </button>
                        {isOpenAddButton && (
                            <div className="absolute right-0 bg-white shadow-md rounded-[10px] w-[120px] top-[44px] z-50 px-2">
                                <ul className="py-2.5">
                                    {times?.map((item, i) => (
                                        <label
                                            key={i}
                                            htmlFor={`times-${i}`}
                                            onClick={(e) => {
                                                if (item.title !== selected) {
                                                    setSelected(
                                                        e.currentTarget
                                                            .lastChild
                                                            .textContent
                                                    )
                                                }
                                            }}
                                            className="p-1 md:p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] flex items-center gap-2"
                                        >
                                            <input
                                                type="radio"
                                                name="times"
                                                id={`times-${i}`}
                                                className="cursor-pointer"
                                                defaultChecked={
                                                    i === 4 ? true : false
                                                }
                                            />
                                            {item.title}
                                        </label>
                                    ))}
                                </ul>
                            </div>
                        )}
                    </div>
                    <div
                        onClick={filterTimeHandler}
                        className="px-2 md:px-4 py-2 rounded-[10px] flex items-center gap-2 cursor-pointer bg-[#FCFCFC] border border-[#E7E7E7]"
                    >
                        <h5>{lng('last5Years')}</h5>
                        <CalendarMinSVG />
                    </div>
                </div>
            )}
            <div className="flex items-center justify-between mt-5">
                <div className="text-sm text-[#4E4E4E] flex items-center gap-2">
                    <RouteSVG />
                    <div
                        className="text-gray-400 cursor-pointer"
                        onClick={backBtnHandler}
                    >
                        {lng('allReports')}
                    </div>
                    <div className="text-[#4E4E4E] ">&gt;</div>
                    <div
                        className="text-gray-400 cursor-pointer"
                        onClick={backBtnHandler}
                    >
                        {isSalaryDetails ||
                        isPerformance ||
                        isworkingHours ||
                        isLeaveHours
                            ? lng('specialistsReports')
                            : lng('customersReports')}
                    </div>
                    <div className="text-primary ">&gt;</div>
                    <div className="text-primary">{pageTitle}</div>
                </div>
                <OutPut onClick={exportToExcel} />
            </div>

            <div className="w-full overflow-x-auto bg-white mt-5 rounded-[10px] shadow-sm">
                <table className="w-full min-w-[1200px] border-collapse">
                    <thead>
                        <tr className="border-b border-[#E7E7E7] text-[#292D32] text-[16px] [&>th]:p-3 [&>th]:!text-center [&>th]:!font-medium">
                            {isSalaryDetails ? (
                                <>
                                    <th>{lng('PersonnelName')}</th>
                                    <th>{lng('branch')}</th>
                                    <th>{lng('DateWord')}</th>
                                    <th>{lng('totalWorkingHours')}</th>
                                    <th>{lng('salary')}</th>
                                    <th>{lng('reservesCounts')}</th>
                                    <th>{lng('numberOfCustomer')}</th>
                                    <th>{lng('commissions')}</th>
                                    <th>{lng('reward')}</th>
                                    <th>{lng('totalSalary')}</th>
                                </>
                            ) : isPerformance ? (
                                <>
                                    <th>{lng('PersonnelName')}</th>
                                    <th>{lng('DateWord')}</th>
                                    <th>{lng('branch')}</th>
                                    <th>{lng('ServiceCategory')}</th>
                                    <th>{lng('ServiceName')}</th>
                                    <th>{lng('customers')}</th>
                                    <th>{lng('newCustomes')}</th>
                                    <th>{lng('reservesCounts')}</th>
                                    <th>{lng('canceles')}</th>
                                    <th>{lng('numberOfRaters')}</th>
                                    <th>{lng('totalRate')}</th>
                                    <th>{lng('feedbacks')}</th>
                                </>
                            ) : isworkingHours ? (
                                <>
                                    <th>{lng('PersonnelName')}</th>
                                    <th>{lng('branch')}</th>
                                    <th>{lng('DateWord')}</th>
                                    <th>{lng('ServiceCategory')}</th>
                                    <th>{lng('ServiceName')}</th>
                                    <th>{lng('totalReservableHours')}</th>
                                    <th>{lng('totalWorkingHours')}</th>
                                    <th>{lng('employmentRatePercent')}</th>
                                </>
                            ) : isLeaveHours ? (
                                <>
                                    <th>{lng('PersonnelName')}</th>
                                    <th>{lng('branch')}</th>
                                    <th>{lng('DateWord')}</th>
                                    <th>{lng('totalLeave')}</th>
                                </>
                            ) : (
                                <>
                                    <th>{lng('customerName')}</th>
                                    <th>{lng('customerAge')}</th>
                                    <th>{lng('customerPhoneNumber')}</th>
                                    <th>{lng('customerEmail')}</th>
                                    <th>{lng('addedBy')}</th>
                                    <th>{lng('firstReserve')}</th>
                                    <th>{lng('lastReserve')}</th>
                                    <th>{lng('reservesCount')}</th>
                                    <th>{lng('canceles')}</th>
                                    <th>{lng('totalPoints')}</th>
                                    <th>{lng('DateWord')}</th>
                                    <th>{lng('totalPayments')}</th>
                                </>
                            )}
                        </tr>
                        {(((isSalaryDetails ||
                            isPerformance ||
                            isworkingHours ||
                            isLeaveHours) &&
                            personnel?.length > 0) ||
                            (!isSalaryDetails &&
                                !isPerformance &&
                                !isworkingHours &&
                                !isLeaveHours &&
                                customers.length > 0)) && (
                            <tr className="border-y border-[#E7E7E7] [&>th]:p-2 [&>th]:bg-[#F6F6F6]">
                                <th className="text-center text-primary font-medium">
                                    جمع کل
                                </th>
                                <th></th>
                                <th></th>
                                {!isLeaveHours && <th></th>}
                                {!isLeaveHours && <th></th>}
                                {!isLeaveHours && <th></th>}
                                {!isLeaveHours && !isSalaryDetails && <th></th>}
                                {!isLeaveHours && !isSalaryDetails && <th></th>}
                                {!isworkingHours && !isLeaveHours && (
                                    <>
                                        <th></th>
                                        <th></th>
                                        <th></th>
                                    </>
                                )}
                                {!isworkingHours && <th></th>}
                            </tr>
                        )}
                    </thead>
                    <tbody>
                        {isSalaryDetails ||
                        isPerformance ||
                        isworkingHours ||
                        isLeaveHours ? (
                            personnel.length > 0 ? (
                                personnel
                                    .filter((per) =>
                                        timeRange?.startTime &&
                                        timeRange?.endTime
                                            ? moment(
                                                  per.date,
                                                  'YYYY/MM/DD'
                                              ).isBetween(
                                                  timeRange.startTime,
                                                  timeRange.endTime,
                                                  null,
                                                  '[]'
                                              )
                                            : filterByTimeRange(
                                                  moment(
                                                      per.date,
                                                      'YYYY/MM/DD'
                                                  ),
                                                  timeRange,
                                                  selected || lng('yearly')
                                              )
                                    )
                                    .map((per, index) => (
                                        <tr
                                            key={index}
                                            className="text-[#292D32] h-[60px] border-b border-[#E7E7E7] [&>td]:text-center [&>td]:p-3 hover:bg-[#F6F6F6] [&:hover>td]:text-primary"
                                        >
                                            {isSalaryDetails ? (
                                                <>
                                                    <td>{per.personnelName}</td>
                                                    <td>{per.branch}</td>
                                                    <td>
                                                        {moment(
                                                            per.date,
                                                            'YYYY/MM/DD'
                                                        ).format(
                                                            'jYYYY/jMM/jDD'
                                                        )}
                                                    </td>
                                                    <td>
                                                        {per.totalWorkingHours}{' '}
                                                        {lng('hour')}
                                                    </td>
                                                    <td>{per.salary}</td>
                                                    <td>{per.reserves}</td>
                                                    <td>
                                                        {per.numberOfCustomer}
                                                    </td>
                                                    <td>{per.commission}%</td>
                                                    <td>{per.reward}</td>
                                                    <td>{per.totalSalary}</td>
                                                </>
                                            ) : isPerformance ? (
                                                <>
                                                    <td>{per.personnelName}</td>
                                                    <td>{per.branch}</td>
                                                    <td>
                                                        {moment(
                                                            per.date,
                                                            'YYYY/MM/DD'
                                                        ).format(
                                                            'jYYYY/jMM/jDD'
                                                        )}
                                                    </td>
                                                    <td>
                                                        {per.serviceCategory}
                                                    </td>
                                                    <td>{per.serviceName}</td>
                                                    <td>{per.customers}</td>
                                                    <td>{per.newCustomes}</td>
                                                    <td>{per.reserves}</td>
                                                    <td>{per.cancelled}</td>
                                                    <td>
                                                        {per.numberOfRaters}
                                                    </td>
                                                    <td>{per.totalRate}</td>
                                                    <td>{per.comments}</td>
                                                </>
                                            ) : isLeaveHours ? (
                                                <>
                                                    <td>{per.personnelName}</td>
                                                    <td>{per.branch}</td>
                                                    <td>
                                                        {moment(
                                                            per.date,
                                                            'YYYY/MM/DD'
                                                        ).format(
                                                            'jYYYY/jMM/jDD'
                                                        )}
                                                    </td>
                                                    <td>
                                                        {per.totalLeave}{' '}
                                                        {lng('hour')}
                                                    </td>
                                                </>
                                            ) : isworkingHours ? (
                                                <>
                                                    <td>{per.personnelName}</td>
                                                    <td>{per.branch}</td>
                                                    <td>
                                                        {moment(
                                                            per.date,
                                                            'YYYY/MM/DD'
                                                        ).format(
                                                            'jYYYY/jMM/jDD'
                                                        )}
                                                    </td>
                                                    <td>
                                                        {per.serviceCategory}
                                                    </td>
                                                    <td>{per.serviceName}</td>
                                                    <td>
                                                        {
                                                            per.totalReservableHours
                                                        }{' '}
                                                        {lng('hour')}
                                                    </td>
                                                    <td>
                                                        {per.totalWorkingHours}{' '}
                                                        {lng('hour')}
                                                    </td>
                                                    <td>
                                                        {
                                                            per.employmentRatePercent
                                                        }
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>{per.reason}</td>
                                                    <td>{per.reserves}</td>
                                                    <td>IRR {per.value}</td>
                                                    <td>
                                                        IRR {per.depositAmount}
                                                    </td>
                                                    <td>{per.joinedTime}</td>
                                                    <td>{per.customerID}</td>
                                                    <td>{per.personnel}</td>
                                                    <td>
                                                        {per.serviceCategory}
                                                    </td>
                                                    <td>{per.serviceName}</td>
                                                    <td>{per.branch}</td>
                                                </>
                                            )}
                                        </tr>
                                    ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="100%"
                                        className="text-center py-5 text-[18px] text-[#9D9D9D] bg-[#F6F6F6] border-y border-[#E7E7E7]"
                                    >
                                        {lng('noPersonnelsHaveBeenRecordedYet')}
                                    </td>
                                </tr>
                            )
                        ) : customers.length > 0 ? (
                            customers
                                ?.filter((customer) =>
                                    timeRange?.startTime && timeRange?.endTime
                                        ? moment(
                                              customer.date,
                                              'jYYYY/jMM/jDD'
                                          ).isBetween(
                                              timeRange.startTime,
                                              timeRange.endTime,
                                              null,
                                              '[]'
                                          )
                                        : filterByTimeRange(
                                              moment(
                                                  customer.date,
                                                  'jYYYY/jMM/jDD'
                                              ),
                                              timeRange,
                                              selected || lng('yearly')
                                          )
                                )
                                .map((customer, index) => (
                                    <tr
                                        key={index}
                                        className="text-[#292D32] h-[60px] border-b border-[#E7E7E7] [&>td]:text-center [&>td]:p-3 hover:bg-[#F6F6F6] [&:hover>td]:text-primary"
                                    >
                                        <td>{customer.customerName}</td>
                                        <td>{customer.customerAge}</td>
                                        <td>{customer.customerPhoneNumber}</td>
                                        <td>{customer.customerEmail}</td>
                                        <td>{customer.addedBy}</td>
                                        <td>{customer.firstReserve}</td>
                                        <td>{customer.lastReserve}</td>
                                        <td>{customer.reservesCount}</td>
                                        <td>{customer.canceles}</td>
                                        <td>{customer.totalPoints}</td>
                                        <td>{customer.date}</td>
                                        <td>{customer.totalPayments}</td>
                                    </tr>
                                ))
                        ) : (
                            <tr>
                                <td
                                    colSpan="100%"
                                    className="text-center py-5 text-[18px] text-[#9D9D9D] bg-[#F6F6F6] border-y border-[#E7E7E7]"
                                >
                                    {lng('noCustomersHaveBeenRecordedYet')}
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default PersonnelPage
