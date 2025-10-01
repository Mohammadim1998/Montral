import { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import ReactSwitch from 'react-switch'
import './ServicesDashboard.css'
import RoundAddSVG from '../../../../images/dashboardImages/RoundAddSVG'
import LayerSVG from '../../../../images/dashboardImages/LayerSVG'
import LocationLine from '../../../../images/dashboardImages/LocationLine'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import SearchIconSVG from '../../../../images/dashboardImages/SearchIconSVG'
import DeleteSVG from '../../../../images/dashboardImages/DeleteSVG'
import MageEditSVG from '../../../../images/dashboardImages/MageEditSVG'
import MoreSVGWhite from '../../../../images/dashboardImages/MoreSVGWhite'
import FullScreenPopUp from '../../../Public/FullScreenPopUp/FullScreenPopUp'
import TrashSVG from '../../../../images/dashboardImages/TrashSVG'
import FullScreenPopUpNewServices from '../FullScreenPopUpNewServices/FullScreenPopUpNewServices'
import Add from '../../../../images/dashboardImages/Add'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import PopUpNewCategory from '../PopUpNewCategory/PopUpNewCategory'
import PopUpNewCategoryChild from '../PopUpNewCategoryChild/PopUpNewCategoryChild'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import {
    deleteSalonCategory,
    DeleteSalonServiceAction,
} from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { useMockData } from '@src/context/MockDataProvider'

const CategoryOfServices = ({
    isOpenFullPopUp,
    handleOpenFullPopUp,
    handleCloseFullPopUp,
    sendServiceDataHandler,
    categoryName,
    setCategoryName,
    categoryID,
    setCategoryID,
    basicServiceData,
    setBasicServiceData,
    specialListTeamMembersMain,
    setSpecialListTeamMembersMain,
    pricingOptionData,
    setPricingOptionData,
    workExamplePhoto,
    setWorkExamplePhoto,
    emptyService,
}) => {
    const {
        finalData,
        isMobile,
        salonID,
        setIsEditMode,
        selectedItemMoreMenu,
        setSelectedItemMoreMenu,
        userRole,
userAccess
    } = useContext(BusinessDashboard)
    const { timeOptions } = useMockData()

    const lng = FrontLang('dashboard')
    const dispatch = useDispatch()
    const [isSub, setIsSub] = useState(true)
    const [allServices, setAllServices] = useState([])
    const [editService, setEditService] = useState({})
    const [selectedNameMore, setSelectedNameMore] = useState('')
    const [selectedHairServices, setSelectedHairServices] = useState('all')
    const [selectedServiceDetails, setSelectedServiceDetails] = useState(null)
    const [selectedServiceColor, setSelectedServiceColor] = useState('')
    const [isOpenMore, setIsOpenMore] = useState(false)
    const [selectedServiceMore, setSelectedServiceMore] = useState('')
    const [filtered, setFiltered] = useState([])
    const [isOpenDeletePopUp, setIsOpenDeletePopUp] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')
    const [isOpenOperationDropdown, setIsOpenOperationDropdown] =
        useState(false)
    const [isdeleteCat, setIsdeleteCat] = useState(false)
    const [isEditCategory, setIsEditCategory] = useState(false)
    const [isEditCategoryPage, setIsEditCategoryPage] = useState(false)
    const [categoryIDForEdit, setCategoryIDForEdit] = useState(null)
    const [categoryToEditData, setCategoryToEditData] = useState(null)
    const [isAdding, setIsAdding] = useState(false)

    const handleEditCategory = (cid) => {
        toggleOperationDropdown()
        const categoryData = finalData[0]?.Categories?.find(
            (cat) => cat._id === cid
        )

        if (!categoryData) {
            toast.error(lng('pleaseSelectCategory'))
            return
        } else {
            toggleEditCategory()

            setCategoryIDForEdit(categoryData._id)
            setCategoryToEditData({
                name: categoryData.name,
                color: categoryData.color,
                description: categoryData.description || '',
            })
            setIsEditCategoryPage(true)
        }
    }

    const toggleDeleteCategory = () => {
        setIsdeleteCat((prev) => !prev)
    }

    const toggleEditCategory = () => {
        setIsEditCategory((prev) => !prev)
    }

    const toggleOperationDropdown = () => {
        setIsOpenOperationDropdown((prev) => !prev)
    }

    const filterData = (id, category) => {
        if (id === 'all') {
            setFiltered(allServices)
        } else {
            const filteredServices = allServices.filter(
                (item) => item?.category?.ID === id
            )
            setFiltered(
                filteredServices.map((item) => ({
                    ...item,
                    color: category.color,
                }))
            )
        }
    }

    const dataMoreMenu = [
        // {
        //     title: lng('add'),
        //     icon: <RoundAddSVG width="20" height="20" fill="#575757" />,
        // },
        {
            title: lng('edit'),
            icon: <MageEditSVG width="20" height="20" stroke="#575757" />,
        },
        {
            title: lng('delete'),
            icon: <DeleteSVG width="20" height="20" fill="#E12E2E" />,
        },
    ]

    const handleOpenCategoryServices = (id, item, color) => {
        if (id === 'all') {
            setSelectedHairServices('all')
            setSelectedServiceDetails(null)
            setFiltered(allServices)
        } else if (selectedHairServices === id) {
            setSelectedHairServices(false)
            setSelectedServiceDetails(null)
            setFiltered([])
        } else {
            filterData(id, item)
            setSelectedHairServices(id)
            setSelectedServiceDetails(item)
            setSelectedServiceColor(color)
        }
    }

    const handleSwitchChange = (checked) => {
        setIsSub(checked)
    }

    const handleOpenMore = (ID, NAME) => {
        setIsOpenMore((prev) => !prev)
        setSelectedServiceMore(ID)
        setSelectedNameMore(NAME)
        if (isOpenFullPopUp) {
            handleCloseFullPopUp()
            setIsOpenMore(false)
        }
    }

    useEffect(() => {
        if (finalData[0]?.Services) {
            setAllServices(finalData[0]?.Services)
            setFiltered(finalData[0]?.Services)
        }
    }, [finalData])

    //SEARCH FOR SERVICES
    useEffect(() => {
        const filteredServices = allServices.filter((item) =>
            item.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
        setFiltered(filteredServices)
    }, [searchQuery, allServices])

    const handleDeleteCategoryServices = async () => {
        toggleOperationDropdown()
        if (!selectedHairServices || selectedHairServices === 'all') {
            toast.error(lng('pleaseSelectCategory'))
            return
        }

        const servicesToDelete = allServices.filter(
            (item) => item?.category?.ID === selectedHairServices
        )
        const servicesToShow = allServices.filter(
            (item) => item?.category?.ID !== selectedHairServices
        )

        servicesToDelete.forEach((service) => {
            dispatch(
                DeleteSalonServiceAction({
                    SalonID: salonID,
                    ServiceID: service._id,
                })
            )
        })

        dispatch(
            deleteSalonCategory({
                salonID: salonID,
                categoryID: selectedHairServices,
            })
        )
        setTimeout(() => {
            setAllServices(servicesToShow)
            setFiltered(servicesToShow)
        }, 1000)

        toast.success(lng('categoryDeletedSuccessfully'))
        handleOpenCategoryServices('all', null, '')
    }

    const handleSelectedItemMoreMenu = (title, item) => {
        setSelectedItemMoreMenu(title)
        setIsOpenMore(false)
        if (title === lng('add')) {
            handleOpenFullPopUp()
        }
        if (title === lng('edit')) {
            setEditService(item)
            handleOpenFullPopUp()
            setIsEditMode(true)
        }
        if (title === lng('delete')) {
            handleOpenDeletePopUp()
        }
    }

    const handleOpenDeletePopUp = () => {
        setIsOpenDeletePopUp((prev) => !prev)
    }

    const handleDeleteService = (ID) => {
        setFiltered((prevFiltered) =>
            prevFiltered.filter((item) => item._id !== ID)
        )
        const Data = {
            SalonID: salonID,
            ServiceID: ID,
        }
        dispatch(DeleteSalonServiceAction(Data))
        setIsOpenDeletePopUp(false)
        toast.success(`${selectedNameMore} ${lng('deletedFromServicesList')}`)
    }

    const handleAddService = (cid) => {
        setCategoryID(cid)
        setIsAdding(true)
        handleOpenFullPopUp()
    }

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.operation-dropdown')) {
                setIsOpenOperationDropdown(false)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)
        return () =>
            document.removeEventListener('mousedown', handleClickOutside)
    }, [])
    const hasFullAccess =
        userRole === 'owner' ||
        (userRole === 'specialist' && userAccess === 'fullAccess')
    return (
        <>
            {isOpenMore || isOpenFullPopUp ? (
                <div
                    onClick={handleOpenMore}
                    className="OverlayMori !z-[70]"
                ></div>
            ) : null}
            {isEditCategory ? (
                <div
                    onClick={toggleEditCategory}
                    className="OverlayMori !z-[70]"
                ></div>
            ) : null}
            <div
                className={`w-full flex  gap-5 items-stretch ${isMobile ? 'flex-col mb-32' : 'justify-between mt-10'}`}
            >
                {isMobile ? (
                    <div className="rounded-[5px] p-[24px] w-full flex items-center gap-5">
                        {hasFullAccess && (
                            <button className="p-1">
                                <Add width="30" height="30" stroke="#004096" />
                            </button>
                        )}
                        <ul className="mt-4 flex overflow-x-auto gap-4 pb-3 custom-scrollbar">
                            <li
                                key="all"
                                onClick={() =>
                                    handleOpenCategoryServices('all', null, '')
                                }
                                className={`p-[10px] flex gap-[8px] items-center min-w-[108px] ${
                                    selectedHairServices === 'all'
                                        ? 'bg-[#F8F8F8] rounded-[10px] !border-[1px] !border-[#004097]'
                                        : ''
                                } cursor-pointer flex-shrink-0 h-[44px] border border-[#F5F5F5] rounded-[10px]`}
                            >
                                <div
                                    className={`flex justify-between items-center w-full `}
                                >
                                    <p
                                        className={`text-[12px] text-[#292D32] ${selectedHairServices === 'all' ? '!text-[#004097]' : ''}`}
                                    >
                                        {lng('all')}
                                    </p>
                                    <span
                                        className={`text-[14px] text-[#4E4E4E] px-[8px] py-[2px] ${selectedHairServices === 'all' ? '!text-[#004097] !bg-[#F3F8FF]' : ''}`}
                                    >
                                        {allServices?.length}
                                    </span>
                                </div>
                            </li>
                            {finalData[0]?.Categories.map((item, index) => {
                                const relatedServices =
                                    finalData[0]?.Services.filter(
                                        (service) =>
                                            String(service.category.ID) ===
                                            String(item._id)
                                    )

                                return (
                                    <li
                                        key={
                                            item._id ? item._id : `cat-${index}`
                                        }
                                        onClick={() =>
                                            handleOpenCategoryServices(
                                                item._id,
                                                item,
                                                item.color,
                                                item.name
                                            )
                                        }
                                        className={`px-4 py-2 flex justify-between items-center min-w-[108px] ${
                                            selectedHairServices === item._id
                                                ? 'bg-[#F8F8F8] rounded-[10px] !border-[1px] !border-[#004097]'
                                                : ''
                                        } cursor-pointer flex-shrink-0 h-[44px] border border-[#F5F5F5] rounded-[10px]`}
                                    >
                                        <div
                                            className={`flex justify-between items-center w-full gap-2`}
                                        >
                                            <p
                                                className={`${selectedHairServices === item._id ? '!text-[#004097]' : ''}`}
                                            >
                                                {item.name}
                                            </p>
                                            <span
                                                className={`text-[14px] text-[#4E4E4E] px-[8px] py-[2px] rounded-[5px] ${selectedHairServices === item._id ? '!text-[#004097] !bg-[#F3F8FF]' : ''}`}
                                            >
                                                {relatedServices.length}
                                            </span>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                ) : (
                    <div className="border-[1px] border-[#E7E7E7] rounded-[5px] p-[10px] md:p-[12px] lg:p-[24px] min-h-[317px] w-[36%] h-max">
                        <div className="flex justify-between items-center">
                            <div className="flex items-center gap-1 lg:gap-2">
                                <LayerSVG
                                    width="20"
                                    height="20"
                                    fill="#21DDB8"
                                />
                                <p className="text-[10px] md:text-[12px] lg:text-[20px] font-medium text-[#292D32]">
                                    {lng('ServiceCategories')}
                                </p>
                            </div>
                           {hasFullAccess &&  <button
                                onClick={() => {
                                    handleOpenFullPopUp()
                                    setIsOpenMore((prev) => !prev)
                                }}
                                className="bg-[#F3F8FF] rounded-2xl flex gap-1 items-center p-1 px-2 pl-3"
                            >
                                <div>
                                    <Add
                                        width="20"
                                        height="20"
                                        stroke="#004096"
                                    />
                                </div>
                                <span className="text-[14px] font-normal text-primary">
                                    {lng('add')}
                                </span>
                            </button>}
                            {isOpenFullPopUp && (
                                <PopUpNewCategory isAddCategoryPage>
                                    <PopUpNewCategoryChild
                                        isAddCategoryPage
                                        closePopUp={handleCloseFullPopUp}
                                        setIsOpenMore={setIsOpenMore}
                                        isOpenMore={isOpenMore}
                                    />
                                </PopUpNewCategory>
                            )}
                        </div>
                        <ul className="mt-4 text-[14px] lg:text-[18px] text-[#292D32] [&>li:last-child]:!border-b-transparent">
                            <li
                                key="all"
                                onClick={() =>
                                    handleOpenCategoryServices('all', null, '')
                                }
                                className={`px-2 ${
                                    selectedHairServices === 'all'
                                        ? 'bg-[#F8F8F8] rounded-[10px] border-none'
                                        : ''
                                } cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5]`}
                            >
                                <div
                                    className={`flex justify-between items-center w-full`}
                                >
                                    <p className="text-[14px] lg:text-[18px] text-[#292D32]">
                                        {lng('all')}
                                    </p>
                                    <span
                                        className={`bg-[#F8F8F8] rounded-[5px] text-[14px] text-[#4E4E4E] px-[8px] py-[2px] ${selectedHairServices === 'all' ? '!text-[#004097] !bg-primaryLess' : ''}`}
                                    >
                                        {allServices?.length}
                                    </span>
                                </div>
                            </li>
                            {finalData[0]?.Categories?.map((item, index) => {
                                const relatedServices =
                                    finalData[0]?.Services?.filter(
                                        (service) =>
                                            String(service.category.ID) ===
                                            String(item._id)
                                    )

                                return (
                                    <li
                                        key={
                                            item._id ? item._id : `cat-${index}`
                                        }
                                        onClick={() =>
                                            handleOpenCategoryServices(
                                                item._id,
                                                item,
                                                item.color,
                                                item.name
                                            )
                                        }
                                        className={`px-2 ${
                                            selectedHairServices === item._id
                                                ? 'bg-[#F8F8F8] rounded-[10px] border-none'
                                                : ''
                                        } cursor-pointer w-full flex justify-between mx-auto items-center h-[44px] border-b-[1px] border-[#F5F5F5]`}
                                    >
                                        <div
                                            className={`flex justify-between items-center w-full`}
                                        >
                                            <p className="">{item.name}</p>
                                            <span
                                                className={`bg-[#F8F8F8] rounded-[5px] text-[14px] text-[#4E4E4E] px-[8px] py-[2px] ${selectedHairServices === item._id ? '!text-[#004097] !bg-primaryLess' : ''}`}
                                            >
                                                {relatedServices.length}
                                            </span>
                                        </div>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                )}

                <div
                    className={`min-h-[317px] ${isMobile ? 'w-full' : 'w-[60%]'}`}
                >
                    <div className="flex items-center justify-between">
                        <form className="flex items-center gap-2 px-2 bg-[#F5F5F5] w-[300px] h-[36px] rounded-[10px]">
                            <SearchIconSVG
                                width="20"
                                height="20"
                                className="stroke-[#575757] cursor-pointer"
                            />
                            <input
                                type="text"
                                className="placeholder:text-[#808080] text-[12px] md:text-[16px] bg-transparent"
                                placeholder={lng('search')}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </form>
                        <ReactSwitch
                            onChange={handleSwitchChange}
                            checked={isSub}
                            className="react-switch"
                            onColor="#004096"
                            offColor="#B9B9B9"
                        />
                    </div>
                    <div className="bg-[#F5F5F5] w-full rounded-[10px] mt-2 p-4">
                        {selectedHairServices !== 'all' ? (
                            <div className="flex justify-between items-center ">
                                <h2 className="text-[16px] md:text-[22px] font-medium">
                                    {selectedHairServices === 'all'
                                        ? ''
                                        : selectedServiceDetails?.name ||
                                          lng('categoryNotSelected')}
                                </h2>
                                <div className="relative operation-dropdown">
                                    <button
                                        onClick={toggleOperationDropdown}
                                        className="flex items-center gap-2 text-[#4E4E4E] text-[14px] md:text-[16px]"
                                    >
                                        {lng('operation')}
                                        <ArrowBottomSVG
                                            width="20"
                                            height="20"
                                            className="[&>*]:!fill-[#4E4E4E]"
                                        />
                                    </button>

                                    {isOpenOperationDropdown && (
                                        <ul className="absolute left-0 mt-2 w-[105px] flex flex-col py-3 px-2 gap-2 [&>li]:p-1.5 [&>li:hover]:bg-[#F5F5F5] [&>li]:cursor-pointer [&>li]:rounded-md bg-white border border-[#E7E7E7] rounded-[10px] z-50 text-right text-[#4E4E4E] text-[14px]">
                                            <li
                                                onClick={() => {
                                                    handleAddService(
                                                        selectedServiceDetails._id
                                                    )
                                                }}
                                            >
                                                {lng('add')}
                                            </li>
                                            <li
                                                onClick={() => {
                                                    handleEditCategory(
                                                        selectedHairServices
                                                    )
                                                }}
                                            >
                                                {lng('edit')}
                                            </li>
                                            <li onClick={toggleDeleteCategory}>
                                                {lng('delete')}
                                            </li>
                                            {/* <li>{lng('archive')}</li> */}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        ) : null}

                        <div className="w-full">
                            {selectedHairServices === 'all' ? (
                                <div>
                                    {finalData[0]?.Categories?.map(
                                        (category) => {
                                            const categoryServices =
                                                filtered?.filter(
                                                    (item) =>
                                                        item?.category?.ID ===
                                                        category._id
                                                )
                                            return categoryServices.length >
                                                0 ? (
                                                <div
                                                    key={category._id}
                                                    className="mb-6"
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <h3 className="text-[18px] md:text-[22px] font-medium text-[#292D32]">
                                                            {category.name}
                                                        </h3>
                                                        <div className="relative operation-dropdown">
                                                            <button
                                                                onClick={() => {
                                                                    toggleOperationDropdown()
                                                                    setSelectedServiceDetails(
                                                                        category
                                                                    )
                                                                }}
                                                                className="flex items-center gap-2 text-[#4E4E4E] text-[14px] md:text-[16px]"
                                                            >
                                                                {lng(
                                                                    'operation'
                                                                )}
                                                                <ArrowBottomSVG
                                                                    width="20"
                                                                    height="20"
                                                                    className="[&>*]:!fill-[#4E4E4E]"
                                                                />
                                                            </button>
                                                            {isOpenOperationDropdown &&
                                                                selectedServiceDetails._id ===
                                                                    category._id && (
                                                                    <ul className="absolute left-0 mt-2 w-[105px] flex flex-col py-3 px-2 gap-2 [&>li]:p-1.5 [&>li:hover]:bg-[#F5F5F5] [&>li]:cursor-pointer [&>li]:rounded-md bg-white border border-[#E7E7E7] rounded-[10px] z-50 text-right text-[#4E4E4E] text-[14px]">
                                                                        <li
                                                                            onClick={() => {
                                                                                handleAddService(
                                                                                    category._id
                                                                                )
                                                                            }}
                                                                        >
                                                                            {lng(
                                                                                'add'
                                                                            )}
                                                                        </li>
                                                                        <li
                                                                            onClick={() => {
                                                                                handleEditCategory(
                                                                                    category._id
                                                                                )
                                                                            }}
                                                                        >
                                                                            {lng(
                                                                                'edit'
                                                                            )}
                                                                        </li>
                                                                        <li
                                                                            onClick={
                                                                                toggleDeleteCategory
                                                                            }
                                                                        >
                                                                            {lng(
                                                                                'delete'
                                                                            )}
                                                                        </li>
                                                                    </ul>
                                                                )}
                                                        </div>
                                                    </div>
                                                    <ul>
                                                        {categoryServices.map(
                                                            (item, index) => (
                                                                <li
                                                                    key={
                                                                        item._id
                                                                            ? item._id
                                                                            : `service-${index}`
                                                                    }
                                                                    style={{
                                                                        borderRight: `4px solid ${category.color}`,
                                                                    }}
                                                                    className={`text-[12px] relative text-[#292D32] bg-white p-[24px] pb-[28px] mt-2 rounded-[12px] min-h-[60px] hover:shadow-md transition flex justify-between items-center`}
                                                                >
                                                                    <div className="w-full">
                                                                        <div className="flex justify-between items-center w-full text-[#292D32]">
                                                                            <p className="font-medium text-[16px] md:text-[20px]">
                                                                                {
                                                                                    item.name
                                                                                }
                                                                            </p>
                                                                            <div className="flex gap-3 items-center">
                                                                                <span className="font-bold text-[12px]">
                                                                                    {
                                                                                        item
                                                                                            .Price[0]
                                                                                            .value
                                                                                    }
                                                                                </span>
                                                                                <p className="text-[12px] md:text-[16px]">
                                                                                    {lng(
                                                                                        'Toman'
                                                                                    )}
                                                                                </p>
                                                                                {isSub ? (
                                                                                    <div
                                                                                        onClick={() =>
                                                                                            handleOpenMore(
                                                                                                item._id,
                                                                                                item.name
                                                                                            )
                                                                                        }
                                                                                        className={`bg-[#F5F5F5] cursor-pointer w-[24px] h-[24px] p-1 flex justify-center items-center rounded-full relative ${
                                                                                            isOpenMore &&
                                                                                            item._id ===
                                                                                                selectedServiceMore &&
                                                                                            '!z-[80]'
                                                                                        }`}
                                                                                    >
                                                                                        <MoreSVGWhite
                                                                                            width="25"
                                                                                            height="25"
                                                                                            stroke="#292D32"
                                                                                        />
                                                                                    </div>
                                                                                ) : (
                                                                                    <div
                                                                                        className="cursor-pointer rounded-full bg-[#F8F8F8] p-1.5"
                                                                                        onClick={() =>
                                                                                            handleSwitchChange(
                                                                                                item._id
                                                                                            )
                                                                                        }
                                                                                    >
                                                                                        <ArrowBottomSVG
                                                                                            width="20"
                                                                                            height="20"
                                                                                            className="[&>*]:!fill-[#292D32]"
                                                                                        />
                                                                                    </div>
                                                                                )}
                                                                            </div>
                                                                        </div>
                                                                        {isSub ? (
                                                                            <div className="flex justify-between items-center">
                                                                                <div className="text-[16px] font-medium text-[#4E4E4E] space-y-1">
                                                                                    <p className="flex items-center gap-1 text-[14px] md:text-[16px] my-1">
                                                                                        <LocationLine
                                                                                            width="20"
                                                                                            height="21"
                                                                                            stroke="#004097"
                                                                                        />
                                                                                        <span>
                                                                                            {
                                                                                                finalData[0]
                                                                                                    .name
                                                                                            }
                                                                                        </span>
                                                                                    </p>
                                                                                    <p className="flex items-center gap-1 text-[12px] md:text-[16px] my-3">
                                                                                        <LayerSVG
                                                                                            width="20"
                                                                                            height="20"
                                                                                            stroke="#4E4E4E"
                                                                                        />
                                                                                        {
                                                                                            item
                                                                                                ?.category
                                                                                                .name
                                                                                        }
                                                                                    </p>
                                                                                </div>
                                                                                <p className="bg-[#F8F8F8] flex items-center justify-center text-center text-[#4E4E4E] w-[90px] h-[33px] rounded-[48px] py-[4px] px-[16px] mt-1">
                                                                                    {timeOptions.find(
                                                                                        (
                                                                                            opt
                                                                                        ) =>
                                                                                            opt.value ===
                                                                                            Math.floor(
                                                                                                item
                                                                                                    ?.Price[0]
                                                                                                    ?.time
                                                                                                    ?.value
                                                                                            )
                                                                                    )
                                                                                        ?.label ||
                                                                                        '-'}
                                                                                </p>
                                                                            </div>
                                                                        ) : (
                                                                            ''
                                                                        )}
                                                                    </div>
                                                                    {isOpenMore &&
                                                                        item._id ===
                                                                            selectedServiceMore && (
                                                                            <ul className="absolute !z-[80] left-[49px] bg-white p-2 rounded-[5px] w-[173px] top-[26px]">
                                                                                {dataMoreMenu.map(
                                                                                    (
                                                                                        item2,
                                                                                        index
                                                                                    ) => (
                                                                                        <li
                                                                                            className="w-[153px] h-[32px] flex items-center gap-2 p-0.5 rounded-md hover:bg-[#f5f5f5]"
                                                                                            key={`${item2.title}-${index}`}
                                                                                        >
                                                                                            <div
                                                                                                className="w-full h-full flex gap-1 items-center cursor-pointer"
                                                                                                onClick={() => {
                                                                                                    handleSelectedItemMoreMenu(
                                                                                                        item2.title,
                                                                                                        item
                                                                                                    )
                                                                                                }}
                                                                                            >
                                                                                                <span>
                                                                                                    {
                                                                                                        item2.icon
                                                                                                    }
                                                                                                </span>
                                                                                                <span
                                                                                                    className={`${
                                                                                                        item2.title ===
                                                                                                        lng(
                                                                                                            'delete'
                                                                                                        )
                                                                                                            ? 'text-[#E12E2E]'
                                                                                                            : 'text-[#575757]'
                                                                                                    }`}
                                                                                                >
                                                                                                    {
                                                                                                        item2.title
                                                                                                    }
                                                                                                </span>
                                                                                            </div>
                                                                                        </li>
                                                                                    )
                                                                                )}
                                                                            </ul>
                                                                        )}
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                </div>
                                            ) : null
                                        }
                                    )}
                                </div>
                            ) : selectedServiceDetails ? (
                                <div className="list-none">
                                    {filtered?.map((item) => (
                                        <li
                                            key={item._id}
                                            style={{
                                                borderRight: `4px solid ${selectedServiceColor}`,
                                            }}
                                            className={`text-[12px] relative text-[#292D32] bg-white p-[24px] mt-2 rounded-[12px] min-h-[60px] hover:shadow-md transition flex justify-between items-center`}
                                        >
                                            <div className="w-full">
                                                <div className="flex justify-between items-center w-full text-[#292D32]">
                                                    <p className="font-medium text-[20px]">
                                                        {item.name}
                                                    </p>
                                                    <div className="flex gap-3 items-center">
                                                        <span className="font-bold">
                                                            {
                                                                item.Price[0]
                                                                    .value
                                                            }
                                                        </span>
                                                        <p className=" text-[16px]">
                                                            {lng('Toman')}
                                                        </p>
                                                        {isSub ? (
                                                            <div
                                                                onClick={() =>
                                                                    handleOpenMore(
                                                                        item._id,
                                                                        item.name
                                                                    )
                                                                }
                                                                className={`bg-[#F5F5F5] cursor-pointer w-[24px] h-[24px] p-1 flex justify-center items-center rounded-full relative ${isOpenMore && item._id === selectedServiceMore && '!z-[80]'}`}
                                                            >
                                                                <MoreSVGWhite
                                                                    width="25"
                                                                    height="25"
                                                                    stroke="#292D32"
                                                                />
                                                            </div>
                                                        ) : (
                                                            <div
                                                                className="cursor-pointer rounded-full bg-[#F8F8F8] p-1.5"
                                                                onClick={() =>
                                                                    handleSwitchChange(
                                                                        item._id
                                                                    )
                                                                }
                                                            >
                                                                <ArrowBottomSVG
                                                                    width="20"
                                                                    height="20"
                                                                    className="[&>*]:!fill-[#292D32]"
                                                                />
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                                {isSub ? (
                                                    <div className="flex justify-between items-center my-1">
                                                        <div className="text-[16px] font-medium text-[#4E4E4E] space-y-1">
                                                            <p className="flex items-center gap-1">
                                                                <LocationLine
                                                                    width="20"
                                                                    height="21"
                                                                    stroke="#004097"
                                                                />
                                                                <span>
                                                                    {
                                                                        finalData[0]
                                                                            .name
                                                                    }
                                                                </span>
                                                            </p>
                                                            <p className="flex items-center gap-1">
                                                                <LayerSVG
                                                                    width="20"
                                                                    height="20"
                                                                    stroke="#4E4E4E"
                                                                />
                                                                {
                                                                    selectedServiceDetails?.name
                                                                }
                                                            </p>
                                                        </div>
                                                        <p className="bg-[#F8F8F8] flex items-center justify-center text-center text-[#4E4E4E] w-[90px] h-[33px] rounded-[48px] py-[4px] px-[16px]">
                                                            {timeOptions.find(
                                                                (opt) =>
                                                                    opt.value ===
                                                                    Math.floor(
                                                                        item
                                                                            ?.Price[0]
                                                                            ?.time
                                                                            ?.value
                                                                    )
                                                            )?.label || '-'}
                                                        </p>
                                                    </div>
                                                ) : (
                                                    ''
                                                )}
                                            </div>

                                            {isOpenMore &&
                                                item._id ===
                                                    selectedServiceMore && (
                                                    <ul className="absolute !z-[80] left-[49px] bg-white p-2 rounded-[5px] w-[173px] top-[26px]">
                                                        {dataMoreMenu.map(
                                                            (item2, index) => (
                                                                <li
                                                                    className="w-[153px] h-[32px] flex items-center gap-2 p-0.5 rounded-md hover:bg-[#f5f5f5]"
                                                                    key={`${item2.title}-${index}`}
                                                                >
                                                                    <div
                                                                        className="w-full h-full flex gap-1 items-center cursor-pointer"
                                                                        onClick={() => {
                                                                            handleSelectedItemMoreMenu(
                                                                                item2.title,
                                                                                item
                                                                            )
                                                                        }}
                                                                    >
                                                                        <span>
                                                                            {
                                                                                item2.icon
                                                                            }
                                                                        </span>
                                                                        <span
                                                                            className={`${item2.title === lng('delete') ? 'text-[#E12E2E]' : 'text-[#575757]'}`}
                                                                        >
                                                                            {
                                                                                item2.title
                                                                            }
                                                                        </span>
                                                                    </div>
                                                                </li>
                                                            )
                                                        )}
                                                    </ul>
                                                )}
                                        </li>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-[12px] text-[#575757] text-center mt-4">
                                    {lng('pleaseSelectCategory')}
                                </p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {isOpenFullPopUp && selectedItemMoreMenu === lng('add') ? (
                <FullScreenPopUp>
                    <FullScreenPopUpNewServices
                        title={lng('addServices')}
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryName={setCategoryName}
                        setCategoryID={setCategoryID}
                        categoryID={categoryID}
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
                        emptyService={emptyService}
                        setEditService={setEditService}
                    />
                </FullScreenPopUp>
            ) : (
                ''
            )}

            {isOpenFullPopUp && selectedItemMoreMenu === lng('edit') ? (
                <FullScreenPopUp>
                    <FullScreenPopUpNewServices
                        title={lng('editServices')}
                        handleCloseFullPopUp={handleCloseFullPopUp}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryName={setCategoryName}
                        setCategoryID={setCategoryID}
                        categoryID={categoryID}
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
                        editedService={editService}
                        emptyService={emptyService}
                        setEditService={setEditService}
                    />
                </FullScreenPopUp>
            ) : (
                ''
            )}

            {isOpenFullPopUp && isAdding ? (
                <FullScreenPopUp>
                    <FullScreenPopUpNewServices
                        title={lng('addServices')}
                        handleCloseFullPopUp={() => {
                            handleCloseFullPopUp()
                            setIsAdding(false)
                        }}
                        sendServiceDataHandler={sendServiceDataHandler}
                        categoryName={categoryName}
                        setCategoryName={setCategoryName}
                        setCategoryID={setCategoryID}
                        categoryID={categoryID}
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

            {isOpenDeletePopUp && selectedItemMoreMenu === lng('delete') && (
                <FullScreenPopUp className="!bg-[#00000070]">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="w-[500px] h-[300px] bg-white border-2 border-[#E2E2E2] rounded-lg flex flex-col justify-around items-center pt-2">
                            <TrashSVG className="[&>path]:stroke-[#E12E2E] scale-[300%]" />
                            <h2 className="text-[22px] text-center">
                                {lng('areYouSureYouWantToDeleteService')}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-between items-center gap-5">
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] bg-[#004096] text-white rounded-lg cursor-pointer"
                                    onClick={() =>
                                        handleDeleteService(selectedServiceMore)
                                    }
                                >
                                    {lng('yes')}
                                </div>
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-lg cursor-pointer"
                                    onClick={() => setIsOpenDeletePopUp(false)}
                                >
                                    {lng('no')}
                                </div>
                            </div>
                        </div>
                    </div>
                </FullScreenPopUp>
            )}

            {isdeleteCat && (
                <FullScreenPopUp className="!bg-[#00000070]">
                    <div className="w-full h-full flex justify-center items-center">
                        <div className="w-[500px] h-[300px] bg-white border-2 border-[#E2E2E2] rounded-lg flex flex-col justify-around items-center pt-2">
                            <TrashSVG className="[&>path]:stroke-[#E12E2E] scale-[300%]" />
                            <h2 className="text-[22px] text-center mx-2">
                                {lng(
                                    'byDeletingThisCategoryAllServicesUnderThisCategoryWillBeDeleted'
                                )}
                            </h2>
                            <div className="flex w-[85%] md:w-[70%] justify-between items-center gap-5">
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] bg-[#004096] text-white rounded-lg cursor-pointer"
                                    onClick={() => {
                                        handleDeleteCategoryServices()
                                        setIsdeleteCat(false)
                                    }}
                                >
                                    {lng('yes')}
                                </div>
                                <div
                                    className="py-2 px-12 sm:px-16 text-[16px] border border-[#004096] text-[#004096] rounded-lg cursor-pointer"
                                    onClick={() => setIsdeleteCat(false)}
                                >
                                    {lng('no')}
                                </div>
                            </div>
                        </div>
                    </div>
                </FullScreenPopUp>
            )}

            {isEditCategory && (
                <PopUpNewCategory isAddCategoryPage={!isEditCategoryPage}>
                    <PopUpNewCategoryChild
                        isEditCategoryPage={isEditCategoryPage}
                        categoryIDForEdit={categoryIDForEdit}
                        initialCategoryData={categoryToEditData}
                        closePopUp={toggleEditCategory}
                        setIsOpenMore={setIsOpenMore}
                        isOpenMore={isOpenMore}
                        handleOpenCategoryServices={handleOpenCategoryServices}
                    />
                </PopUpNewCategory>
            )}
        </>
    )
}

export default CategoryOfServices
