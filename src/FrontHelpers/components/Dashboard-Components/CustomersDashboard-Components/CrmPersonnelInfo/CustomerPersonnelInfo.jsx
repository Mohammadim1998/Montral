import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import EditFrameSVG from '../../../../images/dashboardImages/EditFrameSVG'
import ShopSVG from '../../../../images/dashboardImages/ShopSVG'
import NewCustomerPopUp from '../NewCustomerPopUp/NewCustomerPopUp'
import { useState } from 'react'

const CustomerPersonnelInfo = ({
    customerBirthDate,
    birthDateISO,
    customerJoinTime,
    crmState,
}) => {
    const lng = FrontLang('dashboard')
    const [EditClientPopUp, setEditClientPopUp] = useState(false)

    const handlePopUp = () => {
        setEditClientPopUp((prev) => !prev)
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

    const age = getAge(birthDateISO)

    return (
        <>
            <div className="w-[90%] rounded-[10px] gap-3 flex flex-col justify-between mr-5 [&>label]:text-[#292D32]">
                <div className="flex justify-center md:justify-end my-6 md:my-0 text-[14px]">
                    <div
                        className="bg-[#E0EDFF] text-[#292D32] w-[101px] h-[36px] flex gap-2 rounded-lg justify-center items-center cursor-pointer"
                        onClick={() => {
                            handlePopUp()
                        }}
                    >
                        <EditFrameSVG
                            width="18"
                            height="18"
                            className="[&>*]:stroke-primary"
                        />
                        <span>{lng('edit')}</span>
                    </div>
                </div>
                <label>{lng('age')}</label>
                <input
                    disabled
                    type="text"
                    name="FullName"
                    className="w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] text-[14px] text-[#575757] px-2"
                    value={age}
                />
                <label>{lng('joinTime')}</label>
                <input
                    disabled
                    type="text"
                    name="FullName"
                    className="w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] text-[14px] text-[#575757] px-2"
                    value={customerJoinTime}
                />
                <label>{lng('birthDate')}</label>
                <input
                    disabled
                    type="text"
                    name="FullName"
                    className="w-full h-[42px] border-[1px] border-[#E2E2E2] bg-transparent rounded-[5px] text-[14px] text-[#575757] px-2"
                    value={customerBirthDate}
                />
                <div className="border-primary border-[1px] rounded-[10px] p-3 flex items-center mt-3 gap-5">
                    <ShopSVG width="40" height="40" stroke="#004096" />
                    <p className="flex flex-col w-[80%]">
                        <span className="font-medium text-[#292929] text-[16px]">
                            {lng('branch')}
                        </span>
                        <span className="text-[#575757] text-[14px] truncate block">
                            {lng('address')}
                        </span>
                    </p>
                </div>
            </div>
            {EditClientPopUp && (
                <FullScreenPopUp>
                    <NewCustomerPopUp ClosePopUpHandler={handlePopUp} selectedCustomer={crmState} isEdit={true} />
                </FullScreenPopUp>
            )}
        </>
    )
}

export default CustomerPersonnelInfo
