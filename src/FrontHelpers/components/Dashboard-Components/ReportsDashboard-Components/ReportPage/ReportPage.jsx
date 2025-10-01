import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import moment from 'moment-jalaali'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ShowReport from './ShowReport'
import Revenue from './Revenue'
import TimeClockSVG from '../../../../images/dashboardImages/TimeClockSVG'
import ChartSVG from '../../../../images/dashboardImages/ChartSVG'
import BoxSVG from '../../../../images/dashboardImages/BoxSVG'
import ClientsSVG from '../../../../images/dashboardImages/ClientsSVG'
import InfoSVG from '../../../../images/dashboardImages/InfoSVG'
import StickTopSVG from '../../../../images/dashboardImages/StickTopSVG'
import '../ReportsDashboard/ReportsDashboard.css'
import './ReportPage.css'
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    Legend,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'
import LittleDownSVG from '@src/FrontHelpers/images/dashboardImages/LittleDownSVG'
import LittleUpSVG from '@src/FrontHelpers/images/dashboardImages/LittleUpSVG'

const ReportPage = ({ timeRange, selected, filterByTimeRange, filters }) => {
    const lng = FrontLang('dashboard')
    const { orders, finalData } = useContext(BusinessDashboard)

    const [filteredOrders, setFilteredOrders] = useState([])
    const [areaData, setAreaData] = useState([])
    const [servicesById, setServicesById] = useState({})
    const [channelSales, setChannelSales] = useState([])
    const [salesByYearCategory, setSalesByYearCategory] = useState({})
    const [legendLabels, setLegendLabels] = useState([])
    const [barData, setBarData] = useState([])

    const [reservationChanges, setReservationChanges] = useState({
        changes: '0',
        isProfit: true,
    })
    const [totalValueOfReservations, setTotalValueOfReservations] = useState(0)
    const [salesValueChanges, setSalesValueChanges] = useState({
        changes: '0',
        isProfit: true,
    })
    const [employmentRate, setEmploymentRate] = useState(0)
    const [employmentChanges, setEmploymentChanges] = useState({
        changes: '0',
        isProfit: true,
    })
    const [customerReturnPercentage, setCustomerReturnPercentage] = useState(0)
    const [customerReturnChanges, setCustomerReturnChanges] = useState({
        changes: '0',
        isProfit: true,
    })

    const parseTimeToMinutes = (time) => {
        if (time == null) return 0
        if (typeof time === 'number') {
            if (time >= 0 && time <= 24 * 60) return time
            return 0
        }
        const str = String(time).trim()
        if (!str) return 0

        if (str.includes(':')) {
            const [hStr, mStr] = str.split(':')
            const hours = parseInt(hStr.replace(/\D/g, ''), 10) || 0
            const minutes = parseInt(mStr.replace(/\D/g, ''), 10) || 0
            return hours * 60 + minutes
        }

        const num = Number(str)
        if (!isNaN(num)) {
            if (num <= 24) return num * 60
            if (num <= 2359) {
                const hh = Math.floor(num / 100)
                const mm = num % 100
                return hh * 60 + mm
            }
            if (num <= 1440) return num
        }

        return 0
    }

    const getTotalMinutesFromWorkingDays = (days) => {
        if (!Array.isArray(days)) return 0
        return days.reduce((sum, day) => {
            const start = day.startTime || day.time || '0:00'
            const end = day.endTime || day.time || start
            const sMin = parseTimeToMinutes(start)
            const eMin = parseTimeToMinutes(end)
            let diff = eMin - sMin
            if (diff < 0) diff += 24 * 60
            return sum + diff
        }, 0)
    }

    const getTotalMinutesFromLeaves = (leaves) => {
        if (!Array.isArray(leaves)) return 0
        return leaves.reduce((sum, l) => {
            const start = l.startTime
            const end = l.endTime
            if (!start && !end) return sum
            const sMin = parseTimeToMinutes(start || '0:00')
            const eMin = parseTimeToMinutes(end || start || '0:00')
            let diff = eMin - sMin
            if (diff < 0) diff += 24 * 60
            return sum + diff
        }, 0)
    }

    const parseDurationToMinutes = (dur) => {
        if (dur == null) return 0
        if (typeof dur === 'number') return dur
        const s = String(dur).trim()
        if (!s) return 0
        if (s.includes(':')) {
            const [h, m] = s.split(':').map((x) => Number(x) || 0)
            return h * 60 + m
        }
        const n = Number(s)
        return isNaN(n) ? 0 : n
    }

    const calcEmploymentRatePercent = (specialist, ordersMatch) => {
        if (!ordersMatch || ordersMatch.length === 0) return 0

        const totalWorkingMinutes = specialist?.Settings?.workingDays
            ? getTotalMinutesFromWorkingDays(specialist.Settings.workingDays)
            : 0

        const totalLeavingMinutes = specialist?.Leaves
            ? getTotalMinutesFromLeaves(specialist.Leaves)
            : 0

        const workMinutes = (ordersMatch || []).reduce((sum, order) => {
            const srvSum = (order.orderedServices || []).reduce(
                (innerSum, srv) => {
                    const durationCandidate =
                        srv.duration ||
                        (srv.Price && srv.Price.time && srv.Price.time.value) ||
                        0
                    return innerSum + parseDurationToMinutes(durationCandidate)
                },
                0
            )
            return sum + srvSum
        }, 0)

        const available = totalWorkingMinutes - totalLeavingMinutes
        if (!available || available <= 0) return 0

        const percent = (workMinutes / available) * 100
        return Number.isFinite(percent) ? percent.toFixed(2) : 0
    }

    useEffect(() => {
        if (!orders?.length || !finalData?.length) return

        // تعریف servicesById
        const services = finalData?.[0]?.Services || []
        const newServicesById = {}
        services.forEach((s) => {
            const id = s._id ?? s.id ?? s._id?.$oid
            if (id != null) newServicesById[String(id)] = s
        })
        setServicesById(newServicesById)

        // تعریف filteredOrders
        const newFilteredOrders = orders
            .filter((order) =>
                filterByTimeRange(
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

        setFilteredOrders(newFilteredOrders)

        // تعریف areaData
        const salesByYear = {}
        newFilteredOrders.forEach((order) => {
            if (!order.startTime) return
            const year = moment(order.startTime * 1000)
                .locale('fa')
                .format('jYYYY')

            const orderValue = (order.orderedServices || []).reduce(
                (sum, srv) => sum + (srv.Price?.value || 0),
                0
            )

            if (!salesByYear[year]) salesByYear[year] = 0
            salesByYear[year] += orderValue
        })

        const years = [
            '1404',
            '1403',
            '1402',
            '1401',
            '1400',
            '1399',
            '1398',
            '1397',
            '1396',
            '1395',
        ]
        const newAreaData = years.map((year) => ({
            name: year,
            value: salesByYear[year] || 0,
        }))
        setAreaData(newAreaData)

        // محاسبات reservationChanges و غیره
        const calculateChanges = (currentValue, previousValue) => {
            let changes = 0
            let isProfit = true
            if (currentValue === 0 && previousValue === 0) {
                changes = 0
            } else if (previousValue === 0) {
                changes = currentValue > 0 ? (currentValue * 100).toFixed(1) : 0
            } else {
                changes = (
                    ((currentValue - previousValue) / previousValue) *
                    100
                ).toFixed(1)
                isProfit = currentValue >= previousValue
            }
            return { changes: Math.abs(changes).toString(), isProfit }
        }

        const currentPeriodReservations = newFilteredOrders.length
        const previousPeriodReservations = orders.filter((order) => {
            const orderDate = moment(order.startTime * 1000)
            if (timeRange?.startTime && timeRange?.endTime) {
                const prevStart = moment(timeRange.startTime).subtract(
                    moment(timeRange.endTime).diff(
                        moment(timeRange.startTime),
                        'milliseconds'
                    ),
                    'milliseconds'
                )
                const prevEnd = moment(timeRange.startTime)
                return orderDate.isBetween(prevStart, prevEnd, null, '[]')
            }
            switch (selected || lng('yearly')) {
                case lng('daily'):
                    return orderDate.isSame(moment().subtract(1, 'day'), 'day')
                case lng('weekly'):
                    return orderDate.isBetween(
                        moment().subtract(1, 'week').startOf('week'),
                        moment().subtract(1, 'week').endOf('week'),
                        null,
                        '[]'
                    )
                case lng('monthly'):
                    return orderDate.isSame(
                        moment().subtract(1, 'month'),
                        'month'
                    )
                case lng('seasonly'):
                    return orderDate.isSame(
                        moment().subtract(1, 'quarter'),
                        'quarter'
                    )
                case lng('yearly'):
                    return orderDate.isSame(
                        moment().subtract(1, 'year'),
                        'year'
                    )
                default:
                    return true
            }
        }).length

        setReservationChanges(
            calculateChanges(
                currentPeriodReservations,
                previousPeriodReservations
            )
        )

        const totalValue = newFilteredOrders.reduce(
            (sum, order) =>
                sum +
                order.orderedServices.reduce(
                    (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                    0
                ),
            0
        )
        setTotalValueOfReservations(totalValue)

        const currentPeriodSales = newFilteredOrders.reduce(
            (sum, order) =>
                sum +
                order.orderedServices.reduce(
                    (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                    0
                ),
            0
        )
        const previousPeriodSales = orders
            .filter((order) => {
                const orderDate = moment(order.startTime * 1000)
                if (timeRange?.startTime && timeRange?.endTime) {
                    const prevStart = moment(timeRange.startTime).subtract(
                        moment(timeRange.endTime).diff(
                            moment(timeRange.startTime),
                            'milliseconds'
                        ),
                        'milliseconds'
                    )
                    const prevEnd = moment(timeRange.startTime)
                    return orderDate.isBetween(prevStart, prevEnd, null, '[]')
                }
                switch (selected || lng('yearly')) {
                    case lng('daily'):
                        return orderDate.isSame(
                            moment().subtract(1, 'day'),
                            'day'
                        )
                    case lng('weekly'):
                        return orderDate.isBetween(
                            moment().subtract(1, 'week').startOf('week'),
                            moment().subtract(1, 'week').endOf('week'),
                            null,
                            '[]'
                        )
                    case lng('monthly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'month'),
                            'month'
                        )
                    case lng('seasonly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'quarter'),
                            'quarter'
                        )
                    case lng('yearly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'year'),
                            'year'
                        )
                    default:
                        return true
                }
            })
            .reduce(
                (sum, order) =>
                    sum +
                    order.orderedServices.reduce(
                        (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                        0
                    ),
                0
            )

        setSalesValueChanges(
            calculateChanges(currentPeriodSales, previousPeriodSales)
        )

        const specialists = finalData?.[0]?.Specialists || []
        let totalEmploymentRates = []
        specialists.forEach((specialist) => {
            const ordersMatch = newFilteredOrders.filter(
                (order) =>
                    order.orderedServices[0].specialistID === specialist?._id
            )
            const rate = calcEmploymentRatePercent(specialist, ordersMatch)
            totalEmploymentRates.push(parseFloat(rate))
        })
        const totalAverage =
            totalEmploymentRates.reduce((sum, rate) => sum + rate, 0) /
                specialists.length || 0

        setEmploymentRate(totalAverage.toFixed(2))

        let previousWeekEmploymentRates = []
        specialists.forEach((specialist) => {
            const ordersMatch = orders
                .filter((order) => {
                    const orderDate = moment(order.startTime * 1000)
                    if (timeRange?.startTime && timeRange?.endTime) {
                        const prevStart = moment(timeRange.startTime).subtract(
                            moment(timeRange.endTime).diff(
                                moment(timeRange.startTime),
                                'milliseconds'
                            ),
                            'milliseconds'
                        )
                        const prevEnd = moment(timeRange.startTime)
                        return orderDate.isBetween(
                            prevStart,
                            prevEnd,
                            null,
                            '[]'
                        )
                    }
                    return orderDate.isBetween(
                        moment().subtract(1, 'week').startOf('week'),
                        moment().subtract(1, 'week').endOf('week'),
                        null,
                        '[]'
                    )
                })
                .filter(
                    (order) =>
                        order.orderedServices[0].specialistID ===
                        specialist?._id
                )
            const rate = calcEmploymentRatePercent(specialist, ordersMatch)
            previousWeekEmploymentRates.push(parseFloat(rate))
        })
        const previousWeekAverage =
            previousWeekEmploymentRates.reduce((sum, rate) => sum + rate, 0) /
                specialists.length || 0

        setEmploymentChanges(
            calculateChanges(totalAverage, previousWeekAverage)
        )

        const uniqueCustomers = new Set()
        const customersWithRepeat = new Set()
        newFilteredOrders.forEach((order) => {
            if (!order.userID || typeof order.startTime !== 'number') return
            const customerId = order.userID
            if (uniqueCustomers.has(customerId)) {
                customersWithRepeat.add(customerId)
            }
            uniqueCustomers.add(customerId)
        })

        const totalCustomers = uniqueCustomers.size
        const repeatCustomers = customersWithRepeat.size
        const returnPercentage =
            totalCustomers > 0
                ? ((repeatCustomers / totalCustomers) * 100).toFixed(1)
                : '0'

        setCustomerReturnPercentage(returnPercentage)

        const prevUniqueCustomers = new Set()
        const prevCustomersWithRepeat = new Set()
        orders
            .filter((order) => {
                const orderDate = moment(order.startTime * 1000)
                if (timeRange?.startTime && timeRange?.endTime) {
                    const prevStart = moment(timeRange.startTime).subtract(
                        moment(timeRange.endTime).diff(
                            moment(timeRange.startTime),
                            'milliseconds'
                        ),
                        'milliseconds'
                    )
                    const prevEnd = moment(timeRange.startTime)
                    return orderDate.isBetween(prevStart, prevEnd, null, '[]')
                }
                switch (selected || lng('yearly')) {
                    case lng('daily'):
                        return orderDate.isSame(
                            moment().subtract(1, 'day'),
                            'day'
                        )
                    case lng('weekly'):
                        return orderDate.isBetween(
                            moment().subtract(1, 'week').startOf('week'),
                            moment().subtract(1, 'week').endOf('week'),
                            null,
                            '[]'
                        )
                    case lng('monthly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'month'),
                            'month'
                        )
                    case lng('seasonly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'quarter'),
                            'quarter'
                        )
                    case lng('yearly'):
                        return orderDate.isSame(
                            moment().subtract(1, 'year'),
                            'year'
                        )
                    default:
                        return true
                }
            })
            .forEach((order) => {
                if (!order.userID || typeof order.startTime !== 'number') return
                const customerId = order.userID
                if (prevUniqueCustomers.has(customerId)) {
                    prevCustomersWithRepeat.add(customerId)
                }
                prevUniqueCustomers.add(customerId)
            })

        const prevTotalCustomers = prevUniqueCustomers.size
        const prevRepeatCustomers = prevCustomersWithRepeat.size
        const prevReturnPercentage =
            prevTotalCustomers > 0
                ? (prevRepeatCustomers / prevTotalCustomers) * 100
                : 0

        setCustomerReturnChanges(
            calculateChanges(Number(returnPercentage), prevReturnPercentage)
        )

        // تعریف channelSales
        const newChannelSales = [
            {
                title: lng('onlineReserve'),
                qty: newFilteredOrders.filter(
                    (order) => !order.salonManuallyAdded
                ).length,
                changes: reservationChanges.changes,
                isProfit: reservationChanges.isProfit,
            },
            { title: lng('directLink'), qty: 0 },
            { title: lng('referralCode'), qty: 0 },
            { title: lng('offline'), qty: 0 },
            { title: lng('bitifoAds'), qty: 0 },
        ]
        setChannelSales(newChannelSales)

        // تعریف salesByYearCategory
        const newSalesByYearCategory = {}
        years.forEach((y) => {
            newSalesByYearCategory[y] = {}
        })

        newFilteredOrders.forEach((order) => {
            if (
                !order.startTime ||
                !order.orderedServices ||
                !order.orderedServices.length
            )
                return

            const year = moment(order.startTime * 1000)
                .locale('fa')
                .format('jYYYY')
            if (!newSalesByYearCategory[year]) return

            order.orderedServices.forEach((srv) => {
                const srvId =
                    srv.serviceID ??
                    srv.service?._id ??
                    srv.serviceId ??
                    srv._id
                if (!srvId) return

                const svc = newServicesById[String(srvId)]
                if (!svc) return

                const categoryName = (
                    svc.Category?.name ||
                    svc.category?.name ||
                    svc.categoryName ||
                    svc.category ||
                    ''
                )
                    .toString()
                    .trim()
                if (!categoryName) return

                const value = Number(srv.Price?.value || 0)
                newSalesByYearCategory[year][categoryName] =
                    (newSalesByYearCategory[year][categoryName] || 0) + value
            })
        })
        setSalesByYearCategory(newSalesByYearCategory)

        // تعریف topCategories, legendLabels, barData
        const categoryTotals = {}
        Object.values(newSalesByYearCategory).forEach((catMap) => {
            Object.entries(catMap).forEach(([cat, val]) => {
                categoryTotals[cat] = (categoryTotals[cat] || 0) + val
            })
        })

        const topCategories = Object.entries(categoryTotals)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 3)
            .map(([cat]) => cat)

        while (topCategories.length < 3) topCategories.push(null)

        const defaultLabels = [lng('hair'), lng('nail'), lng('skin')]
        const newLegendLabels = [
            topCategories[0] || defaultLabels[0],
            topCategories[1] || defaultLabels[1],
            topCategories[2] || defaultLabels[2],
        ]
        setLegendLabels(newLegendLabels)

        const newBarData = years.map((year) => {
            const m = newSalesByYearCategory[year] || {}
            return {
                name: year,
                value1: topCategories[0] ? m[topCategories[0]] || 0 : 0,
                value2: topCategories[1] ? m[topCategories[1]] || 0 : 0,
                value3: topCategories[2] ? m[topCategories[2]] || 0 : 0,
            }
        })
        setBarData(newBarData)
    }, [orders, finalData, selected, timeRange, filters])

    const topics = [
        {
            title: lng('averageSalesValue'),
            value: totalValueOfReservations.toLocaleString('fa-IR'),
            changes: salesValueChanges.changes,
            isProfit: salesValueChanges.isProfit,
            icon: <TimeClockSVG width="24" height="25" />,
            caption: lng('averageSalesValueFromAllChannelsForSelectedPeriod'),
            iconBg: 'FF90664D',
        },
        {
            title: lng('onlineBookingSales'),
            value: totalValueOfReservations.toLocaleString('fa-IR'),
            changes: salesValueChanges.changes,
            isProfit: salesValueChanges.isProfit,
            icon: <ChartSVG width="24" height="25" />,
            caption: lng(
                'totalSalesFromBitifoOnlineChannelForTheSelectedPeriod'
            ),
            iconBg: '4AD9914D',
        },
        {
            title: lng('employmentRate'),
            value: employmentRate + '%',
            changes: employmentChanges.changes,
            isProfit: employmentChanges.isProfit,
            icon: <BoxSVG width="24" height="25" />,
            caption: lng(
                'percentageOfBookableTimeDedicatedToProvidingServicesExcludingBreakTimeAndBlockedTimes'
            ),
            iconBg: 'FEC53D4D',
        },
        {
            title: lng('customerReturnPercentage'),
            value: customerReturnPercentage + '%',
            changes: customerReturnChanges.changes,
            isProfit: customerReturnChanges.isProfit,
            icon: <ClientsSVG width="24" height="25" />,
            caption: lng(
                'percentageOfCustomersWhoMadeRepeatBookingAfterTheirFirstVisit'
            ),
            iconBg: '8280FF4D',
        },
    ]
    
    return (
        <>
            <div className="mx-4 overflow-x-auto scrollable-element">
                <div className="flex items-center [&>div]:w-1/4 min-w-max gap-4 my-8 ">
                    {topics.map((item, index) => (
                        <div
                            className="bg-white border border-[#E7E7E7] rounded-[14px] p-3 pt-4 min-w-[250px]"
                            key={index}
                        >
                            <div className="flex justify-between">
                                <div className="flex flex-col">
                                    <div className="flex items-center gap-2">
                                        {item.title}
                                        <div className="relative group flex items-center gap-1">
                                            <InfoSVG width="19" height="19" />
                                            <div className="absolute top-full mt-5 -right-20 z-50 w-[192px] bg-gray-700 text-white text-xs rounded-md px-3 py-2 opacity-0 leading-5 group-hover:opacity-100 transition-opacity whitespace-normal">
                                                {item.caption}
                                                <div className="absolute -top-3 left-24">
                                                    <StickTopSVG
                                                        width="26"
                                                        height="28"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="text-[28px] font-bold flex items-center mt-2 mb-4">
                                        {index === 0 || index === 1 ? (
                                            <span className="ml-2"> IRR</span>
                                        ) : null}
                                        <span>{item.value}</span>
                                    </div>
                                </div>
                                <div
                                    className="flex items-center justify-center w-[50px] h-[50px] rounded-[17px] [&>*]:relative [&>*]:z-10"
                                    style={{
                                        backgroundColor: '#' + item.iconBg,
                                    }}
                                >
                                    {item.icon}
                                </div>
                            </div>
                            <Revenue
                                isProfit={item.isProfit}
                                changes={item.changes}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex max-md:flex-col items-center justify-between px-4 gap-4 mt-10 max-md:mb-32">
                <div className="w-full md:w-1/4 min-w-[255px] bg-white border border-[#E7E7E7] rounded-[14px] flex flex-col gap-8 p-4 h-[400px] drop-shadow-[6px_6px_54px_#00000010]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[18px]">
                            {lng('salesChannel')}{' '}
                            <InfoSVG width="19" height="19" />
                        </div>
                        <ShowReport />
                    </div>

                    <Revenue
                        isProfit={channelSales[0]?.isProfit}
                        changes={channelSales[0]?.changes}
                    />

                    <div className="flex flex-col gap-6 px-2">
                        {channelSales.map((item, index) => (
                            <div
                                className="flex items-center justify-between text-[#4E4E4E]"
                                key={index}
                            >
                                <h4>{item.title}</h4>
                                <div className="flex items-center gap-4">
                                    <span className="text-black">
                                        {item.qty ? item.qty : '۰'}
                                    </span>
                                    <span className="bg-[#FCFDFD] border border-[#D4D4D4] text-[#2B303466] text-[10px] flex items-center gap-1 px-1 py-[1px] rounded-[5px]">
                                        {item.changes ? item.changes : '۰'}%{' '}
                                        <LittleUpSVG
                                            className={
                                                item.isProfit
                                                    ? '[&>*]:fill-[#00B69B]'
                                                    : ''
                                            }
                                        />
                                        <LittleDownSVG
                                            className={
                                                !item.isProfit
                                                    ? '[&>*]:fill-[#F93C65]'
                                                    : ''
                                            }
                                        />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="w-full md:w-3/4 bg-white border border-[#E7E7E7] rounded-[14px] [&>div:last-child]:!text-[12px] flex flex-col px-5 py-8 h-[400px] drop-shadow-[6px_6px_54px_#00000010]">
                    <div className="flex items-center justify-between pl-5">
                        <div className="flex items-center gap-2 font-semibold text-[20px]">
                            {lng('totalSalesOverTime')}{' '}
                            <InfoSVG width="19" height="19" />
                        </div>
                        <ShowReport />
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart
                            data={areaData}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                        >
                            <defs>
                                <linearGradient
                                    id="colorValue1"
                                    x1="0"
                                    y1="0"
                                    x2="0"
                                    y2="1"
                                >
                                    <stop
                                        offset="0%"
                                        stopColor="#004096"
                                        stopOpacity={0.5}
                                    />
                                    <stop
                                        offset="100%"
                                        stopColor="#42B6F6"
                                        stopOpacity={0}
                                    />
                                </linearGradient>
                            </defs>

                            <XAxis
                                dataKey="name"
                                reversed={true}
                                tickMargin={5}
                            />
                            <YAxis
                                tickMargin={80}
                                tickFormatter={(value) => `${value}IRR`}
                                orientation="right"
                            />
                            <Tooltip
                                content={({ active, payload, label }) => {
                                    if (active && payload && payload.length) {
                                        return (
                                            <div
                                                style={{
                                                    background: '#fff',
                                                    padding: '5px',
                                                    border: '1px solid #ccc',
                                                }}
                                            >
                                                <p>{`مقدار: ${payload[0].value}`}</p>
                                            </div>
                                        )
                                    }
                                    return null
                                }}
                            />

                            <Area
                                type="linear"
                                dataKey="value"
                                stroke="#004096"
                                fill="url(#colorValue1)"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
            <div className="flex max-md:flex-col items-center justify-between px-4 gap-4 mt-10 max-md:mb-32">
                <div className="w-full md:w-1/4 min-w-[255px] bg-white border border-[#E7E7E7] rounded-[14px] flex flex-col gap-8 p-4 h-[400px] drop-shadow-[6px_6px_54px_#00000010]">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-[18px]">
                            {lng('salesChannel')}{' '}
                            <InfoSVG width="19" height="19" />
                        </div>
                        <ShowReport />
                    </div>

                    <Revenue
                        isProfit={channelSales[0]?.isProfit}
                        changes={channelSales[0]?.changes}
                    />

                    <div className="flex flex-col gap-6 px-2">
                        {channelSales.map((item, index) => (
                            <div
                                className="flex items-center justify-between text-[#4E4E4E]"
                                key={index}
                            >
                                <h4>{item.title}</h4>
                                <div className="flex items-center gap-4">
                                    <span className="text-black">
                                        {item.qty ? item.qty : '۰'}
                                    </span>
                                    <span className="bg-[#FCFDFD] border border-[#D4D4D4] text-[#2B303466] text-[10px] flex items-center gap-1 px-1 py-[1px] rounded-[5px]">
                                        {item.changes ? item.changes : '۰'}%{' '}
                                        <LittleUpSVG
                                            className={
                                                item.isProfit
                                                    ? '[&>*]:fill-[#00B69B]'
                                                    : ''
                                            }
                                        />
                                        <LittleDownSVG
                                            className={
                                                !item.isProfit
                                                    ? '[&>*]:fill-[#F93C65]'
                                                    : ''
                                            }
                                        />
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="w-full md:w-3/4 bg-white border border-[#E7E7E7] rounded-[14px] [&>div:last-child]:!text-[12px] flex flex-col px-5 py-8 h-[400px] gap-4 drop-shadow-[6px_6px_54px_#00000010]">
                    <div className="flex items-center justify-between pl-5">
                        <div className="flex items-center gap-2 font-semibold text-[20px]">
                            {lng('totalSalesOverTime')}{' '}
                            <InfoSVG width="19" height="19" />
                        </div>
                        <ShowReport />
                    </div>
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart
                            data={barData}
                            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                            barCategoryGap="20%"
                        >
                            <XAxis dataKey="name" tickMargin={5} />
                            <YAxis
                                orientation="right"
                                tickMargin={80}
                                tickFormatter={(value) => `${value}IRR`}
                            />
                            <Tooltip
                                formatter={(value, name, props) => [
                                    value.toLocaleString('fa-IR'),
                                    name,
                                ]}
                            />

                            <Legend
                                content={({ payload }) => {
                                    const items =
                                        payload && payload.length
                                            ? payload
                                            : legendLabels.map(
                                                  (label, idx) => ({
                                                      value: label,
                                                      color:
                                                          idx === 0
                                                              ? '#004096'
                                                              : idx === 1
                                                                ? '#21DDB8'
                                                                : '#887DFD',
                                                  })
                                              )

                                    return (
                                        <div
                                            style={{
                                                display: 'flex',
                                                gap: 20,
                                                justifyContent: 'center',
                                                direction: 'rtl',
                                            }}
                                        >
                                            {items.map((entry, index) => (
                                                <div
                                                    key={index}
                                                    style={{
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        gap: 8,
                                                    }}
                                                >
                                                    <span
                                                        style={{
                                                            display:
                                                                'inline-block',
                                                            width: 10,
                                                            height: 10,
                                                            borderRadius: '50%',
                                                            backgroundColor:
                                                                entry.color,
                                                        }}
                                                    />
                                                    <span>{entry.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )
                                }}
                            />

                            <Bar
                                dataKey="value1"
                                name={legendLabels[0]}
                                fill="#004096"
                            />
                            <Bar
                                dataKey="value2"
                                name={legendLabels[1]}
                                fill="#21DDB8"
                            />
                            <Bar
                                dataKey="value3"
                                name={legendLabels[2]}
                                fill="#887DFD"
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </>
    )
}

export default ReportPage
