import { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { getSalonCRM } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import moment from 'moment-jalaali'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import OutputSmallMenu from '../../SystemDesign/SmallSelectMenu/OutputSmallMenu'
import ReportPage from '../ReportPage/ReportPage'
import FinancialPage from '../ReportPage/FinancialPage'
import LayerSVG from '../../../../images/dashboardImages/LayerSVG'
import Add from '../../../../images/dashboardImages/Add'
import CategoriesSVG from '../../../../images/dashboardImages/CategoriesSVG'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import StatusSVG from '../../../../images/dashboardImages/StatusSVG'
import TagSVG from '../../../../images/dashboardImages/TagSVG'
import ReserveReportSVG from '../../../../images/dashboardImages/ReserveReportSVG'
import CustomerReportSVG from '../../../../images/dashboardImages/CustomerReportSVG'
import PersonnelReportSVG from '../../../../images/dashboardImages/PersonnelReportSVG'
import Star2SVG from '../../../../images/dashboardImages/Star2SVG'
import BackButtonSVG from '../../../../images/dashboardImages/BackButtonSVG'
import CalendarMinSVG from '../../../../images/dashboardImages/CalendarMinSVG'
import FilterSVG from '../../../../images/dashboardImages/FilterSVG'
import FilterTimePopUp from '../FilterTimePopUp/FilterTimePopUp'
import FilterBranchPopUp from '../FilterBranchPopUp/FilterBranchPopUp'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import TransactionsPage from '../ReportPage/TransactionsPage'
import PersonnelPage from '../ReportPage/PersonnelPage'
import './ReportsDashboard.css'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import BitifoAds from '../BitifoAds/BitifoAds'

const ReportsDashboard = () => {
    const lng = FrontLang('dashboard')
    const { isMobile, finalData, orders, salonID } =
        useContext(BusinessDashboard)
    const dispatch = useDispatch()

    const [pageTitle, setPageTitle] = useState(lng('yourReports'))
    const [filterType, setFilterType] = useState('all')
    const [isReportPage, setIsReportPage] = useState(false)
    const [isFinancial, setIsFinancial] = useState(false)
    const [isTransactions, setIsTransactions] = useState(false)
    const [isPersonnel, setIsPersonnel] = useState(false)
    const [activeReportIndex, setActiveReportIndex] = useState(0)
    const [activeMenuIndex, setActiveMenuIndex] = useState(-1)
    const [isOpenFilter, setIsOpenFilter] = useState(false)
    const [isOpenBranch, setIsOpenBranch] = useState(false)
    const [selected, setSelected] = useState(lng('yearly'))
    const [timeRange, setTimeRange] = useState({
        startTime: null,
        endTime: null,
    })
    const [startTime, setStartTime] = useState(
        timeRange?.startTime || new Date().getTime()
    )
    const [endTime, setEndTime] = useState(
        timeRange?.endTime || new Date().getTime()
    )
    const [filterTypeTime, setFilterTypeTime] = useState(lng('timeRange'))
    const [searchTerm, setSearchTerm] = useState('')
    const [favoritesLoaded, setFavoritesLoaded] = useState(false)
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)
    const [isGoalPopupOpen, setIsGoalPopupOpen] = useState(false)
    const [isGroupingOpen, setIsGroupingOpen] = useState(false)
    const [personnel, setPersonnel] = useState([])
    const [customers, setCustomers] = useState([])
    const [reserves, setReserves] = useState([])
    const [groupingOption, setGroupingOption] = useState('آخرین به‌روزرسانی')
    const groupingOptions = [
        { label: 'آخرین به‌روزرسانی', value: 'latest' },
        { label: 'الف - ی', value: 'aToY' },
        { label: 'ی - الف', value: 'yToA' },
    ]
    const [menuOptions, setMenuOptions] = useState([
        { title: lng('favorites'), count: 0 },
        { title: lng('dashboardFunctionality'), count: 2 },
        { title: lng('purposeSetting'), count: 0 },
    ])

    const [filters, setFilters] = useState({
        category: 'all',
        service: 'all',
        personnel: 'all',
        branch: 'all',
    })

    const handleApplyFilter = (newFilters) => {
        setFilters(newFilters)
        setIsOpenBranch(false)
    }

    const [reportsData, setReportsData] = useState({
        0: [],
        1: [
            {
                title: lng('dashboardFunctionality'),
                caption: lng('YourBusinessPerformanceDashboard'),
                icon: <StatusSVG />,
                updatedAt: '2025-08-09T12:00:00Z',
                isFavorite: false,
            },
            {
                title: lng('onlineStatusReport'),
                caption: lng('onlineSalesAndOnlineCustomerPerformance'),
                icon: <StatusSVG />,
                updatedAt: '2025-08-08T09:30:00Z',
                isFavorite: false,
            },
        ],
        2: [
            {
                title: lng('FinancialReportSummary'),
                caption: lng('GeneralSummaryOfSalesReport'),
                icon: <TagSVG />,
                isFinancial: true,
                updatedAt: '2025-08-07T14:15:00Z',
                isFavorite: false,
            },
            {
                title: lng('FullTransactionReport'),
                caption: lng('FullDescriptionOfTransactionDetails'),
                icon: <TagSVG />,
                isTransactions: true,
                updatedAt: '2025-08-06T11:45:00Z',
                isFavorite: false,
            },
            {
                title: lng('TransactionReportForEachPersonnel'),
                caption: '',
                icon: <TagSVG />,
                isTransactions: true,
                updatedAt: '2025-08-05T16:20:00Z',
                isFavorite: false,
            },
            {
                title: lng('TransactionReportForEachService'),
                caption: '',
                icon: <TagSVG />,
                isTransactions: true,
                updatedAt: '2025-08-04T10:10:00Z',
                isFavorite: false,
            },
        ],
        3: [
            {
                title: lng('GeneralReservationsReport'),
                caption: lng(
                    'OverallSummaryOfReservationsAndFullDetailsIncludingCancellations'
                ),
                icon: <ReserveReportSVG />,
                isTransactions: true,
                updatedAt: '2025-08-03T13:00:00Z',
                isFavorite: false,
            },
            {
                title: lng('ReservationList'),
                caption: lng('CompleteListOfScheduledReservations'),
                icon: <ReserveReportSVG />,
                isTransactions: true,
                updatedAt: '2025-08-02T08:50:00Z',
                isFavorite: false,
            },
            {
                title: lng('CancelledReports'),
                caption: lng('CompleteListOfCanceledReservationsWithReasons'),
                icon: <ReserveReportSVG />,
                isTransactions: true,
                updatedAt: '2025-08-01T15:30:00Z',
                isFavorite: false,
            },
        ],
        4: [
            {
                title: lng('StaffWorkingHours'),
                caption: lng(
                    'AccurateReportingOfWorkingHoursShiftsAndTeamMembers'
                ),
                icon: <PersonnelReportSVG />,
                isPersonnel: true,
                updatedAt: '2025-07-31T12:00:00Z',
                isFavorite: false,
            },
            {
                title: lng('StaffLeaveHours'),
                caption: lng('ReportOnRestAndLeaveTimeOfTeamMembers'),
                icon: <PersonnelReportSVG />,
                isPersonnel: true,
                updatedAt: '2025-07-30T09:15:00Z',
                isFavorite: false,
            },
            {
                title: lng('PersonnelSalaryDetails'),
                caption: lng(
                    'AccurateReportingOfWagesEarnedByTeamMembersInAllBranches'
                ),
                icon: <PersonnelReportSVG />,
                isPersonnel: true,
                updatedAt: '2025-07-29T14:40:00Z',
                isFavorite: false,
            },
            {
                title: lng('PersonnelPerformanceEvaluation'),
                caption: lng('ReviewingCommentsRatings'),
                icon: <PersonnelReportSVG />,
                isPersonnel: true,
                updatedAt: '2025-07-28T11:25:00Z',
                isFavorite: false,
            },
        ],
        5: [
            {
                title: lng('TotalCustomerList'),
                icon: <CustomerReportSVG />,
                isPersonnel: true,
                updatedAt: '2025-07-27T10:00:00Z',
                isFavorite: false,
            },
        ],
    })

    const parseTimeToMinutes = (input) => {
        if (input == null) return 0
        if (typeof input === 'number' && !isNaN(input)) return input
        const s = String(input).trim()
        if (!s) return 0
        if (s.includes(':')) {
            const parts = s.split(':').map((p) => p.trim())
            const hours = Number(parts[0]) || 0
            const minutes = Number(parts[1]) || 0
            return hours * 60 + minutes
        }
        const num = Number(s)
        if (isNaN(num)) return 0
        if (num > 23) return Math.floor(num)
        return Math.floor(num) * 60
    }

    const formatMinutesToHourString = (totalMinutes) => {
        if (totalMinutes == null || isNaN(totalMinutes)) return '-'
        const mins = Math.max(0, Math.floor(totalMinutes))
        const hours = Math.floor(mins / 60)
        const minutes = mins % 60
        return `${hours}${minutes === 0 ? '' : `:${minutes.toString().padStart(2, '0')}`}`
    }

    const getTimeDifference = (startTime, endTime) => {
        if (!startTime || !endTime) {
            console.error('Error: startTime or endTime is undefined!', {
                startTime,
                endTime,
            })
            return 0
        }
        const startTotalMinutes = parseTimeToMinutes(startTime)
        const endTotalMinutes = parseTimeToMinutes(endTime)
        let diffMinutes = endTotalMinutes - startTotalMinutes
        if (diffMinutes < 0) diffMinutes += 24 * 60
        return diffMinutes
    }

    const getTotalWorkingHours = (workingDays) => {
        let totalMinutes = 0
        workingDays.forEach((day) => {
            if (!day.startTime || !day.endTime) return
            totalMinutes += getTimeDifference(day.startTime, day.endTime)
        })
        return totalMinutes
    }

    const calcEmploymentRatePercent = (specialist, order) => {
        if (!order) return 0
        const totalWorkingMinutes = specialist?.Settings?.workingDays
            ? getTotalWorkingHours(specialist.Settings.workingDays)
            : 0
        const totalLeavingMinutes = specialist?.Leaves
            ? getTotalWorkingHours(specialist.Leaves)
            : 0
        const workMinutes = parseTimeToMinutes(
            order?.orderedServices?.[0]?.duration
        )
        const available = totalWorkingMinutes - totalLeavingMinutes
        if (!available || available <= 0) return 0
        const percent = (workMinutes / available) * 100
        return percent.toFixed(2)
    }

    const getAge = (birthDate) => {
        if (!birthDate) return ''
        const today = new Date()
        let age = today.getFullYear() - birthDate.getFullYear()
        const monthDiff = today.getMonth() - birthDate.getMonth()
        if (
            monthDiff < 0 ||
            (monthDiff === 0 && today.getDate() < birthDate.getDate())
        ) {
            age--
        }
        return age
    }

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
        dispatch(getSalonCRM({ salonID }))
    }, [salonID, dispatch])

    useEffect(() => {
        if (
            !finalData?.length ||
            !finalData[0]?.Specialists ||
            !finalData[0]?.CRM?.Customers
        )
            return

        const mappedPersonnel = finalData[0].Specialists?.filter((specialist) =>
            filterByTimeRange(
                moment(Math.floor(specialist.StartTime)),
                timeRange,
                selected || lng('yearly')
            )
        ).map((specialist) => {
            const serviceMatch = finalData[0].Services.find(
                (service) => service._id === specialist?.Services[0]?.serviceID
            )
            const orderMatch = orders.find(
                (order) =>
                    order.orderedServices[0].specialistID === specialist?._id
            )
            const ordersMatch = orders.filter(
                (order) =>
                    order.orderedServices[0].specialistID === specialist?._id
            )
            const totalReservableMinutes = ordersMatch.reduce((sum, order) => {
                const orderMinutes = order.orderedServices.reduce(
                    (innerSum, srv) => {
                        return (
                            innerSum + (parseTimeToMinutes(srv.duration) || 0)
                        )
                    },
                    0
                )
                return sum + orderMinutes
            }, 0)

            const totalWorkingMinutes =
                parseTimeToMinutes(
                    formatMinutesToHourString(
                        getTotalWorkingHours(specialist.Settings.workingDays)
                    )
                ) || 0

            const remainingMinutes =
                totalWorkingMinutes - totalReservableMinutes

            const commissionPercent =
                Math.floor(specialist?.Settings?.commission) || 0

            const totalSalaryRaw = ordersMatch.reduce((sum, order) => {
                return (
                    sum +
                    order.orderedServices.reduce(
                        (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                        0
                    )
                )
            }, 0)

            const totalSalary = totalSalaryRaw * (1 - commissionPercent / 100)

            return {
                personnelName: specialist?.FullName,
                branch: specialist?.branch,
                date: specialist?.StartTime
                    ? moment(Math.floor(specialist?.StartTime)).format(
                          'YYYY/MM/DD'
                      )
                    : '',
                serviceCategory: serviceMatch?.category.name || '-',
                serviceName: specialist?.Services[0]?.name || '-',
                totalReservableHours:
                    remainingMinutes > 0
                        ? formatMinutesToHourString(remainingMinutes)
                        : '0',
                totalWorkingHours:
                    totalWorkingMinutes > 0
                        ? formatMinutesToHourString(totalWorkingMinutes)
                        : '-',
                employmentRatePercent:
                    `${calcEmploymentRatePercent(specialist, orderMatch)}%` ||
                    '-',
                totalLeave: specialist?.Leaves
                    ? formatMinutesToHourString(
                          getTotalWorkingHours(specialist.Leaves)
                      )
                    : '-',
                salary:
                    totalSalaryRaw > 0
                        ? totalSalaryRaw.toLocaleString('fa-IR') + ' تومان'
                        : '-',
                reserves: ordersMatch.length || '-',
                numberOfCustomer: ordersMatch?.length || '-',
                commission: specialist?.Settings?.commission || '-',
                reward: '-',
                totalSalary:
                    totalSalary > 0
                        ? totalSalary.toLocaleString('fa-IR') + ' تومان'
                        : '-',
                customers: orderMatch?.userName || '-',
                newCustomes: orderMatch?.userName || '-',
                cancelled:
                    ordersMatch?.filter((order) => {
                        order.status === 'cancelled'
                    }).length || '-',
                numberOfRaters: '-',
                totalRate: '-',
                comments: '-',
            }
        })

        const mappedCustomers = finalData[0]?.CRM?.Customers?.filter(
            (customer) =>
                filterByTimeRange(
                    customer.JoinTime * 1000,
                    timeRange,
                    selected || lng('yearly')
                )
        ).map((customer) => {
            const customerOrders = orders.filter(
                (order) =>
                    order.userID === customer.userID &&
                    filterByTimeRange(
                        order.startTime * 1000,
                        selected || lng('yearly')
                    )
            )
            const reservesCount = customerOrders.length
            const cancelledCount = customerOrders.filter(
                (order) => order.status === 'cancelled'
            ).length
            const sortedOrders = customerOrders.sort(
                (a, b) => a.startTime - b.startTime
            )
            const firstReserve = sortedOrders[0]?.startTime
                ? moment(sortedOrders[0].startTime * 1000).format(
                      'jYYYY/jMM/jDD'
                  )
                : '-'
            const lastReserve = sortedOrders[sortedOrders.length - 1]?.startTime
                ? moment(
                      sortedOrders[sortedOrders.length - 1].startTime * 1000
                  ).format('jYYYY/jMM/jDD')
                : '-'
            const totalPayments = customerOrders.reduce((sum, order) => {
                return (
                    sum +
                    order.orderedServices.reduce(
                        (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                        0
                    )
                )
            }, 0)

            return {
                customerName: customer.FullName || '-',
                customerAge:
                    customer?.birthDate && !isNaN(customer.birthDate)
                        ? getAge(new Date(customer?.birthDate))
                        : '-',
                customerPhoneNumber: customer.PhoneNumber || '-',
                customerEmail: customer.email || '-',
                addedBy: customer.manuallyDefined ? 'سالن' : 'سیستم',
                firstReserve,
                lastReserve,
                reservesCount: reservesCount || '0',
                canceles: cancelledCount || '0',
                totalPoints: '0',
                date: customer.JoinTime
                    ? moment(customer.JoinTime * 1000).format('jYYYY/jMM/jDD')
                    : '-',
                totalPayments:
                    totalPayments > 0
                        ? totalPayments.toLocaleString('fa-IR') + ' تومان'
                        : '0',
            }
        })

        const filteredPersonnel = mappedPersonnel.filter((p) => {
            if (
                filters.category !== 'all' &&
                p.serviceCategory !== filters.category
            )
                return false
            if (filters.service !== 'all' && p.serviceName !== filters.service)
                return false
            if (
                filters.personnel !== 'all' &&
                p.personnelName !== filters.personnel
            )
                return false
            if (filters.branch !== 'all' && p.branch !== filters.branch)
                return false
            return true
        })

        setPersonnel(filteredPersonnel)
        setCustomers(mappedCustomers)
    }, [finalData, orders, selected, filters])

    useEffect(() => {
        if (!orders?.length || !finalData?.length) return

        let filteredOrders = orders?.filter((order) =>
            filterByTimeRange(
                order.startTime * 1000,
                timeRange,
                selected || lng('yearly')
            )
        )
        filteredOrders = filteredOrders.filter((order) => {
            const service = finalData[0]?.Services?.find(
                (s) => s._id === order.orderedServices[0]?.serviceID
            )
            if (
                filters.category !== 'all' &&
                service?.category.name !== filters.category
            )
                return false
            if (filters.service !== 'all' && service?.name !== filters.service)
                return false
            if (
                filters.personnel !== 'all' &&
                order.orderedServices[0]?.specialistName !== filters.personnel
            )
                return false
            return true
        })

        const isAllReserve = pageTitle === lng('GeneralReservationsReport')
        const isCancelledReserves = pageTitle === lng('CancelledReports')

        if (isCancelledReserves) {
            filteredOrders = filteredOrders?.filter(
                (order) => order.status === 'cancelled'
            )
        }

        if (isAllReserve) {
            const totalServices = filteredOrders?.reduce(
                (sum, order) => sum + order.orderedServices.length,
                0
            )
            const totalValue = filteredOrders?.reduce(
                (sum, order) =>
                    sum +
                    order.orderedServices.reduce(
                        (innerSum, srv) => innerSum + (srv.Price?.value || 0),
                        0
                    ),
                0
            )
            const avgValue = totalValue / (filteredOrders?.length || 1)
            const onlineCount = filteredOrders?.filter(
                (order) => !order.salonManuallyAdded
            ).length
            const cancelCount = filteredOrders?.filter(
                (order) => order.status === 'cancelled'
            ).length
            const uniqueCustomers = new Set(
                filteredOrders?.map((order) => order.userID)
            ).size
            const newCustomers = uniqueCustomers
            const newCustomerPercent =
                (newCustomers / uniqueCustomers) * 100 || 0

            setReserves([
                {
                    branch: '-',
                    reservations: filteredOrders?.length,
                    services: totalServices.toString(),
                    totalValueOfReservations: new Intl.NumberFormat('fa-IR', {
                        maximumFractionDigits: 0,
                    }).format(totalValue),
                    totalValueOfReservationsAvg: new Intl.NumberFormat(
                        'fa-IR',
                        {
                            maximumFractionDigits: 0,
                        }
                    ).format(avgValue),
                    onlineReserve:
                        ((onlineCount / filteredOrders?.length) * 100).toFixed(
                            0
                        ) + '%',
                    canceles:
                        ((cancelCount / filteredOrders?.length) * 100).toFixed(
                            0
                        ) + '%',
                    numberOfCustomers: uniqueCustomers.toString(),
                    newCustomer: newCustomers.toString(),
                    newCustomerPercent: newCustomerPercent.toFixed(0) + '%',
                },
            ])
            return
        }

        const allReserves = filteredOrders?.map((order) => ({
            branch: '-',
            serviceCategory:
                finalData[0]?.Services?.find(
                    (s) => s._id === order.orderedServices[0]?.serviceID
                )?.category?.name || '-',
            services: order.orderedServices.length.toString(),
            totalValueOfReservations: order.orderedServices
                .reduce((sum, srv) => sum + (srv.Price?.value || 0), 0)
                .toLocaleString('fa-IR'),
            totalValueOfReservationsAvg: '-',
            onlineReserve: order.salonManuallyAdded ? '0' : '1',
            canceles: order.status === 'cancelled' ? '1' : '0',
            numberOfCustomers: '1',
            newCustomer: order.userName || '-',
            newCustomerPercent: '-',
            reserveID: order._id,
            customer: order.userName || '-',
            personnel: order.orderedServices[0]?.specialistName || '-',
            status:
                order.status === 'confirmed'
                    ? 'تایید شده'
                    : order.status === 'cancelled'
                      ? 'لغو شده'
                      : order.status === 'pending'
                        ? 'در انتظار تایید'
                        : order.status,
            joinedTime:
                moment(order.startTime * 1000).format('jYYYY/jMM/jDD') || '-',
            reserveDate: moment(order.startTime * 1000).format('jYYYY/jMM/jDD'),
            cancelledDate:
                order.status === 'cancelled'
                    ? moment(order.startTime * 1000).format('jYYYY/jMM/jDD')
                    : '-',
            serviceName: order.orderedServices[0]?.name || '-',
            duration:
                formatMinutesToHourString(
                    order.orderedServices[0]?.duration || order.serviceDuration
                ) || '-',
            registered: order.salonManuallyAdded ? 'مدیر' : 'آنلاین',
            netSales: order.orderedServices
                .reduce((sum, srv) => sum + (srv.Price?.value || 0), 0)
                .toLocaleString('fa-IR'),
            cancelReason: order.notes[0]?.text || '-',
            depositAmount: '-',
            reason: '-',
            reserves: '1',
            value: order.orderedServices
                .reduce((sum, srv) => sum + (srv.Price?.value || 0), 0)
                .toLocaleString('fa-IR'),
            customerID: order.userID,
        }))

        setReserves(allReserves)
    }, [orders, finalData, selected, timeRange, pageTitle, filters])

    const applyFilter = (data) => {
        let filteredData = [...(data || [])]
        if (filterType === 'favorites') {
            filteredData = filteredData.filter((item) => item.isFavorite)
        }
        return filteredData.filter((item) => item.title.includes(searchTerm))
    }

    const getFilteredDataSource = () => {
        const data = reportsData[activeReportIndex] || reportsData[0]
        let filteredData = applyFilter(data)
        const selectedOption = groupingOptions.find(
            (opt) => opt.label === groupingOption
        )
        const sortValue = selectedOption ? selectedOption.value : 'latest'
        let sortedData = [...filteredData]
        switch (sortValue) {
            case 'latest':
                sortedData.sort(
                    (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
                )
                break
            case 'aToY':
                sortedData.sort((a, b) => a.title.localeCompare(b.title))
                break
            case 'yToA':
                sortedData.sort((a, b) => b.title.localeCompare(a.title))
                break
            default:
                break
        }
        return sortedData
    }

    const handleDropdownToggle = () => {
        setIsOpenAddButton((prev) => !prev)
    }

    const reports = [
        { title: lng('allReports') },
        { title: lng('dashboardReport') },
        { title: lng('financialReport') },
        { title: lng('reservesReports') },
        { title: lng('specialistsReports') },
        { title: lng('customersReports') },
    ]

    useEffect(() => {
        const hasData = [1, 2, 3, 4, 5].every(
            (key) => reportsData[key]?.length > 0
        )
        if (hasData) {
            const merged = [
                ...reportsData[1],
                ...reportsData[2],
                ...reportsData[3],
                ...reportsData[4],
                ...reportsData[5],
            ]
            setReportsData((prev) => ({ ...prev, 0: merged }))
            const initialFavoriteCount = merged.filter(
                (r) => r.isFavorite
            ).length
            setMenuOptions((prev) =>
                prev.map((opt) =>
                    opt.title === lng('favorites')
                        ? { ...opt, count: initialFavoriteCount }
                        : opt
                )
            )
        }
    }, [])

    useEffect(() => {
        if (!favoritesLoaded && reportsData[0].length > 0) {
            const storedFavorites =
                JSON.parse(localStorage.getItem('favoriteReports')) || []
            setReportsData((prev) => {
                const updated = { ...prev }
                for (let k = 0; k <= 5; k++) {
                    if (updated[k]) {
                        updated[k] = updated[k].map((item) => ({
                            ...item,
                            isFavorite: storedFavorites.includes(item.title),
                        }))
                    }
                }
                return updated
            })
            setMenuOptions((prev) =>
                prev.map((opt) =>
                    opt.title === lng('favorites')
                        ? { ...opt, count: storedFavorites.length }
                        : opt
                )
            )
            setFavoritesLoaded(true)
        }
    }, [reportsData, favoritesLoaded, lng])

    const handleReportPage = () => setIsReportPage((prev) => !prev)
    const selectReport = (item) => {
        setPageTitle(item.title)
        if (item.isFinancial) setIsFinancial(true)
        else if (item.isTransactions) setIsTransactions(true)
        else if (item.isPersonnel) setIsPersonnel(true)
        else handleReportPage()
    }
    const backBtnHandler = () => {
        setPageTitle(lng('yourReports'))
        if (isFinancial) setIsFinancial(false)
        else if (isTransactions) setIsTransactions(false)
        else if (isPersonnel) setIsPersonnel(false)
        else handleReportPage()
    }
    const filterTimeHandler = () => {
        setIsOpenFilter((prev) => !prev)
    }
    const filterBranchHandler = () => setIsOpenBranch((prev) => !prev)

    const buttons = [
        {
            title:
                isFinancial || isTransactions || isPersonnel
                    ? lng('branch')
                    : lng('filter'),
            icon: <FilterSVG />,
            onclick: filterBranchHandler,
        },
        isFinancial || isTransactions || isPersonnel
            ? { title: lng('yearly'), icon: <FilterSVG /> }
            : null,
        {
            title:
                isFinancial || isTransactions || isPersonnel
                    ? lng('last5Years')
                    : lng('last30Days'),
            icon: <CalendarMinSVG />,
            onclick: filterTimeHandler,
        },
        {
            title: lng('back'),
            icon: <BackButtonSVG />,
            onclick: backBtnHandler,
        },
    ].filter(Boolean)

    const times = [
        { title: lng('daily') },
        { title: lng('weekly') },
        { title: lng('monthly') },
        { title: lng('seasonly') },
        { title: lng('yearly') },
    ]

    const toggleFavorite = (item) => {
        setReportsData((prev) => {
            const updatedData = { ...prev }
            let categoryKey = -1
            let categoryIndex = -1
            for (let k = 1; k <= 5; k++) {
                const idx = updatedData[k]?.findIndex(
                    (r) => r.title === item.title
                )
                if (idx !== -1) {
                    categoryKey = k
                    categoryIndex = idx
                    break
                }
            }
            if (categoryKey !== -1) {
                const newFavoriteStatus =
                    !updatedData[categoryKey][categoryIndex].isFavorite
                updatedData[categoryKey][categoryIndex] = {
                    ...updatedData[categoryKey][categoryIndex],
                    isFavorite: newFavoriteStatus,
                }
            }

            const allReports = [...updatedData[0]]
            const reportIndex = allReports.findIndex(
                (r) => r.title === item.title
            )
            if (reportIndex !== -1) {
                allReports[reportIndex] = {
                    ...allReports[reportIndex],
                    isFavorite: !allReports[reportIndex].isFavorite,
                }
                updatedData[0] = allReports

                const favoriteCount = allReports.filter(
                    (r) => r.isFavorite
                ).length
                setMenuOptions((prevMenu) =>
                    prevMenu.map((opt) =>
                        opt.title === lng('favorites')
                            ? { ...opt, count: favoriteCount }
                            : opt
                    )
                )

                const newFavorites = allReports
                    .filter((r) => r.isFavorite)
                    .map((r) => r.title)
                localStorage.setItem(
                    'favoriteReports',
                    JSON.stringify(newFavorites)
                )
            }

            return updatedData
        })
    }

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (isGroupingOpen && !e.target.closest('.max-md\\:hidden')) {
                setIsGroupingOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [isGroupingOpen])

    return (
        <>
            <div
                onClick={filterTimeHandler}
                className={isOpenFilter ? 'OverlayMori !z-[70]' : ''}
            ></div>
            <div
                onClick={filterBranchHandler}
                className={isOpenBranch ? 'OverlayMori !z-[70]' : ''}
            ></div>
            {isOpenFilter && (
                <FilterTimePopUp
                    filterTimeHandler={filterTimeHandler}
                    setSelected={setSelected}
                    setTimeRange={setTimeRange}
                    startTime={startTime}
                    setStartTime={setStartTime}
                    endTime={endTime}
                    setEndTime={setEndTime}
                    filterTypeTime={filterTypeTime}
                    setFilterTypeTime={setFilterTypeTime}
                />
            )}
            {isOpenBranch && (
                <FilterBranchPopUp
                    filterBranchHandler={filterBranchHandler}
                    pageTitle={pageTitle}
                    onApply={handleApplyFilter}
                />
            )}
            {isOpenAddButton && (
                <div
                    onClick={handleDropdownToggle}
                    className="fixed top-0 left-0 w-full h-screen !z-[5] opacity-0"
                ></div>
            )}

            <div
                className={`absolute pb-10 ${isMobile ? 'w-full top-[15%]' : 'w-[82%] right-[16%] top-[12%]'}`}
            >
                {isGoalPopupOpen && (
                    <FullScreenPopUp className="overflow-y-auto">
                        <BitifoAds setIsGoalPopupOpen={setIsGoalPopupOpen} />
                    </FullScreenPopUp>
                )}
                <div className="w-full min-h-screen">
                    <div className="h-[60px] lg:h-[70px] rounded-[10px] flex items-center justify-between bg-[#EBF4FF] mx-4 mt-8 py-2 px-5 sticky top-28 z-[39]">
                        <h2 className="text-[16px] lg:text-[20px] text-[#292D32] font-bold">
                            {pageTitle}
                        </h2>
                        {isReportPage ||
                        isFinancial ||
                        isTransactions ||
                        isPersonnel ? (
                            <div className="flex items-center gap-2">
                                {buttons.map((item, index) =>
                                    (isFinancial ||
                                        isTransactions ||
                                        isPersonnel) &&
                                    item.title === lng('yearly') &&
                                    !isMobile ? (
                                        <div className="relative" key={index}>
                                            <button
                                                onClick={handleDropdownToggle}
                                                className={`bg-white text-[11px] md:text-[16px] font-medium text-darkGray flex items-center justify-center gap-2 p-1 rounded-[10px] ${isMobile ? 'w-[64px] h-[32px]' : 'h-[40px] w-[120px]'} px-[8px]`}
                                            >
                                                {selected || lng('yearly')}
                                                <ArrowBottomSVG
                                                    width="15"
                                                    height="15"
                                                    className="[&>*]:fill-[#292D32]"
                                                    style={{
                                                        transform:
                                                            isOpenAddButton
                                                                ? 'rotate(180deg)'
                                                                : 'rotate(0deg)',
                                                        transition:
                                                            'transform 0.3s ease',
                                                    }}
                                                />
                                            </button>
                                            {isOpenAddButton && (
                                                <div
                                                    className={`absolute right-0 bg-white shadow-md rounded-[10px] ${isMobile ? 'w-[80px] top-[40px] text-[11px]' : ' w-[120px] top-[44px]'} z-[39] px-2`}
                                                >
                                                    <ul className="py-2.5">
                                                        {times?.map(
                                                            (item, i) => (
                                                                <label
                                                                    key={i}
                                                                    htmlFor={`times-${i}`}
                                                                    onClick={() => {
                                                                        setSelected(
                                                                            item.title
                                                                        )
                                                                        setIsOpenAddButton(
                                                                            false
                                                                        )
                                                                        setFilterTypeTime(
                                                                            lng(
                                                                                'timeSet'
                                                                            )
                                                                        )
                                                                        setTimeRange(
                                                                            {
                                                                                startTime:
                                                                                    null,
                                                                                endTime:
                                                                                    null,
                                                                            }
                                                                        )
                                                                    }}
                                                                    className="p-1 md:p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] flex items-center gap-2"
                                                                >
                                                                    <input
                                                                        type="radio"
                                                                        name="times"
                                                                        id={`times-${i}`}
                                                                        className="cursor-pointer"
                                                                        checked={
                                                                            selected ===
                                                                            item.title
                                                                        }
                                                                        onChange={() => {}}
                                                                    />
                                                                    {item.title}
                                                                </label>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>
                                    ) : (
                                        <div
                                            key={index}
                                            onClick={item.onclick}
                                            className={`px-2 md:px-4 py-2 rounded-[10px] flex items-center whitespace-nowrap gap-2 cursor-pointer ${index === 1 || (index === 2 && isFinancial) || isTransactions || isPersonnel ? 'max-md:hidden' : ''} ${index === 0 ? 'bg-primary text-white' : 'bg-[#FCFCFC]'}`}
                                        >
                                            <h5 className="max-md:hidden">
                                                {item.title}
                                            </h5>
                                            {item.icon}
                                        </div>
                                    )
                                )}
                            </div>
                        ) : (
                            <OutputSmallMenu />
                        )}
                    </div>

                    {isReportPage ? (
                        <>
                            <div className="my-4 px-4 rounded-[10px] w-[140px] h-[40px] flex items-center justify-between cursor-pointer bg-white mx-auto drop-shadow-[6px_6px_54px_#00000010] md:hidden">
                                <h5 className="text-[14px] block">
                                    {lng('last30Days')}
                                </h5>
                                <CalendarMinSVG className="w-6 h-6 block" />
                            </div>
                            <ReportPage
                                timeRange={timeRange}
                                selected={selected}
                                filterByTimeRange={filterByTimeRange}
                                filters={filters}
                            />
                        </>
                    ) : isFinancial ? (
                        <FinancialPage
                            pageTitle={pageTitle}
                            handleDropdownToggle={handleDropdownToggle}
                            setSelected={setSelected}
                            isOpenAddButton={isOpenAddButton}
                            selected={selected}
                            filterTimeHandler={filterTimeHandler}
                            backBtnHandler={backBtnHandler}
                            personnel={personnel}
                            timeRange={timeRange}
                            setTimeRange={setTimeRange}
                            filterByTimeRange={filterByTimeRange}
                            handleApplyFilter={handleApplyFilter}
                            filters={filters}
                        />
                    ) : isTransactions ? (
                        <TransactionsPage
                            pageTitle={pageTitle}
                            handleDropdownToggle={handleDropdownToggle}
                            setSelected={setSelected}
                            isOpenAddButton={isOpenAddButton}
                            selected={selected}
                            reportType={activeReportIndex}
                            filterTimeHandler={filterTimeHandler}
                            backBtnHandler={backBtnHandler}
                            reserves={reserves}
                            isAllReserve={
                                pageTitle === lng('GeneralReservationsReport')
                            }
                            isReserveList={pageTitle === lng('ReservationList')}
                            isCancelledReserves={
                                pageTitle === lng('CancelledReports')
                            }
                        />
                    ) : isPersonnel ? (
                        <PersonnelPage
                            pageTitle={pageTitle}
                            handleDropdownToggle={handleDropdownToggle}
                            setSelected={setSelected}
                            isOpenAddButton={isOpenAddButton}
                            selected={selected}
                            filterTimeHandler={filterTimeHandler}
                            backBtnHandler={backBtnHandler}
                            personnel={personnel}
                            customers={customers}
                            timeRange={timeRange}
                            filterByTimeRange={filterByTimeRange}
                        />
                    ) : (
                        <div
                            className={`w-full flex max-md:flex-col mt-10 gap-5 px-5 items-stretch ${isMobile ? 'flex-col mb-32' : 'justify-between'}`}
                        >
                            <div className="border-[1px] border-[#E7E7E7] rounded-xl p-[24px] min-h-[317px] md:w-[36%] h-max">
                                <div className="flex justify-between items-center">
                                    <div className="flex items-center gap-1 lg:gap-2">
                                        <LayerSVG
                                            width="20"
                                            height="20"
                                            fill="#21DDB8"
                                        />
                                        <p className="text-[14px] max-md:text-[18px] xl:text-[20px] font-medium text-[#292D32]">
                                            {lng('reportsList')}
                                        </p>
                                    </div>
                                    {/* <button className="bg-[#F3F8FF] rounded-2xl flex gap-1 items-center p-1 px-2 pl-3">
                                        <Add
                                            width="20"
                                            height="20"
                                            stroke="#004096"
                                        />
                                        <span className="text-[14px] font-normal text-primary">
                                            {lng('add')}
                                        </span>
                                    </button> */}
                                </div>
                                <ul className="mt-4 text-[14px] lg:text-[18px] text-[#292D32] [&>li:last-child]:!border-b-transparent">
                                    <li
                                        onClick={() => {
                                            setActiveMenuIndex(-1)
                                            setFilterType('all')
                                            setActiveReportIndex(0)
                                        }}
                                        className={`px-2 rounded-[10px] cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5] ${activeMenuIndex === -1 ? 'bg-[#F8F8F8]' : 'bg-[#FEFEFE]'}`}
                                    >
                                        <div className="flex justify-between items-center w-full">
                                            <p className="text-[14px] lg:text-[18px]">
                                                {lng('allReports')}
                                            </p>
                                            <span
                                                className={`rounded-[5px] text-[14px] px-[8px] py-[2px] ${activeMenuIndex === -1 ? 'bg-[#F3F8FF] text-primary' : 'bg-[#F8F8F8] text-[#4E4E4E]'}`}
                                            >
                                                {reportsData[0]?.length || 0}
                                            </span>
                                        </div>
                                    </li>
                                    {menuOptions.map((item, index) => (
                                        <li
                                            key={index}
                                            onClick={() => {
                                                setActiveMenuIndex(index)
                                                if (index === 2) {
                                                    setIsGoalPopupOpen(true)
                                                    setActiveMenuIndex(-1)
                                                    setFilterType('all')
                                                    setActiveReportIndex(0)
                                                } else if (index === 1) {
                                                    setFilterType('all')
                                                    setActiveMenuIndex(1)
                                                    setActiveReportIndex(1)
                                                } else {
                                                    setFilterType(
                                                        index === 0
                                                            ? 'favorites'
                                                            : 'all'
                                                    )
                                                    setActiveReportIndex(0)
                                                }
                                            }}
                                            className={`px-2 rounded-[10px] cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5] ${activeMenuIndex === index ? 'bg-[#F8F8F8]' : 'bg-[#FEFEFE]'}`}
                                        >
                                            <div className="flex justify-between items-center w-full">
                                                <p>{item.title}</p>
                                                <span
                                                    className={`rounded-[5px] text-[14px] px-[8px] py-[2px] ${activeMenuIndex === index ? 'bg-[#F3F8FF] text-primary' : 'bg-[#F8F8F8] text-[#4E4E4E]'}`}
                                                >
                                                    {index === 0
                                                        ? item.count
                                                        : item.title ==
                                                            lng(
                                                                'dashboardFunctionality'
                                                            )
                                                          ? 2
                                                          : 0}
                                                </span>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="md:w-[67%] bg-[#F6F6F6] rounded-[12px] p-5 overflow-hidden">
                                <div className="flex items-center justify-between">
                                    <div
                                        className={`flex items-center bg-[#FEFEFE] border border-[#E7E7E7] ${isMobile ? 'w-full' : 'w-[55%]'} h-9 px-3 rounded-[10px]`}
                                    >
                                        <div className="w-5 h-5">
                                            <SearchIconSVG
                                                width="20"
                                                height="20"
                                                className="stroke-[#575757]"
                                            />
                                        </div>
                                        <input
                                            className="text-[14px] px-2 bg-transparent placeholder:text-[#808080]"
                                            type="text"
                                            placeholder={lng('search')}
                                            value={searchTerm}
                                            onChange={(e) =>
                                                setSearchTerm(e.target.value)
                                            }
                                        />
                                    </div>
                                    <div
                                        className="max-md:hidden w-[120px] flex justify-between items-center px-2 rounded-[10px] bg-[#FEFEFE] border border-[#E7E7E7] h-9 text-[#4E4E4E] cursor-pointer relative"
                                        onClick={() =>
                                            setIsGroupingOpen((prev) => !prev)
                                        }
                                    >
                                        <h3 className="text-[12px] text-[#4E4E4E]">
                                            {groupingOption}
                                        </h3>
                                        <CategoriesSVG className="w-4 h-4" />
                                        {isGroupingOpen && (
                                            <div className="absolute top-[100%] right-0 bg-white shadow-md rounded-[10px] w-[120px] z-[38] mt-1">
                                                {groupingOptions.map(
                                                    (option, index) => (
                                                        <div
                                                            key={index}
                                                            onClick={() => {
                                                                setGroupingOption(
                                                                    option.label
                                                                )
                                                            }}
                                                            className="p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929] text-[12px]"
                                                        >
                                                            {option.label}
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="w-full overflow-x-auto pb-2 rtl mt-10 scrollable-element">
                                    <div className="flex items-center justify-between min-w-[602px]">
                                        {reports.map((item, index) => (
                                            <div
                                                key={index}
                                                onClick={() => {
                                                    setActiveReportIndex(index)
                                                    setFilterType('all')
                                                    setActiveMenuIndex(
                                                        index === 1 ? 1 : -1
                                                    )
                                                }}
                                                className={`text-[#292D32] cursor-pointer text-[13px] md:text-[15px] whitespace-nowrap py-2 px-3 ${activeReportIndex === index ? 'rounded-full bg-primary text-white' : ''}`}
                                            >
                                                {item.title}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-2 mt-5">
                                    <div className="flex flex-col gap-2 mt-5">
                                        {getFilteredDataSource().length > 0 ? (
                                            getFilteredDataSource().map(
                                                (item, index) => (
                                                    <div
                                                        key={index}
                                                        className="h-[88px] w-full flex items-center justify-between px-5 bg-white border border-[#E7E7E7] rounded-xl cursor-pointer"
                                                        onClick={() => {
                                                            selectReport(item)
                                                            item.isFinancial
                                                                ? setIsFinancial(
                                                                      true
                                                                  )
                                                                : item.isTransactions
                                                                  ? setIsTransactions(
                                                                        true
                                                                    )
                                                                  : item.isPersonnel
                                                                    ? setIsPersonnel(
                                                                          true
                                                                      )
                                                                    : null
                                                        }}
                                                    >
                                                        <div className="flex items-center gap-2 w-full">
                                                            <div className="w-[46px] h-[46px] bg-[#F6F6F6] rounded-[5px] flex items-center justify-center">
                                                                {item.icon}
                                                            </div>
                                                            <div className="flex flex-col gap-1">
                                                                <h3 className="text-[12px] lg:text-[14px]">
                                                                    {item.title}
                                                                </h3>
                                                                <h4 className="text-[#4E4E4E] text-[12px] lg:text-[14px]">
                                                                    {
                                                                        item.caption
                                                                    }
                                                                </h4>
                                                            </div>
                                                        </div>
                                                        <div
                                                            onClick={(e) => {
                                                                e.stopPropagation()
                                                                toggleFavorite(
                                                                    item
                                                                )
                                                            }}
                                                            className={`cursor-pointer ${
                                                                item.isFavorite
                                                                    ? '[&>svg]:!fill-yellow-400 [&>svg>path]:!stroke-yellow-400'
                                                                    : ''
                                                            }`}
                                                        >
                                                            <Star2SVG />
                                                        </div>
                                                    </div>
                                                )
                                            )
                                        ) : (
                                            <div className="text-center flex flex-col items-center justify-center gap-1 mb-10">
                                                {filterType === 'favorites' &&
                                                !searchTerm ? (
                                                    <>
                                                        <Star2SVG
                                                            width={60}
                                                            height={60}
                                                        />
                                                        <span className="text-[#141414] mt-4">
                                                            {lng(
                                                                'noFavoritedReports'
                                                            )}
                                                        </span>
                                                        <span className="text-[#141414] text-[12px]">
                                                            {lng(
                                                                'favoriteAReportToShowHere'
                                                            )}
                                                        </span>
                                                    </>
                                                ) : (
                                                    <div className="flex flex-col items-center [&>svg>*]:!fill-[#000] gap-1">
                                                        <SearchIconSVG
                                                            width={60}
                                                            height={60}
                                                        />
                                                        <span className="text-[#141414] mt-4">
                                                            {lng(
                                                                'noReportFound'
                                                            )}
                                                        </span>
                                                        <span className="text-[#141414] text-[12px]">
                                                            {lng(
                                                                'pleaseSearchForAnotherPhrase'
                                                            )}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default ReportsDashboard
