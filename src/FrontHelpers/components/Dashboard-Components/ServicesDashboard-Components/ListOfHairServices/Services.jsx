import React, { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import NewServiceSVG from '../../../../images/dashboardImages/NewServiceSVG'
import EditServiceSVG from '../../../../images/dashboardImages/EditServiceSVG'
import RemoveCategorySVG from '../../../../images/dashboardImages/RemoveCategorySVG'
import ListOfHairServicesDetail from '../../ServicesDashboard-Components/ListOfHairServicesDetail/ListOfHairServicesDetail'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import FullScreenPopUpNewServices from '../../ServicesDashboard-Components/FullScreenPopUpNewServices/FullScreenPopUpNewServices'
import PopUpRemoveCategory from '../../ServicesDashboard-Components/PopUpRemoveCategory/PopUpRemoveCategory'
import PopUpNewCategory from '../../ServicesDashboard-Components/PopUpNewCategory/PopUpNewCategory'
import PopUpNewCategoryChild from '../../ServicesDashboard-Components/PopUpNewCategoryChild/PopUpNewCategoryChild'
import { useDispatch } from 'react-redux'
import {
    deleteSalonCategory,
    getSalonCategories,
    getSalonServicesAction,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import Loading from '../../../Public/Loading/Loading'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const Services = ({
    title,
    sendServiceDataHandler,
    categoryName,
    setCategoryName,
    basicServiceData,
    setBasicServiceData,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
}) => {
    const { salonID, finalData } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [isOpenFullPopUp, setIsOpenFullPopUp] = useState(false)
    const [categoryIDForEdit, setCategoryIDForEdit] = useState(null)
    const [selectedMenu, setSelectedMenu] = useState('')
    const [selectedHairServices, setSelectedHairServices] = useState(false)
    const [isOpenSmallMenu, setIsOpenSmallMenu] = useState(false)
    const [selectedItem, setSelectedItem] = useState('')

    const dispatch = useDispatch()

    useEffect(() => {
        const Data = {
            salonID,
        }
        dispatch(getSalonCategories(Data))
        dispatch(getSalonServicesAction(Data))
    }, [])
    console.log({ finalData })
    const handleOpenFullPopUp = () => {
        setIsOpenFullPopUp((prev) => !prev)
    }
    const handleCloseFullPopUp = () => {
        handleOpenFullPopUp()
        handleRemoveSelected()
    }

    const menuListDataSmallMenu = [
        {
            ID: 'newService',
            title: lng('newService'),
            imageSrc: (
                <NewServiceSVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
        {
            ID: 'editCategory',
            title: lng('editCategory'),
            imageSrc: (
                <EditServiceSVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
        {
            ID: 'removeCategory',
            title: lng('removeCategory'),
            imageSrc: (
                <RemoveCategorySVG
                    width="39"
                    height="38"
                    fill="#5D38DE"
                    stroke="#5D38DE"
                />
            ),
        },
    ]

    const handleOpenCategoryServices = (id) => {
        if (selectedHairServices === id) {
            setSelectedHairServices(false)
        } else {
            setSelectedHairServices(id)
        }
    }
    const handleOpenSmallMenu = (id) => {
        setIsOpenSmallMenu((prev) => !prev)
        setSelectedMenu(id)
    }

    const handleSelectAction = (e, i, id) => {
        if (e.target.id === 'editCategory') {
            setCategoryIDForEdit(id)
        }
        if (e.target.id === 'removeCategory') {
            const Data = {
                salonID,
                categoryID: id,
            }
            dispatch(deleteSalonCategory(Data))
        }
        setSelectedItem(i.title)
    }
    const handleRemoveSelected = () => {
        setSelectedItem('')
    }

    if (finalData[0]?.Categories == undefined) return <Loading />
    return (
        <React.Fragment>
            <div
                onClick={(e) => {
                    if (selectedItem === lng('editCategory'))
                        handleCloseFullPopUp()
                }}
                className={`${selectedItem === lng('editCategory') ? 'OverlayMori' : ''}`}
            ></div>
            <ul className="mt-4">
                <li className="text-[12px] text-[#292D32] cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5]">
                    <p>{title}</p>
                    <span className="bg-[#F8F8F8] rounded-[5px] text-[#4E4E4E] text-[10px] py-1 px-2">
                        4
                    </span>
                </li>
                {finalData[0]?.Categories.map((item, index) => (
                    <div key={item._id}>
                        <li
                            onClick={() => handleOpenCategoryServices(item._id)}
                            className={`${
                                selectedHairServices === item._id
                                    ? 'border-[#25146]'
                                    : ''
                            }cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5] `}
                        >
                            <p className="text-[12px] text-[#292D32]">
                                {item.name}
                            </p>
                            <span className="bg-[#F8F8F8] rounded-[5px] text-[#4E4E4E] text-[10px] py-1 px-2">
                                4
                            </span>
                        </li>
                        {selectedHairServices === item._id ? (
                            <ListOfHairServicesDetail categoriesData={item} />
                        ) : null}
                    </div>
                ))}
                {selectedItem === lng('newService') && (
                    <FullScreenPopUp>
                        <FullScreenPopUpNewServices
                            title={lng('addServices')}
                            handleCloseFullPopUp={handleCloseFullPopUp}
                            sendServiceDataHandler={sendServiceDataHandler}
                            categoryName={categoryName}
                            setCategoryName={setCategoryName}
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
                        />
                    </FullScreenPopUp>
                )}
                {selectedItem === lng('editCategory') ? (
                    <PopUpNewCategory
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        height="100%"
                    >
                        <PopUpNewCategoryChild
                            isEditCategoryPage
                            categoryIDForEdit={categoryIDForEdit}
                            closePopUp={handleCloseFullPopUp}
                        />
                    </PopUpNewCategory>
                ) : (
                    ''
                )}
                {selectedItem === lng('removeCategory') && (
                    <PopUpRemoveCategory
                        handleRemoveSelected={handleRemoveSelected}
                    />
                )}
            </ul>
        </React.Fragment>
    )
}

export default Services
