import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import './LeftSidePopUpSelectCustomer.css'
//SVGS
import ArrowRightCircleSVG from '../../../../images/dashboardImages/ArrowRightCircleSVG'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import AddCircleSVG from '../../../../images/dashboardImages/AddCircleSVG'
import CloseCircle from '../../../../images/dashboardImages/CloseCircle'
//COMPONENTS
import LeftSidePopUpNewCustomer from '../../CalendarDashboard-Components/LeftSidePopUpNewCustomer/LeftSidePopUpNewCustomer'
import LeftSidePopUp from '../../../Public/LeftSidePopUp/LeftSidePopUp'
import Loading from '../../../Public/Loading/Loading'

//FUNCS
import FrontLang from '../../../../Funcs/Langs/FrontLang'

//REDUX
import { useDispatch, useSelector } from 'react-redux'
import {
    getSalonCRM,
    getSalonSpecialist,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'

const LeftSidePopUpSelectCustomer = ({
    handleOpenSelectCustomer,
    handleOpenPopUp,
    handleSelectCustomer,
    mainState,
    isMobile,
}) => {
    const lng = FrontLang('dashboard')
    const params = useSearchParams()
    const salonID = params.get('salonID')
    const dispatch = useDispatch()
    const Data = {
        salonID,
    }

    useEffect(() => {
        dispatch(getSalonCRM(Data))
    }, [])

    const [openNewCustomer, setOpenNewCustomer] = useState(false)

    const [query, setQuery] = useState('')

    const handleNewCustomer = () => {
        setOpenNewCustomer((prev) => !prev)
    }

    const [customers, setCustomers] = useState([
        {
            ID: 1,
            name: lng('Narges'),
            lastName: lng('Abbasi'),
            emailAddress: 'narges@gmail.com',
            imagePreview: '/icon/page/NargesAbbasi.png',
        },
        {
            ID: 2,
            name: lng('Elham'),
            lastName: lng('Miri'),
            emailAddress: 'Elham@gmail.com',
            imagePreview: '/icon/page/ElhamMiri.png',
        },
        {
            ID: 3,
            name: lng('Shamim'),
            lastName: lng('Moradi'),
            emailAddress: 'shamim@gmail.com',
            imagePreview: '/icon/page/ShamimMoradi.png',
        },
    ])

    console.log(mainState)

    const filteredCRM = mainState?.CRM?.Customers?.filter(
        (crm) => crm.FirstName?.includes(query) || crm.LastName?.includes(query)
    )
    console.log(filteredCRM)
    if (!filteredCRM) return <Loading />
    return (
        <div className={`${isMobile ? '' : ''}`}>
            <div className="p-4 mx-auto w-full relative flex flex-col items-center">
                <div className="flex items-center w-full justify-between">
                    <div
                        onClick={handleOpenSelectCustomer}
                        className="cursor-pointer"
                    >
                        <ArrowRightCircleSVG
                            width="35"
                            height="35"
                            stroke="#004096"
                        />
                    </div>
                    <p className="font-bold mb-3 text-center h-[28px] text-darkGray text-[18px] leading-[37px]">
                        {lng('customerChoice')}
                    </p>
                    <div
                        className="cursor-pointer m-3 flex justify-end "
                        onClick={() => {
                            handleOpenPopUp()
                        }}
                    >
                        <CloseCircle width="35" height="35" stroke="#004096" />
                    </div>
                </div>

                <div className="w-full h-[40px] border bg-transparent border-grayLight rounded-[10px] my-8 flex items-center gap-5 px-4 mx-4">
                    <SearchIconSVG width="24" height="24" className="stroke-[#575757] cursor-pointer" />
                    <input
                        className="bg-transparent "
                        type="text"
                        placeholder={lng('customerSearch')}
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                <button
                    onClick={handleNewCustomer}
                    className="flex cursor-pointer gap-5 items-center justify-center mx-auto w-[181px] h-[35px] rounded-[10px] hover:bg-lightIndigo"
                >
                    <AddCircleSVG width="25" height="25" />
                    <span className="text-primary">{lng('newCustomer')}</span>
                </button>
                <div className="w-full h-[2px] bg-midSlate mx-3 my-5"></div>
                <ul className="w-full mx-4">
                    {filteredCRM?.map((item) => (
                        <li
                            key={item._id}
                            onClick={() => handleSelectCustomer(item)}
                            className={`cursor-pointer w-full mt-2  ${isMobile ? 'h-[50px]' : 'h-[60px]'} bg-lightIndigo rounded-[10px] gap-5 px-5 flex items-center`}
                        >
                            <div
                                className={`${isMobile ? 'w-[30px] h-[30px]' : 'w-[40px] h-[40px]'} border-[1px] border-primary rounded-full`}
                            >
                                <img
                                    className="max-w-full max-h-full"
                                    src={item.imagePreview}
                                />
                            </div>
                            <div className="text-darkGray text-[12px]">
                                <span>{item.FirstName}</span>
                                <span> </span>
                                <span>{item.LastName}</span>
                                <p>{item.email}</p>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
            {openNewCustomer ? (
                <LeftSidePopUp
                    isMobile={isMobile}
                    handleOpenPopUp={handleOpenPopUp}
                >
                    <LeftSidePopUpNewCustomer
                        salonID={salonID}
                        customers={customers}
                        setCustomers={setCustomers}
                        handleNewCustomer={handleNewCustomer}
                        isMobile={isMobile}
                    />
                </LeftSidePopUp>
            ) : null}
        </div>
    )
}

export default LeftSidePopUpSelectCustomer
