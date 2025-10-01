import { useContext, useRef, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import FullScreenPopUpNewServices from '../FullScreenPopUpNewServices/FullScreenPopUpNewServices'
import PopUpNewCategory from '../PopUpNewCategory/PopUpNewCategory'
import PopUpNewCategoryChild from '../PopUpNewCategoryChild/PopUpNewCategoryChild'
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'

const PopUpChildNewServiceMobile = ({
    handleOpenBottomPopUp,
    handleCloseFullPopUp,
    sendServiceDataHandler,
    setCategoryName,
    categoryName,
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
    let parent = useRef()
    const lng = FrontLang('dashboard')
    const { setIsEditMode } = useContext(BusinessDashboard)
    const menuData = [
        {
            id: 'newServices',
            title: lng('newServices'),
        },
        {
            id: 'newCategory',
            title: lng('newCategory'),
        },
    ]
    const [selectedItemMenu, setSelectedItemMenu] = useState('')
    const handleSelectedItemMenu = (ID) => {
        setSelectedItemMenu(ID)
        parent.current.firstChild.classList.toggle('hidden')
        parent.current.parentNode.classList.toggle('!bg-transparent')
    }
    return (
        <div className="text-graySlate" ref={parent}>
            <div>
                <div className="w-[16%] h-[3px] bg-[#C8C8C8] rounded-full mt-3 mx-auto "></div>
                <ul className="p-3">
                    {menuData.map((item) => (
                        <li
                            key={item.id}
                            className="p-4 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929]"
                            onClick={() => {
                                if (item.id === 'newServices')
                                    setIsEditMode(false)
                                handleSelectedItemMenu(item.id)
                            }}
                        >
                            {item.title}
                        </li>
                    ))}
                </ul>
            </div>
            {selectedItemMenu === 'newServices' ? (
                <FullScreenPopUp>
                    <FullScreenPopUpNewServices
                        title={lng('addServices')}
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryID={setCategoryID}
                        setCategoryName={setCategoryName}
                        basicServiceData={basicServiceData}
                        setBasicServiceData={setBasicServiceData}
                        specialListTeamMembersMain={specialListTeamMembersMain}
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
            {selectedItemMenu === 'newCategory' ? (
                <PopUpNewCategory>
                    <PopUpNewCategoryChild
                        closePopUp={handleOpenBottomPopUp}
                        isAddCategoryPage
                    />
                </PopUpNewCategory>
            ) : (
                ''
            )}
        </div>
    )
}

export default PopUpChildNewServiceMobile
