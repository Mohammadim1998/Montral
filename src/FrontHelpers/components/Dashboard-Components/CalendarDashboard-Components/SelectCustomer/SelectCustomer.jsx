import React, { useContext, useState } from 'react'
import AddCircleSVG2 from '../../../../images/dashboardImages/AddCircleSVG2'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ImageProfile from '../../HeaderDashboard-Components/ImageProfile/ImageProfile'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import NewCustomerPopUp from '../../CustomersDashboard-Components/NewCustomerPopUp/NewCustomerPopUp'

const SelectCustomer = ({
    handleOpenSelectCustomer,
    setSelectedCustomer,
    selectedCustomer,
    setIsOpenFullPopUp,
}) => {
    const { finalData, isMobile } = useContext(BusinessDashboard)
    const [searchQuery, setSearchQuery] = useState('')
    const [newClientPopUp, setNewClientPopUp] = useState(false)

    const lng = FrontLang('dashboard')

    const filteredBySearchCustomers = finalData[0]?.CRM?.Customers?.filter(
        (customer) =>
            customer?.FullName?.toLowerCase().includes(
                searchQuery.toLowerCase()
            ) ||
            customer?.PhoneNumber?.toLowerCase().includes(
                searchQuery.toLowerCase()
            )
    )
    console.log({ filteredBySearchCustomers, x: finalData[0]?.CRM })
    const handleOpenNewCustomerPopUp = () => {
        setNewClientPopUp((prev) => !prev)
    }
    console.log({ selectedCustomer })
    return (
        <div className={`w-full flex flex-col items-center rounded-[10px]`}>
            <div className="w-full flex flex-col px-[18px] items-center mt-8 gap-4">
                <h2 className="md:text-[14px] lg:text-[18px] text-darkGray max-md:hidden">
                    {lng('customerChoice')}
                </h2>
                <div className="w-full  h-[56px] border-2 bg-transparent border-grayLight rounded-[10px] flex items-center gap-2 px-4 overflow-hidden">
                    <div>
                        <SearchIconSVG
                            width="24"
                            height="24"
                            className="stroke-[#575757] cursor-pointer"
                        />
                    </div>
                    <input
                        className="bg-transparent h-full placeholder:text-[15px] w-full"
                        type="text"
                        placeholder={lng(
                            'searchWithCustomerNameAndPhoneNumber'
                        )}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>
            </div>
            <p
                className={`w-[90%] mx-auto flex items-center  text-primary md:text-[14px] lg:text-[16px] xl:text[18px] gap-2 border-midSlate border-b   py-2 pr-1 cursor-pointer mt-4`}
                onClick={handleOpenNewCustomerPopUp}
            >
                <div className="flex items-center gap-2 border-[1px] rounded-full max-md:scale-75">
                    <AddCircleSVG2
                        width={50}
                        height={50}
                        className="[&>rect]:fill-newPrimary"
                    />
                </div>
                {lng('newCustomer')}
            </p>
            <ul className="h-[540px] px-4 overflow-y-auto w-full">
                {filteredBySearchCustomers?.map((item) => (
                    <li
                        onClick={() => setSelectedCustomer(item)}
                        key={item._id}
                        className={`w-full flex items-center justify-between h-[80px] pr-2 text-darkGray hover:bg-newPrimary border-midSlate cursor-pointer ${selectedCustomer._id == item._id ? '!bg-lightIndigo rounded-lg border-none' : ''} ${isMobile ? '' : 'pl-[80px]'} text-[14px] ${isMobile ? '' : 'border-b'}`}
                    >
                        <div
                            className={`flex gap-2 ${isMobile ? 'w-full' : 'min-w-[240px]'} items-center rounded-[8px] `}
                        >
                            <div
                                className={`flex w-[30px] h-[30px] lg:w-[50px] lg:h-[50px]`}
                            >
                                {item.imageSrc ? (
                                    <img
                                        className="w-full h-full rounded-full border-primary border-[1px] "
                                        src={item.imageSrc}
                                        alt=""
                                    />
                                ) : (
                                    <ImageProfile />
                                )}
                            </div>

                            <div className="flex flex-col">
                                <div
                                    className={`${isMobile ? 'flex items-center' : ''}`}
                                >
                                    <span>{item.FullName}</span>{' '}
                                </div>
                                <p>{item.email}</p>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            {newClientPopUp && (
                <FullScreenPopUp>
                    <NewCustomerPopUp
                        ClosePopUpHandler={handleOpenNewCustomerPopUp}
                        setIsOpenFullPopUp={setIsOpenFullPopUp}
                    />
                </FullScreenPopUp>
            )}
        </div>
    )
}

export default SelectCustomer
