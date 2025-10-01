import { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import MessageSVG from '../../../../../images/dashboardImages/MessageSvg'
import Loading from '../../../../Public/Loading/Loading'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import './CustomerMember.css'
import ImageProfile from '../../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import { getSalonCRM } from '../../../../../redux/UserPanel/Salon/SalonUserPanelAction'

const CustomerMemberPage = ({
    SelectedMember,
    setSelectedMember,
    page,
    searchQuery,
    canceledPage,
    customerPanelHandler,
    CustomerNameHandler,
    CustomerJoinTimeHandler,
    flag,
}) => {
    const {
        finalData,
        isMobile,
        filterStatus,
        refreshCRM,
        userRole,
        userAccess,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [dropDownToggle, setDropDownToggle] = useState('')
    const [filteredData, setFilteredData] = useState([])
    const dispatch = useDispatch()

    const selectMemberHandler = (e, item) => {
        if (e.target.checked) {
            setSelectedMember([...SelectedMember, item])
        } else {
            const newFilteredList = SelectedMember.filter(
                (member) => member._id !== item._id
            )
            setSelectedMember(newFilteredList)
        }
    }

    const filterSelector = () => {
        if (canceledPage) {
            if (filterStatus === '') {
                return finalData[0]?.CRM?.Customers?.filter((customer) =>
                    customer.userName?.includes(searchQuery)
                )
            } else if (filterStatus === 'alphabet') {
                return finalData[0]?.CRM?.Customers?.sort((a, b) =>
                    a.userName.localeCompare(b.userName, 'fa')
                )
            }
        } else {
            if (filterStatus === '') {
                return finalData[0]?.CRM?.Customers?.filter((customer) =>
                    customer.FullName?.includes(searchQuery)
                )
            } else if (filterStatus === 'alphabet') {
                return finalData[0]?.CRM?.Customers?.sort((a, b) =>
                    a.FullName.localeCompare(b.FullName, 'fa')
                )
            } else if (filterStatus === 'alphabetDesc') {
                return finalData[0]?.CRM?.Customers?.sort((a, b) =>
                    b.FullName.localeCompare(a.FullName, 'fa')
                )
            }
        }

        if (filterStatus === 'latestCustomers') {
            return finalData[0]?.CRM?.Customers?.sort((a, b) =>
                a.JoinTime < b.JoinTime ? 1 : -1
            )
        } else if (filterStatus === 'oldestCustomers') {
            return finalData[0]?.CRM?.Customers?.sort((a, b) =>
                a.JoinTime > b.JoinTime ? 1 : -1
            )
        }
    }

    useEffect(() => {
        const data = filterSelector()

        setFilteredData(data)
    }, [refreshCRM, filterStatus, searchQuery, finalData, canceledPage])
    useEffect(() => {
        dispatch(getSalonCRM)
    }, [refreshCRM])

    console.log('All customers:', finalData[0]?.CRM?.Customers, finalData)
    console.log('Search query:', searchQuery)

    if (!filteredData) {
        return <Loading />
    }

    if (filteredData.length === 0) {
        return <p>هیچ مشتری ثبت نشده است</p>
    } else {
        return (
            <div>
                <div
                    onClick={(e) => setDropDownToggle('')}
                    className={`${dropDownToggle && 'w-full h-full fixed top-0 left-0'}`}
                ></div>
                <div
                    className={`w-full flex items-center justify-between text-primary text-[14px] font-bold select-none py-5 pr-3 ${isMobile ? 'hidden' : 'pl-3'}`}
                >
                    <div
                        className={`flex ${isMobile ? 'w-full' : 'min-w-[240px]'} gap-3 items-center`}
                    >
                        <span className="min-w-6 min-h-6" />
                        <p
                            className="text-primary cursor-pointer"
                            onClick={CustomerNameHandler}
                        >
                            {lng('CustomerName')}
                        </p>
                    </div>
                    {(userRole === 'owner' ||
                        (userRole === 'specialist' &&
                            userAccess === 'fullAccess')) && (
                        <div
                            className={`w-[180px] flex flex-col items-center text-[12px] ${isMobile ? 'hidden' : ''}`}
                        >
                            <p>{lng('Contacts')}</p>
                        </div>
                    )}
                    <div
                        className={`w-[90px] flex items-center justify-center text-[12px] ${isMobile ? 'hidden' : ''}`}
                    >
                        <p>{lng('view')}</p>
                    </div>
                    <div
                        className={`w-[90px] flex items-center justify-center text-[12px] ${isMobile ? 'hidden' : ''}`}
                    >
                        <p>{lng('discount')}</p>
                    </div>
                    <div
                        className={`w-[157px] flex items-center justify-center text-[12px] ${isMobile ? 'hidden' : ''}`}
                    >
                        <p
                            className="cursor-pointer"
                            onClick={CustomerJoinTimeHandler}
                        >
                            {lng('membershipDate')}
                        </p>
                    </div>
                    {page === 'customersWithGiftCard' && (
                        <div className="w-[90px] flex items-center justify-center text-[12px]">
                            <p>{lng('message')}</p>
                        </div>
                    )}
                    {page === 'customerFeedbacks' && (
                        <div className="w-[90px] flex items-center justify-center text-[12px]">
                            <p
                                className="cursor-pointer"
                                onClick={CustomerJoinTimeHandler}
                            >
                                {lng('feedbacks')}
                            </p>
                        </div>
                    )}
                </div>

                <ul
                    className={`w-full flex flex-col items-center justify-between [&>li:odd]:bg-[#fcfcfc] ${isMobile ? 'mb-10' : ''}`}
                >
                    {filteredData?.map((item) => (
                        <li
                            key={item._id}
                            className={`w-full flex items-center justify-between text-darkGray py-5 pr-3 ${isMobile ? '' : 'pl-3'} text-[14px]`}
                        >
                            <div
                                className={`flex ${isMobile ? 'w-full' : 'min-w-[240px]'} cursor-pointer gap-3 items-center p-2 rounded-[8px] hover:bg-[#E7EFFA]`}
                            >
                                <input
                                    type="checkbox"
                                    id={`check-${item._id}`}
                                    // id={`check-${item._id || item.id}`}
                                    className="hidden peer"
                                    onChange={(e) =>
                                        selectMemberHandler(e, item)
                                    }
                                />
                                <label
                                    htmlFor={`check-${item._id}`}
                                    // htmlFor={`check-${item._id || item.id}`}
                                    className="min-w-6 min-h-6 rounded-lg border-2 border-[#717171] cursor-pointer peer-checked:!border-primary"
                                ></label>
                                <div
                                    onClick={() =>
                                        customerPanelHandler(item.userID)
                                    }
                                    className="flex items-center gap-2 w-full"
                                >
                                    <div className="flex items-center text-[#292929] font-normal">
                                        <div className="w-12 h-12 flex items-center">
                                            {item.imageSrc ? (
                                                <img
                                                    className="w-full h-full rounded-full border-primary border-[1px] "
                                                    src={item.imageSrc}
                                                    alt=""
                                                />
                                            ) : (
                                                <ImageProfile className="!mt-0" />
                                            )}
                                        </div>
                                        <span>{item.FullName}</span>{' '}
                                    </div>
                                </div>
                            </div>
                            {(userRole === 'owner' ||
                                (userRole === 'specialist' &&
                                    userAccess === 'fullAccess')) && (
                                <div
                                    className={`w-[180px] h-12 flex flex-col items-center text-[10px]
                                ${isMobile ? 'hidden' : ''}`}
                                >
                                    <span>{item.PhoneNumber || '-'}</span>
                                    <span>{item.email || '-'}</span>
                                </div>
                            )}
                            <div
                                className={`w-[90px] flex flex-col items-center text-[10px]
                                ${isMobile ? 'hidden' : ''}`}
                            >
                                <span>{item.score || '-'}</span>
                            </div>
                            <div
                                className={`w-[90px] flex flex-col items-center text-[10px] 
                                ${isMobile ? 'hidden' : ''}`}
                            >
                                <span>{item.discount || '-'}</span>
                            </div>

                            <div
                                className={`w-[157px] py-2 flex flex-col items-center text-[10px] bg-[#F8F8F8] rounded-[10px]
                                ${isMobile ? 'hidden' : ''}`}
                            >
                                <h4 className="font-normal text-[14px]">
                                    {item.JoinTime
                                        ? new Intl.DateTimeFormat('fa-IR', {
                                              year: 'numeric',
                                              month: 'long',
                                              day: 'numeric',
                                          }).format(
                                              new Date(item.JoinTime * 1000)
                                          )
                                        : '-'}
                                </h4>
                            </div>
                            {page === 'customersWithGiftCard' ? (
                                <div className="w-[90px] flex  flex-col items-center text-[10px]">
                                    <span>
                                        <MessageSVG />
                                    </span>
                                </div>
                            ) : null}
                            {page === 'customerFeedbacks' ? (
                                <div
                                    onClick={() =>
                                        setDropDownToggle(item?.feedback)
                                    }
                                    className={`w-[90px] flex relative flex-col items-center text-[10px]`}
                                >
                                    <p className="">{item?.feedback}</p>
                                    {dropDownToggle === item.feedback ? (
                                        <span className="py-3 px-1 text-white bg-[#FF2055] z-50 absolute  top-4 right-[10px] w-[187px] h-[86px] rounded-[20px] rounded-tr-none">
                                            {item?.feedback} بسیار عالی بود. ,
                                            رضایت داشتم
                                        </span>
                                    ) : null}
                                </div>
                            ) : null}
                        </li>
                    ))}
                </ul>
            </div>
        )
    }
}

export default CustomerMemberPage
