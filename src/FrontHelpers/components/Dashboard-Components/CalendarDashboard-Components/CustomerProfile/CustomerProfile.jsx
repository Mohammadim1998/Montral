import React from 'react'
import MoreSVG from '../../../../images/dashboardImages/MoreSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

import './CustomerProfile.css'

const CustomerProfile = ({
    isMobile,
    editProfile,
    selectedCustomer,
    handleEditProfile,
    handleOpenSelectCustomer,
}) => {
    const lng = FrontLang('dashboard')

    const MenuEditProfileData = [
        { ID: 'profile', title: lng('profile') },
        { ID: 'profileEdit', title: lng('profileEdit') },
        { ID: 'profileDelete', title: lng('profileDelete') },
    ]
    return (
        <div
            className={`w-full relative z-[30]  ${isMobile ? 'bg-slateGray h-[80px]' : 'bg-mainWhite h-[100px]'} rounded-[10px] p-3 flex-col items-center text-[12px]`}
        >
            <div className="flex justify-between items-center">
                <div className="flex gap-3 items-center">
                    {selectedCustomer.imagePreview ? (
                        <img
                            className="w-[50px] h-[50px]"
                            src={selectedCustomer.imagePreview}
                            alt="framecustomer"
                        />
                    ) : null}
                    <div className="flex-col">
                        <div className="flex gap-1">
                            <p>{selectedCustomer?.FirstName}</p>

                            <p>{selectedCustomer?.LastName}</p>
                        </div>
                        <p>{selectedCustomer?.email}</p>
                    </div>
                </div>

                <div
                    onClick={handleEditProfile}
                    className={`cursor-pointer z-[20] ${
                        editProfile ? 'activeMoreBtn' : ''
                    }`}
                >
                    <MoreSVG width={20} height={20} />
                </div>
            </div>
            {editProfile ? (
                <ul className="absolute left-3 top-[42px] bg-mainWhite w-[150px] p-1 rounded-[10px] drop-shadow-[0_1px_2px_rgba(0,0,0,0.3)]">
                    {MenuEditProfileData.map((item) => (
                        <li key={item.ID} className="mt-2 px-2 cursor-pointer">
                            {item.title}
                        </li>
                    ))}
                </ul>
            ) : null}

            <button
                onClick={handleOpenSelectCustomer}
                className="bg-lightIndigo rounded-[8px] px-2 py-0.5 mt-3"
            >
                {lng('newCustomer')}
            </button>
        </div>
    )
}

export default CustomerProfile
