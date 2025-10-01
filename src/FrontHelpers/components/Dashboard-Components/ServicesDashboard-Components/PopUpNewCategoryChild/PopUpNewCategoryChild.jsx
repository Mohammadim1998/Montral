import { useContext, useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'
import {
    addSalonCategoriesAction,
    editSalonCategory,
    getSalonBranchesAction,
} from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowBottomSVG from '../../../../images/dashboardImages/ArrowBottomSVG'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'

const PopUpNewCategoryChild = ({
    children,
    isEditCategoryPage,
    closePopUp,
    categoryIDForEdit,
    setIsOpenMore,
    isOpenMore,
    initialCategoryData,
    handleOpenCategoryServices,
}) => {
    const {
        salonID,
        isMobile,
        salonBranchState,
        finalData,
        setIsOpen,
        isOpen,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [errors, setErrors] = useState({})

    const colorPalette = [
        { id: 1, color: '#0D47A1' },
        { id: 2, color: '#1976D2' },
        { id: 3, color: '#42A5F5' },
        { id: 4, color: '#BBDEFB' },
        { id: 5, color: '#1B5E20' },
        { id: 6, color: '#388E3C' },
        { id: 7, color: '#66BB6A' },
        { id: 8, color: '#C8E6C9' },
        { id: 9, color: '#B71C1C' },
        { id: 10, color: '#E53935' },
        { id: 11, color: '#EF5350' },
        { id: 12, color: '#FFCDD2' },
        { id: 13, color: '#E65100' },
        { id: 14, color: '#FB8C00' },
        { id: 15, color: '#FFA726' },
        { id: 16, color: '#FFE0B2' },
        { id: 17, color: '#F57F17' },
        { id: 18, color: '#FBC02D' },
        { id: 19, color: '#FFEB3B' },
        { id: 20, color: '#FFF9C4' },
        { id: 21, color: '#4A148C' },
        { id: 22, color: '#8E24AA' },
        { id: 23, color: '#BA68C8' },
        { id: 24, color: '#E1BEE7' },
        { id: 25, color: '#880E4F' },
        { id: 26, color: '#D81B60' },
        { id: 27, color: '#EC407A' },
        { id: 28, color: '#F8BBD0' },
        { id: 29, color: '#3E2723' },
        { id: 30, color: '#795548' },
        { id: 31, color: '#A1887F' },
        { id: 32, color: '#D7CCC8' },
        { id: 33, color: '#263238' },
        { id: 34, color: '#546E7A' },
        { id: 35, color: '#90A4AE' },
        { id: 36, color: '#CFD8DC' },
        { id: 37, color: '#1A237E' },
        { id: 38, color: '#3F51B5' },
        { id: 39, color: '#7986CB' },
        { id: 40, color: '#C5CAE9' },
        { id: 41, color: '#004D40' },
        { id: 42, color: '#009688' },
        { id: 43, color: '#4DB6AC' },
        { id: 44, color: '#B2DFDB' },
        { id: 45, color: '#BF360C' },
        { id: 46, color: '#FF5722' },
        { id: 47, color: '#FF8A65' },
        { id: 48, color: '#FFCCBC' },
        { id: 49, color: '#33691E' },
        { id: 50, color: '#8BC34A' },
        { id: 51, color: '#AED581' },
        { id: 52, color: '#DCEDC8' },
        { id: 53, color: '#000000' },
        { id: 54, color: '#607D8B' },
        { id: 55, color: '#B0BEC5' },
        { id: 56, color: '#DDDDDD' },
    ]

    const [categoryFormData, setCategoryFormData] = useState({
        name: '',
        color: colorPalette[0].color,
        description: '',
    })

    const className =
        'w-full h-[35px] text-[#303030] rounded-[7px] px-4 border-lighterGray border-[1px] text-[13px]'

    const [isOpenPalette, setIsOpenPalette] = useState(false)
    const dispatch = useDispatch()

    const handleIsOpenPalette = () => {
        setIsOpenPalette((prev) => !prev)
    }

    const [selectedColor, setSelectedColor] = useState('')

    const handleSelectColor = (id, color) => {
        setSelectedColor(id)
        setCategoryFormData({
            ...categoryFormData,
            color,
        })
        handleIsOpenPalette()
    }

    const changeHandler = (e) => {
        const { name, value } = e.target
        setCategoryFormData({
            ...categoryFormData,
            [name]: value,
        })
    }

    const addNewCategoryHandler = () => {
        let newErrors = {}

        if (!categoryFormData.name.trim()) {
            newErrors.name = 'نام دسته بندی الزامی است'
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors)
            return
        }

        setErrors({})

        const body = {
            name: categoryFormData.name,
            color: categoryFormData.color,
        }

        if (categoryFormData.description.trim() !== '') {
            body.description = categoryFormData.description.trim()
        }

        const Data = {
            salonID,
            body,
        }

        dispatch(addSalonCategoriesAction(Data))
        closePopUp()
        setIsOpen(!isOpen)
        isOpenMore ? setIsOpenMore(false) : null
        toast.success(`${categoryFormData.name} ${lng('addedToCategory')}`)
    }

    const editCategoryHandler = () => {
        const body = {
            name: categoryFormData.name,
            color: categoryFormData.color,
            description: categoryFormData.description,
        }

        const Data = {
            salonID,
            categoryID: categoryIDForEdit,
            body,
        }

        dispatch(editSalonCategory(Data))
        closePopUp()
        handleOpenCategoryServices('all', null, '')
    }

    useEffect(() => {
        const BranchData = {
            salonParentID: salonID,
        }
        dispatch(getSalonBranchesAction(BranchData))
    }, [])

    useEffect(() => {
        if (isEditCategoryPage && initialCategoryData) {
            setCategoryFormData(initialCategoryData)
            const selected = colorPalette.find(
                (c) => c.color === initialCategoryData.color
            )
            if (selected) setSelectedColor(selected.id)
        }
    }, [initialCategoryData, isEditCategoryPage])

    return (
        <div className="p-5 max-w-full h-full">
            <div>
                <p className="pb-1 text-[14px]">{lng('categoryName')}</p>
                <input
                    className={className}
                    type="text"
                    name="name"
                    value={categoryFormData?.name}
                    onChange={(e) => changeHandler(e)}
                    placeholder={lng('hairServices')}
                />
                {errors.name && (
                    <p className="text-red text-[12px] mt-1">{errors.name}</p>
                )}
            </div>
            <div className="mt-5 flex justify-between items-center gap-2 [&>div]:w-1/2">
                <div>
                    <p className="pb-1 text-[14px]">{lng('branch')}</p>
                    <select
                        className={`border-[#E2E2E2] border bg-mainWhite w-full mx-auto h-[35px] px-3 text-graySlate ${isMobile ? ' rounded-[3px] text-[12px] ' : '  bg-mainWhite rounded-[5px]'}`}
                        name="branch"
                        id="branch"
                    >
                        <option value={finalData[0]?._id}>
                            {finalData[0]?.name}
                        </option>
                        {salonBranchState?.map((branch, index) => (
                            <option key={index} value={branch._id}>
                                {finalData[0]?.name + (index + 1)}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <p className="pb-1 text-[14px]">{lng('reserveColor')}</p>
                    <div
                        onClick={handleIsOpenPalette}
                        className="w-full h-[35px] relative flex justify-between items-center rounded-[5px] px-4 border-[#E2E2E2] border"
                        type="text"
                        placeholder={lng('hairServices')}
                    >
                        <div
                            className="w-[17px] h-[17px] rounded-full"
                            style={{
                                backgroundColor:
                                    colorPalette.find(
                                        (item) => item.id === selectedColor
                                    )?.color || '#0D47A1',
                            }}
                        ></div>

                        <div>
                            <ArrowBottomSVG
                                width="9"
                                className="[&>path]:fill-[#2e2b2b] relative right-2"
                            />
                        </div>
                    </div>
                </div>
            </div>
            {isOpenPalette ? (
                <ul className="w-[83%] min-[945px]:w-[87%] lg:w-[45%] absolute lg:top-[215px] left-5 cursor-pointer max-h-[225px] overflow-y-auto flex flex-wrap items-center mx-auto  bg-mainWhite rounded-[10px] drop-shadow-lg [&>li]:w-1/2 [&>li:hover]:bg-[#f5f5f5]">
                    {colorPalette.map((item) => (
                        <li
                            onClick={() =>
                                handleSelectColor(item.id, item.color)
                            }
                            key={item.id}
                        >
                            <div
                                style={{ backgroundColor: item.color }}
                                className="w-[17px] h-[17px] rounded-full my-3 mr-3 text-[12px]"
                            ></div>
                        </li>
                    ))}
                </ul>
            ) : null}
            <p className="py-2 text-darkGrayLess text-[12px]">
                {lng(
                    'toAdjustHowColorsAreDisplayedInTheCalendarSeeYourCalendarSettingsPageUnderSettings'
                )}
            </p>
            <div className="flex items-center justify-between">
                <div className="pb-1 text-[14px]">
                    {lng('description')}{' '}
                    <Optional />
                </div>
                <div className="text-[#808080]">
                    {categoryFormData?.description.length}/500
                </div>
            </div>
            <textarea
                className="w-full p-2 h-[90px] text-[#303030] rounded-[7px] px-4 border-lighterGray border-[1px]"
                type="text"
                name="description"
                value={categoryFormData?.description}
                onChange={(e) => changeHandler(e)}
                maxLength={500}
            ></textarea>
            <div className="flex justify-between items-center mt-10 ">
                <div
                    className="py-2 px-5 lg:px-10 text-[16px] bg-[#004096] text-white rounded-md cursor-pointer"
                    onClick={
                        isEditCategoryPage
                            ? editCategoryHandler
                            : addNewCategoryHandler
                    }
                >
                    {lng('add')}
                </div>
                <div
                    className="py-2 px-5 lg:px-10 text-[16px] border border-[#004096] text-[#004096] rounded-md cursor-pointer"
                    onClick={() => {
                        closePopUp()
                        setIsOpen(!isOpen)
                        isOpenMore ? setIsOpenMore(false) : null
                    }}
                >
                    {lng('determent')}
                </div>
            </div>
            {children}
        </div>
    )
}

export default PopUpNewCategoryChild
