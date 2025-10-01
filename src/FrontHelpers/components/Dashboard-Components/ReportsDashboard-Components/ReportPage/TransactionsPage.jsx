import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import RouteSVG from '../../../../images/dashboardImages/RouteSVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import CalendarMinSVG from '../../../../images/dashboardImages/CalendarMinSVG'
import OutPut from './OutPut'
import * as XLSX from 'xlsx'

const exportToExcel = ({
    reserves,
    transactions,
    isAllReserve,
    isReserveList,
    isCancelledReserves,
    isPersonnel,
    isService,
}) => {
    try {
        let data = []
        let headers = {}

        if (isAllReserve) {
            data = reserves.map((reserve) => ({
                شعبه: reserve.branch,
                رزروها: reserve.reservations,
                سرویس‌ها: reserve.services,
                'ارزش کل رزروها': reserve.totalValueOfReservations.replace(
                    ' تومان',
                    ''
                ),
                'میانگین ارزش رزروها':
                    reserve.totalValueOfReservationsAvg.replace(' تومان', ''),
                'رزرو آنلاین': reserve.onlineReserve,
                'لغو شده‌ها': reserve.canceles,
                'تعداد مشتریان': reserve.numberOfCustomers,
                'مشتریان جدید': reserve.newCustomer,
                'درصد مشتریان جدید': reserve.newCustomerPercent,
            }))
            headers = {
                branch: 'شعبه',
                reservations: 'رزروها',
                services: 'سرویس‌ها',
                totalValueOfReservations: 'ارزش کل رزروها',
                totalValueOfReservationsAvg: 'میانگین ارزش رزروها',
                onlineReserve: 'رزرو آنلاین',
                canceles: 'لغو شده‌ها',
                numberOfCustomers: 'تعداد مشتریان',
                newCustomer: 'مشتریان جدید',
                newCustomerPercent: 'درصد مشتریان جدید',
            }
        } else if (isReserveList) {
            data = reserves.map((reserve) => ({
                'شناسه رزرو': reserve.reserveID,
                مشتری: reserve.customer,
                پرسنل: reserve.personnel,
                وضعیت: reserve.status,
                'تاریخ عضویت': reserve.joinedTime,
                'تاریخ رزرو': reserve.reserveDate,
                'تاریخ لغو': reserve.cancelledDate,
                'دسته‌بندی سرویس': reserve.serviceCategory,
                'نام سرویس': reserve.serviceName,
                مدت: reserve.duration,
                ثبت: reserve.registered,
                شعبه: reserve.branch,
                'فروش خالص': reserve.netSales.replace(' تومان', ''),
                'دلیل لغو': reserve.cancelReason,
                'مقدار ودیعه': reserve.depositAmount.replace(' تومان', ''),
            }))
            headers = {
                reserveID: 'شناسه رزرو',
                customer: 'مشتری',
                personnel: 'پرسنل',
                status: 'وضعیت',
                joinedTime: 'تاریخ عضویت',
                reserveDate: 'تاریخ رزرو',
                cancelledDate: 'تاریخ لغو',
                serviceCategory: 'دسته‌بندی سرویس',
                serviceName: 'نام سرویس',
                duration: 'مدت',
                registered: 'ثبت',
                branch: 'شعبه',
                netSales: 'فروش خالص',
                cancelReason: 'دلیل لغو',
                depositAmount: 'مقدار ودیعه',
            }
        } else if (isCancelledReserves) {
            data = reserves.map((reserve) => ({
                دلیل: reserve.reason,
                رزروها: reserve.reserves,
                ارزش: reserve.value.replace(' تومان', ''),
                'مقدار ودیعه': reserve.depositAmount.replace(' تومان', ''),
                'تاریخ عضویت': reserve.joinedTime,
                'شناسه مشتری': reserve.customerID,
                پرسنل: reserve.personnel,
                'دسته‌بندی سرویس': reserve.serviceCategory,
                'نام سرویس': reserve.serviceName,
                شعبه: reserve.branch,
            }))
            headers = {
                reason: 'دلیل',
                reserves: 'رزروها',
                value: 'ارزش',
                depositAmount: 'مقدار ودیعه',
                joinedTime: 'تاریخ عضویت',
                customerID: 'شناسه مشتری',
                personnel: 'پرسنل',
                serviceCategory: 'دسته‌بندی سرویس',
                serviceName: 'نام سرویس',
                branch: 'شعبه',
            }
        } else {
            data = transactions.map((transaction) => {
                const row = {}
                if (isService) {
                    row['دسته‌بندی سرویس'] = transaction.serviceCategory
                    row['نوع سرویس'] = transaction.serviceType
                    row['مبلغ تراکنش'] = transaction.amount.replace(' IRR', '')
                    row['نوع تراکنش'] = transaction.type
                    row['تاریخ تراکنش'] = transaction.date
                    row['زمان تراکنش'] = transaction.time
                } else if (isPersonnel) {
                    row['شناسه پرسنل'] = transaction.personnelID
                    row['نام پرسنل'] = transaction.personnelName
                    row['نوع تراکنش'] = transaction.type
                    row['مبلغ تراکنش'] = transaction.amount.replace(' IRR', '')
                    row['نوع سرویس'] = transaction.serviceType
                    row['تاریخ تراکنش'] = transaction.date
                    row['زمان تراکنش'] = transaction.time
                } else {
                    row['شناسه تراکنش'] = transaction.id
                    row['نوع تراکنش'] = transaction.type
                    row['مبلغ تراکنش'] = transaction.amount.replace(' IRR', '')
                    row['زمان تراکنش'] = transaction.time
                    row['تاریخ تراکنش'] = transaction.date
                    row['کانال تراکنش'] = transaction.channel
                    row['شناسه مشتری'] = transaction.customerId
                    row['نام مشتری'] = transaction.customerName
                    row['نوع سرویس'] = transaction.serviceType
                }
                row['شعبه'] = transaction.branch
                return row
            })
            headers = isService
                ? {
                      serviceCategory: 'دسته‌بندی سرویس',
                      serviceType: 'نوع سرویس',
                      amount: 'مبلغ تراکنش',
                      type: 'نوع تراکنش',
                      date: 'تاریخ تراکنش',
                      time: 'زمان تراکنش',
                      branch: 'شعبه',
                  }
                : isPersonnel
                  ? {
                        personnelID: 'شناسه پرسنل',
                        personnelName: 'نام پرسنل',
                        type: 'نوع تراکنش',
                        amount: 'مبلغ تراکنش',
                        serviceType: 'نوع سرویس',
                        date: 'تاریخ تراکنش',
                        time: 'زمان تراکنش',
                        branch: 'شعبه',
                    }
                  : {
                        id: 'شناسه تراکنش',
                        type: 'نوع تراکنش',
                        amount: 'مبلغ تراکنش',
                        time: 'زمان تراکنش',
                        date: 'تاریخ تراکنش',
                        channel: 'کانال تراکنش',
                        customerId: 'شناسه مشتری',
                        customerName: 'نام مشتری',
                        serviceType: 'نوع سرویس',
                        branch: 'شعبه',
                    }
        }

        if (!data.length) {
            alert('هیچ داده‌ای برای دانلود وجود ندارد!')
            return
        }

        const ws = XLSX.utils.json_to_sheet(data)
        const wb = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(
            wb,
            ws,
            isAllReserve || isReserveList || isCancelledReserves
                ? 'Reserves'
                : 'Transactions'
        )

        XLSX.utils.sheet_add_aoa(ws, [Object.values(headers)], { origin: 'A1' })

        XLSX.writeFile(
            wb,
            isAllReserve || isReserveList || isCancelledReserves
                ? 'ReservesReport.xlsx'
                : 'TransactionsReport.xlsx'
        )
    } catch (error) {
        console.error('خطا در تولید فایل اکسل:', error)
        alert('خطایی در تولید فایل اکسل رخ داد!')
    }
}

const TransactionsPage = ({
    pageTitle,
    handleDropdownToggle,
    isOpenAddButton,
    selected,
    setSelected,
    filterTimeHandler,
    backBtnHandler,
    reserves,
    isAllReserve,
    isReserveList,
    isCancelledReserves,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile } = useContext(BusinessDashboard)
    const [isPersonnel, setIsPersonnel] = useState(false)
    const [isService, setIsService] = useState(false)

    const times = [
        { title: lng('daily') },
        { title: lng('monthly') },
        { title: lng('weekly') },
        { title: lng('seasonly') },
        { title: lng('yearly') },
    ]

    // FAKE DATA
    const transactions = [
        // {
        //     personnelID: '-',
        //     personnelName: '-',
        //     id: '-',
        //     type: '-',
        //     amount: '-',
        //     time: '-',
        //     date: '-',
        //     channel: '-',
        //     customerId: '-',
        //     customerName: '-',
        //     serviceType: '-',
        //     serviceCategory: '-',
        //     branch: '-',
        // },
    ]

    useEffect(() => {
        if (pageTitle === lng('TransactionReportForEachPersonnel'))
            setIsPersonnel(true)
        else if (pageTitle === lng('TransactionReportForEachService'))
            setIsService(true)
    }, [pageTitle, lng])

    return (
        <>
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
                                <div className="absolute right-0 bg-white shadow-md rounded-[10px] w-[120px] top-[44px] z-50 px-2">
                                    <ul className="py-2.5">
                                        {times?.map((item, i) => (
                                            <label
                                                key={i}
                                                htmlFor={`times-${i}`}
                                                onClick={(e) => {
                                                    if (
                                                        item.title !== selected
                                                    ) {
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
                            {isAllReserve ||
                            isReserveList ||
                            isCancelledReserves
                                ? lng('reservesReports')
                                : lng('financialReport')}
                        </div>
                        <div className="text-primary ">&gt;</div>
                        <div className="text-primary">{pageTitle}</div>
                    </div>
                    <OutPut
                        onClick={() =>
                            exportToExcel({
                                reserves,
                                transactions,
                                isAllReserve,
                                isReserveList,
                                isCancelledReserves,
                                isPersonnel,
                                isService,
                            })
                        }
                    />
                </div>

                <div className="w-full overflow-x-auto bg-white mt-5 rounded-[10px] shadow-sm">
                    <table className="w-full min-w-[1200px] border-collapse">
                        <thead>
                            <tr className="border-b border-[#E7E7E7] text-[#292D32] text-[16px] [&>th]:p-3 [&>th]:!text-center [&>th]:!font-medium">
                                {isAllReserve ? (
                                    <>
                                        <th>{lng('branch')}</th>
                                        <th>{lng('reservations')}</th>
                                        <th>{lng('services')}</th>
                                        <th>
                                            {lng('totalValueOfReservations')}
                                        </th>
                                        <th>
                                            {lng('totalValueOfReservationsAvg')}
                                        </th>
                                        <th>{lng('onlineReserve')}%</th>
                                        <th>{lng('canceles')}%</th>
                                        <th>{lng('numberOfCustomers')}</th>
                                        <th>{lng('newCustomer')}</th>
                                        <th>{lng('newCustomer')}%</th>
                                    </>
                                ) : isReserveList ? (
                                    <>
                                        <th>{lng('reserveID')}</th>
                                        <th>{lng('customer')}</th>
                                        <th>{lng('Personnel')}</th>
                                        <th>{lng('status')}</th>
                                        <th>{lng('joinTime')}</th>
                                        <th>{lng('reserveDate')}</th>
                                        <th>{lng('cancelledDate')}</th>
                                        <th>{lng('ServiceCategory')}</th>
                                        <th>{lng('ServiceName')}</th>
                                        <th>{lng('periodOfTime')}</th>
                                        <th>{lng('registered')}</th>
                                        <th>{lng('branch')}</th>
                                        <th>{lng('netSales')}</th>
                                        <th>{lng('cancelledReason')}</th>
                                        <th>{lng('depositAmount')}</th>
                                    </>
                                ) : isCancelledReserves ? (
                                    <>
                                        <th>{lng('reason')}</th>
                                        <th>{lng('reserves')}</th>
                                        <th>{lng('value')}</th>
                                        <th>{lng('depositAmount')}</th>
                                        <th>{lng('joinTime')}</th>
                                        <th>{lng('customerID')}</th>
                                        <th>{lng('personnelName')}</th>
                                        <th>{lng('ServiceCategory')}</th>
                                        <th>{lng('service')}</th>
                                        <th>{lng('branch')}</th>
                                    </>
                                ) : (
                                    <>
                                        {isService && (
                                            <>
                                                <th>
                                                    {lng('ServiceCategory')}
                                                </th>
                                                <th>{lng('ServiceType')}</th>
                                            </>
                                        )}
                                        {isPersonnel ? (
                                            <>
                                                <th>{lng('personnelID')}</th>
                                                <th>{lng('PersonnelName')}</th>
                                            </>
                                        ) : (
                                            !isService &&
                                            !isPersonnel && (
                                                <th>{lng('transactionID')}</th>
                                            )
                                        )}
                                        {isService ? (
                                            <>
                                                <th>
                                                    {lng(
                                                        'transactionAmountToman'
                                                    )}
                                                </th>
                                                <th>
                                                    {lng('transactionType')}
                                                </th>
                                            </>
                                        ) : (
                                            <>
                                                <th>
                                                    {lng('transactionType')}
                                                </th>
                                                <th>
                                                    {lng(
                                                        'transactionAmountToman'
                                                    )}
                                                </th>
                                            </>
                                        )}

                                        {isPersonnel && (
                                            <th>{lng('ServiceType')}</th>
                                        )}
                                        {!isPersonnel && !isService ? (
                                            <>
                                                <th>
                                                    {lng('transactionTime')}
                                                </th>
                                                <th>
                                                    {lng('transactionDate')}
                                                </th>
                                            </>
                                        ) : (
                                            <>
                                                <th>
                                                    {lng('transactionDate')}
                                                </th>
                                                <th>
                                                    {lng('transactionTime')}
                                                </th>
                                            </>
                                        )}
                                        {!isPersonnel && !isService && (
                                            <>
                                                <th>
                                                    {lng('transactionChannel')}
                                                </th>
                                                <th>{lng('customerID')}</th>
                                                <th>{lng('customerName')}</th>
                                            </>
                                        )}
                                        {!isService && !isPersonnel && (
                                            <th>{lng('ServiceType')}</th>
                                        )}
                                        <th>{lng('branch')}</th>
                                    </>
                                )}
                            </tr>
                            {(((isAllReserve ||
                                isReserveList ||
                                isCancelledReserves) &&
                                reserves?.length > 0) ||
                                (!isAllReserve &&
                                    !isReserveList &&
                                    !isCancelledReserves &&
                                    transactions.length > 0)) && (
                                <tr className="border-y border-[#E7E7E7] [&>th]:p-2 [&>th]:bg-[#F6F6F6]">
                                    <th className="text-center text-primary font-medium">
                                        جمع کل
                                    </th>
                                    <th></th>
                                    <th></th>
                                    <th></th>
                                    <th></th>
                                    {!isService && <th></th>}
                                    {!isService && <th></th>}
                                    {!isService && <th></th>}
                                    {!isPersonnel && <th></th>}
                                    {!isPersonnel && <th></th>}
                                    {isReserveList && (
                                        <>
                                            <th></th>
                                            <th></th>
                                            <th></th>
                                            <th></th>
                                            <th></th>
                                        </>
                                    )}
                                </tr>
                            )}
                        </thead>
                        <tbody>
                            {isAllReserve ||
                            isReserveList ||
                            isCancelledReserves ? (
                                reserves?.length > 0 ? (
                                    reserves?.map((reserve, index) => (
                                        <tr
                                            key={index}
                                            className="text-[#292D32] h-[60px] border-b border-[#E7E7E7] [&>td]:text-center [&>td]:p-3 hover:bg-[#F6F6F6] [&:hover>td]:text-primary"
                                        >
                                            {isAllReserve ? (
                                                <>
                                                    <td>{reserve.branch}</td>
                                                    <td>
                                                        {reserve.reservations}
                                                    </td>
                                                    <td>{reserve.services}</td>
                                                    <td>
                                                        IRR{' '}
                                                        {
                                                            reserve.totalValueOfReservations
                                                        }
                                                    </td>
                                                    <td>
                                                        IRR{' '}
                                                        {
                                                            reserve.totalValueOfReservationsAvg
                                                        }
                                                    </td>
                                                    <td>
                                                        {reserve.onlineReserve}
                                                    </td>
                                                    <td>{reserve.canceles}</td>
                                                    <td>
                                                        {
                                                            reserve.numberOfCustomers
                                                        }
                                                    </td>
                                                    <td>
                                                        {reserve.newCustomer}
                                                    </td>
                                                    <td>
                                                        {
                                                            reserve.newCustomerPercent
                                                        }
                                                    </td>
                                                </>
                                            ) : isReserveList ? (
                                                <>
                                                    <td>{reserve.reserveID}</td>
                                                    <td>{reserve.customer}</td>
                                                    <td>{reserve.personnel}</td>
                                                    <td>{reserve.status}</td>
                                                    <td>
                                                        {reserve.joinedTime}
                                                    </td>
                                                    <td>
                                                        {reserve.reserveDate}
                                                    </td>
                                                    <td>
                                                        {reserve.cancelledDate}
                                                    </td>
                                                    <td>
                                                        {
                                                            reserve.serviceCategory
                                                        }
                                                    </td>
                                                    <td>
                                                        {reserve.serviceName}
                                                    </td>
                                                    <td>{reserve.duration}</td>
                                                    <td>
                                                        {reserve.registered}
                                                    </td>
                                                    <td>{reserve.branch}</td>
                                                    <td>
                                                        IRR {reserve.netSales}
                                                    </td>
                                                    <td>
                                                        {reserve.cancelReason}
                                                    </td>
                                                    <td>
                                                        IRR{' '}
                                                        {reserve.depositAmount}
                                                    </td>
                                                </>
                                            ) : (
                                                <>
                                                    <td>{reserve.reason}</td>
                                                    <td>{reserve.reserves}</td>
                                                    <td>IRR {reserve.value}</td>
                                                    <td>
                                                        IRR{' '}
                                                        {reserve.depositAmount}
                                                    </td>
                                                    <td>
                                                        {reserve.joinedTime}
                                                    </td>
                                                    <td>
                                                        {reserve.customerID}
                                                    </td>
                                                    <td>{reserve.personnel}</td>
                                                    <td>
                                                        {
                                                            reserve.serviceCategory
                                                        }
                                                    </td>
                                                    <td>
                                                        {reserve.serviceName}
                                                    </td>
                                                    <td>{reserve.branch}</td>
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
                                            {lng(
                                                'noReservationsHaveBeenMadeYet'
                                            )}
                                        </td>
                                    </tr>
                                )
                            ) : transactions.length > 0 ? (
                                transactions.map((transaction, index) => (
                                    <tr
                                        key={index}
                                        className="text-[#292D32] h-[60px] border-b border-[#E7E7E7] [&>td]:text-center [&>td]:p-3 hover:bg-[#F6F6F6] [&:hover>td]:text-primary"
                                    >
                                        {isService && (
                                            <td>
                                                {transaction.serviceCategory}
                                            </td>
                                        )}
                                        {isPersonnel ? (
                                            <>
                                                <td>
                                                    {transaction.personnelID}
                                                </td>
                                                <td>
                                                    {transaction.personnelName}
                                                </td>
                                            </>
                                        ) : isService ? (
                                            <td>{transaction.serviceType}</td>
                                        ) : (
                                            <td>{transaction.id}</td>
                                        )}
                                        {isService ? (
                                            <>
                                                <td>
                                                    {transaction.amount} IRR
                                                </td>
                                                <td>{transaction.type}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td>{transaction.type}</td>
                                                <td>
                                                    {transaction.amount} IRR
                                                </td>
                                            </>
                                        )}
                                        {isPersonnel && (
                                            <td>{transaction.serviceType}</td>
                                        )}
                                        {!isPersonnel && !isService ? (
                                            <>
                                                <td>{transaction.time}</td>
                                                <td>{transaction.date}</td>
                                            </>
                                        ) : (
                                            <>
                                                <td>{transaction.date}</td>
                                                <td>{transaction.time}</td>
                                            </>
                                        )}

                                        {!isPersonnel && !isService && (
                                            <>
                                                <td>{transaction.channel}</td>
                                                <td>
                                                    {transaction.customerId}
                                                </td>
                                                <td>
                                                    {transaction.customerName}
                                                </td>
                                            </>
                                        )}
                                        {!isService && !isPersonnel && (
                                            <td>{transaction.serviceType}</td>
                                        )}
                                        <td>{transaction.branch}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td
                                        colSpan="100%"
                                        className="text-center py-5 text-[18px] text-[#9D9D9D] bg-[#F6F6F6] border-y border-[#E7E7E7]"
                                    >
                                        {lng(
                                            'noTransactionsHaveBeenRecordedYet'
                                        )}
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default TransactionsPage
