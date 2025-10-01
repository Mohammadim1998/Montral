import React, { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowTopSVG from '../../../../images/dashboardImages/ArrowTopSVG'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import FullScreenPopUpNewServices from '../../ServicesDashboard-Components/FullScreenPopUpNewServices/FullScreenPopUpNewServices'
import PopUpNewCategory from '../../ServicesDashboard-Components/PopUpNewCategory/PopUpNewCategory'
import PopUpNewCategoryChild from '../../ServicesDashboard-Components/PopUpNewCategoryChild/PopUpNewCategoryChild'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
const NewAdditionSmallMenu = ({
    menuOptions,
    selected,
    setSelected,
    isOpenFullPopUp,
    handleCloseFullPopUp,
    handleOpenFullPopUp,
    sendServiceDataHandler,
    categoryName,
    setCategoryName,
    setCategoryID,
    basicServiceData,
    setBasicServiceData,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    workExamplePhoto,
    setWorkExamplePhoto,
}) => {
    const lng = FrontLang('dashboard')
    const { isOpen, setIsOpen, setIsEditMode } = useContext(BusinessDashboard)
    const [isOpenAddButton, setIsOpenAddButton] = useState(false)
    const handleDropdownToggle = () => {
        setIsOpenAddButton((prev) => !prev)
    }

    return (
        <React.Fragment>
            {isOpenAddButton && (
                <div
                    onClick={handleDropdownToggle}
                    className="fixed top-0 left-0 w-full h-screen !z-[70] bg-black bg-opacity-40"
                ></div>
            )}
            <div
                onClick={(e) => {
                    if (selected === lng('grouping')) {
                        setIsOpen(!isOpen)
                        handleCloseFullPopUp()
                    }
                }}
                className={`${selected === lng('grouping') ? 'fixed top-0 left-0 w-full h-screen !z-[60] bg-black bg-opacity-30' : ''}`}
            ></div>
            <div className={`relative  ${isOpenAddButton ? '!z-[75]' : ''}`}>
                <button
                    onClick={handleDropdownToggle}
                    className={`bg-primary text-white flex items-center justify-center gap-2 p-1 w-[101px] h-[40px] px-[8px] rounded-[10px]`}
                >
                    {lng('add')}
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
                    <div className="absolute top-[44px] right-0 bg-white shadow-md rounded-[10px] w-[101px] z-10 px-2">
                        <ul className="py-2.5">
                            {menuOptions.map((item) => (
                                <li
                                    key={item.ID}
                                    onClick={() => {
                                        if (item.title === lng('service')) setIsEditMode(false)
                                        if (item.title !== selected) {
                                            setSelected(item.title)
                                            setIsOpen(!isOpen)
                                            handleOpenFullPopUp()
                                            handleDropdownToggle()
                                        }
                                    }}
                                    className="p-2 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929]"
                                >
                                    {item.title}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                {isOpenFullPopUp && selected === lng('service') ? (
                    <FullScreenPopUp>
                        <FullScreenPopUpNewServices
                            title={lng('addServices')}
                            handleCloseFullPopUp={handleCloseFullPopUp}
                            sendServiceDataHandler={sendServiceDataHandler}
                            categoryName={categoryName}
                            setCategoryName={setCategoryName}
                            setCategoryID={setCategoryID}
                            basicServiceData={basicServiceData}
                            setBasicServiceData={setBasicServiceData}
                            specialListTeamMembersMain={
                                specialListTeamMembersMain
                            }
                            setSpecialListTeamMembersMain={
                                setSpecialListTeamMembersMain
                            }
                            pricingOptionData={pricingOptionData}
                            setPricingOptionData={setPricingOptionData}
                            workExamplePhoto={workExamplePhoto}
                            setWorkExamplePhoto={setWorkExamplePhoto}
                        />
                    </FullScreenPopUp>
                ) : (
                    ''
                )}
                {isOpenFullPopUp && selected === lng('grouping') ? (
                    <PopUpNewCategory isAddCategoryPage>
                        <PopUpNewCategoryChild
                            isAddCategoryPage
                            closePopUp={handleCloseFullPopUp}
                        />
                    </PopUpNewCategory>
                ) : (
                    ''
                )}
            </div>
        </React.Fragment>
    )
}

export default NewAdditionSmallMenu
