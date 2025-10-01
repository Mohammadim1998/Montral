import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import RouteSVG from '../../../../images/dashboardImages/RouteSVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import CalendarMinSVG from '../../../../images/dashboardImages/CalendarMinSVG'
import OutPut from './OutPut'
import moment from 'moment-jalaali'
import * as XLSX from 'xlsx'

const exportToExcel = ({ financialData, years }) => {
    try {
        if (!financialData.length) {
            alert('هیچ داده‌ای برای دانلود وجود ندارد!')
            return
        }

        const data = financialData.map((item) => {
            const row = {
                فروش: item.sale,
                کل: item.overAll.toLocaleString('fa-IR'),
            }
            years.forEach((year) => {
                row[year] = item.years[year].toLocaleString('fa-IR')
            })
            return row
        })

        const headers = {
            sale: 'فروش',
            overAll: 'کل',
            ...Object.fromEntries(years.map((year) => [year, year])),
        }

        const ws = XLSX.utils.json_to_sheet(data)
        const wb = XLSX.utils.book_new()
        XLSX.utils.book_append_sheet(wb, ws, 'FinancialReport')
        XLSX.utils.sheet_add_aoa(ws, [Object.values(headers)], { origin: 'A1' })
        XLSX.writeFile(wb, 'FinancialReport.xlsx')
    } catch (error) {
        console.error('خطا در تولید فایل اکسل:', error)
        alert('خطایی در تولید فایل اکسل رخ داد!')
    }
}

const FinancialPage = ({
    pageTitle,
    handleDropdownToggle,
    isOpenAddButton,
    selected,
    setSelected,
    filterTimeHandler,
    backBtnHandler,
    personnel,
    timeRange,
    setTimeRange,
    filters,
}) => {
    const lng = FrontLang('dashboard')
    const { isMobile, orders, finalData } = useContext(BusinessDashboard)
    const [financialData, setFinancialData] = useState([])

    const times = [
        { title: lng('daily') },
        { title: lng('monthly') },
        { title: lng('weekly') },
        { title: lng('seasonly') },
        { title: lng('yearly') },
    ]

    const currentYear = parseInt(moment().format('jYYYY'), 10)
    const years = Array.from({ length: 5 }, (_, i) =>
        (currentYear - i).toString()
    ).reverse()

    const filterByTimeRange = (date, timeRange, selected) => {
        if (!date) return false
        if (timeRange?.startTime && timeRange?.endTime) {
            const momentDate = moment(date)
            return momentDate.isBetween(
                timeRange.startTime,
                timeRange.endTime,
                null,
                '[]'
            )
        }
        const momentDate = moment(date)
        const now = moment()
        switch (selected) {
            case lng('daily'):
                return momentDate.isSame(now, 'day')
            case lng('weekly'):
                return momentDate.isSame(now, 'week')
            case lng('monthly'):
                return momentDate.isSame(now, 'month')
            case lng('seasonly'):
                return momentDate.isSame(now, 'quarter')
            case lng('yearly'):
                return momentDate.isSame(now, 'year')
            default:
                return true
        }
    }

    useEffect(() => {
        if (!orders?.length || !finalData?.length || !personnel?.length) return

        const filteredOrders = orders
            .filter((order) =>
                timeRange?.startTime && timeRange?.endTime
                    ? moment(order.startTime * 1000).isBetween(
                          timeRange.startTime,
                          timeRange.endTime,
                          null,
                          '[]'
                      )
                    : filterByTimeRange(
                          order.startTime * 1000,
                          timeRange,
                          selected || lng('yearly')
                      )
            )
            .filter((order) => {
                const service = finalData[0]?.Services?.find(
                    (s) => s._id === order.orderedServices[0]?.serviceID
                )
                if (
                    filters.category !== 'all' &&
                    service?.category.name !== filters.category
                )
                    return false
                if (
                    filters.service !== 'all' &&
                    service?.name !== filters.service
                )
                    return false
                if (
                    filters.personnel !== 'all' &&
                    order.orderedServices[0]?.specialistName !==
                        filters.personnel
                )
                    return false
                return true
            })

        const financialMetrics = [
            {
                sale: lng('grossSales'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
            {
                sale: lng('personnelCommission'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
            {
                sale: lng('bitifoCommission'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
            {
                sale: lng('advertisingDiscount'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
            {
                sale: lng('giftCartDiscount'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
            {
                sale: lng('netSales'),
                overAll: 0,
                years: Object.fromEntries(years.map((year) => [year, 0])),
            },
        ]

        filteredOrders.forEach((order) => {
            const orderYear = moment(order.startTime * 1000).format('jYYYY')
            const grossSales = order.orderedServices.reduce(
                (sum, srv) => sum + (srv.Price?.value || 0),
                0
            )

            let personnelCommission = 0
            order.orderedServices.forEach((service) => {
                const personnelMatch = personnel.find((p) => {
                    const orderMatch = orders.find((o) =>
                        o.orderedServices.some(
                            (s) => s.specialistID === service.specialistID
                        )
                    )
                    return orderMatch?.userName === p.customers
                })
                const commissionPercent = personnelMatch?.commission || 0
                personnelCommission +=
                    (service.Price?.value || 0) * (commissionPercent / 100)
            })

            const bitifoCommission = 0
            const advertisingDiscount = order.discount?.advertising || 0
            const giftCartDiscount = order.discount?.giftCard || 0
            const netSales =
                grossSales -
                personnelCommission -
                bitifoCommission -
                advertisingDiscount -
                giftCartDiscount

            if (years.includes(orderYear)) {
                financialMetrics[0].years[orderYear] += grossSales
                financialMetrics[0].overAll += grossSales
                financialMetrics[1].years[orderYear] += personnelCommission
                financialMetrics[1].overAll += personnelCommission
                financialMetrics[2].years[orderYear] += bitifoCommission
                financialMetrics[2].overAll += bitifoCommission
                financialMetrics[3].years[orderYear] += advertisingDiscount
                financialMetrics[3].overAll += advertisingDiscount
                financialMetrics[4].years[orderYear] += giftCartDiscount
                financialMetrics[4].overAll += giftCartDiscount
                financialMetrics[5].years[orderYear] += netSales
                financialMetrics[5].overAll += netSales
            }
        })

        setFinancialData(financialMetrics)
    }, [orders, finalData, selected, lng, personnel, timeRange, filters])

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
                                                        setTimeRange({
                                                            startTime: null,
                                                            endTime: null,
                                                        })
                                                    }
                                                }}
                                                className="p-1 md:p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] flex items-center gap-2"
                                            >
                                                <input
                                                    type="radio"
                                                    name="times"
                                                    id={`times-${i}`}
                                                    className="cursor-pointer"
                                                    defaultChecked={i === 4}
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
                        <div className="text-[#4E4E4E">&gt;</div>
                        <div
                            className="text-gray-400 cursor-pointer"
                            onClick={backBtnHandler}
                        >
                            {lng('financialReport')}
                        </div>
                        <div className="text-primary">&gt;</div>
                        <div className="text-primary">{pageTitle}</div>
                    </div>
                    <OutPut
                        onClick={() => exportToExcel({ financialData, years })}
                    />
                </div>

                <div className="w-full overflow-x-auto bg-white mt-5 rounded-[10px] shadow-sm">
                    <table className="w-full min-w-[800px] border-collapse">
                        <thead>
                            <tr className="border-b border-[#E7E7E7] text-[#292D32] text-[16px] [&>th]:p-3 [&>th]:!text-center [&>th]:!font-medium">
                                <th>{lng('sale')}</th>
                                <th>{lng('overAll')}</th>
                                {years.map((year) => (
                                    <th key={year}>{year}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {financialData.length > 0 ? (
                                financialData.map((item, index) => (
                                    <tr
                                        key={index}
                                        className="text-[#292D32] h-[60px] border-b border-[#E7E7E7] [&>td]:text-center [&>td]:p-3 hover:bg-[#F6F6F6] [&:hover>td]:text-primary [&:hover>td:first-child]:text-[#292D32]"
                                    >
                                        <td
                                            className={
                                                item.sale ===
                                                    lng(
                                                        'personnelCommission'
                                                    ) ||
                                                item.sale ===
                                                    lng('bitifoCommission') ||
                                                item.sale ===
                                                    lng(
                                                        'advertisingDiscount'
                                                    ) ||
                                                item.sale ===
                                                    lng('giftCartDiscount')
                                                    ? '!text-right text-[#5D38DE]'
                                                    : '!text-right'
                                            }
                                        >
                                            {item.sale}
                                        </td>
                                        <td>
                                            IRR{' '}
                                            {item.overAll.toLocaleString(
                                                'fa-IR'
                                            )}
                                        </td>
                                        {years.map((year) => (
                                            <td key={year}>
                                                IRR{' '}
                                                {item.years[
                                                    year
                                                ].toLocaleString('fa-IR')}
                                            </td>
                                        ))}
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

export default FinancialPage
