import { useContext, useEffect, useRef, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { useDispatch, useSelector } from 'react-redux'
import { getSalonCategories } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import BottomAngleSVG from '@src/FrontHelpers/images/dashboardImages/BottomAngleSVG'
import Optional from '@src/FrontHelpers/components/Public/common/Optional'
import Required from '@src/FrontHelpers/components/Public/common/Required'
import { useMockData } from '@src/context/MockDataProvider'

const BasicServiceInformation = ({
    setBasicServiceData,
    basicServiceData,
    setCategoryName,
    setCategoryID,
    errors,
    categoryID,
}) => {
    const {
        salonID,
        isMobile,
        salonBranchState,
        finalData,
        editedServiceCon,
        updateEditedServiceConField,
        isEditMode,
    } = useContext(BusinessDashboard)
    const { options } = useMockData()
    const lng = FrontLang('dashboard')
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const [categoryDropdownOpen, setCategoryDropdownOpen] = useState(false)
    const [test, setTest] = useState(false)
    const dropdownRef = useRef(null)
    const typeDropdownRef = useRef(null)

    const changeHandler = (event) => {
        const { name, value } = event.target

        if (isEditMode) {
            if (name === 'category') {
                const findName = finalData[0]?.Categories?.find(
                    (item) => item._id === value
                )
                updateEditedServiceConField('category', {
                    ID: value,
                    name: findName?.name || '',
                })
            } else if (name === 'serviceType') {
                updateEditedServiceConField('serviceType', {
                    ID: value,
                    name: value,
                })
            } else {
                updateEditedServiceConField(name, value)
            }
        } else {
            if (name === 'category') {
                const findName = finalData[0]?.Categories?.find(
                    (item) => item._id === value
                )
                setCategoryID(value)
                setCategoryName(findName.name)
            } else {
                setBasicServiceData({
                    ...basicServiceData,
                    [name]: value,
                })
            }
        }
    }

    const [myState] = useSelector((state) => state.SalonUserPanelReducer.Salons)
    const dispatch = useDispatch()

    useEffect(() => {
        const Data = { salonID }
        dispatch(getSalonCategories(Data))
        const BranchData = {
            salonParentID: salonID,
        }
        // dispatch(getSalonBranchesAction(BranchData))
    }, [])

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setCategoryDropdownOpen(false)
            }
            if (
                typeDropdownRef.current &&
                !typeDropdownRef.current.contains(event.target)
            ) {
                setDropdownOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="basicInformation"
            >
                <div>{lng('basicInformation')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={`${
                    isMobile
                        ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]'
                        : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'
                } bg-mainWhite mx-auto`}
            >
                <section>
                    <form
                        className={`flex-col items-center ${
                            isMobile ? 'grid-cols-1 gap-3' : 'grid-cols-2 gap-3'
                        }`}
                        onChange={(event) => changeHandler(event)}
                    >
                        <div
                            className={`${
                                isMobile
                                    ? '[&>div]:w-full [&>div]:mb-5'
                                    : 'flex flex-col justify-between items-center gap-5 [&>div]:w-full'
                            }`}
                        >
                            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                                <div>
                                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                                        {lng('ServiceName')}
                                        <Required />
                                    </h3>
                                    <input
                                        className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${
                                            isMobile
                                                ? 'border-[1px] text-[12px]'
                                                : '  bg-mainWhite border-[2px]'
                                        }`}
                                        type="text"
                                        placeholder="..."
                                        name="name"
                                        value={
                                            editedServiceCon?.name ||
                                            basicServiceData.name
                                        }
                                    />
                                    {errors?.name && (
                                        <p className="text-red text-[14px] mt-1">
                                            {errors.name}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                                        {lng('ServiceType')}
                                        <Required />
                                    </h3>

                                    <div
                                        className="relative w-full"
                                        ref={typeDropdownRef}
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setDropdownOpen((prev) => !prev)
                                            }
                                            className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-10 flex items-center justify-between pr-3 pl-0.5 text-[#808080] rounded-lg cursor-default ${
                                                isMobile
                                                    ? 'border-[1px] text-[12px]'
                                                    : 'bg-mainWhite border-[2px]'
                                            }`}
                                        >
                                            {isEditMode
                                                ? options.find(
                                                      (opt) =>
                                                          opt.value ===
                                                          editedServiceCon
                                                              ?.serviceType
                                                              ?.name
                                                  )?.value ||
                                                  editedServiceCon?.serviceType
                                                      ?.name ||
                                                  '...'
                                                : options.find(
                                                      (opt) =>
                                                          opt.value ===
                                                          basicServiceData.serviceType
                                                  )?.value ||
                                                  basicServiceData.serviceType ||
                                                  '...'}

                                            <BottomAngleSVG
                                                width="14"
                                                height="14"
                                            />
                                        </button>
                                        {dropdownOpen && (
                                            <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg">
                                                {options.map((option) => (
                                                    <li
                                                        key={option.value}
                                                        onClick={() => {
                                                            if (option.disabled)
                                                                return
                                                            changeHandler({
                                                                target: {
                                                                    name: 'serviceType',
                                                                    value: option.value,
                                                                },
                                                            })
                                                            setDropdownOpen(
                                                                false
                                                            )
                                                        }}
                                                        className={`px-3 py-2 flex items-center ${
                                                            option.disabled
                                                                ? 'text-black'
                                                                : 'text-[#444] cursor-pointer hover:bg-[#E1E1E1]'
                                                        }`}
                                                        style={{
                                                            fontSize:
                                                                option.disabled
                                                                    ? '19px'
                                                                    : '15px',
                                                        }}
                                                    >
                                                        {!option.disabled && (
                                                            <span className="w-1 h-1 rounded-full border border-black ml-2"></span>
                                                        )}
                                                        <span>
                                                            {option.value}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}
                                    </div>
                                    {errors?.serviceType && (
                                        <p className="text-red text-[14px] mt-1">
                                            {errors.serviceType}
                                        </p>
                                    )}
                                </div>
                            </div>
                            <div className="flex-col md:flex-row flex items-center gap-5 [&>div]:w-full md:[&>div]:w-1/2">
                                <div>
                                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                                        {lng('grouping')}
                                        <Required />
                                    </h3>
                                    <div
                                        className="relative w-full"
                                        ref={dropdownRef}
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setCategoryDropdownOpen(
                                                    (prev) => !prev
                                                )
                                            }
                                            className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-10 flex items-center justify-between pr-3 pl-0.5 text-[#808080] rounded-lg cursor-default ${
                                                isMobile
                                                    ? 'border-[1px] text-[12px]'
                                                    : 'bg-mainWhite border-[2px]'
                                            }`}
                                        >
                                            {isEditMode
                                                ? myState?.Categories?.find(
                                                      (cat) => cat._id === test
                                                  )?.name ||
                                                  myState?.Categories?.find(
                                                      (cat) =>
                                                          cat._id ===
                                                          editedServiceCon
                                                              ?.category?.ID
                                                  )?.name
                                                : myState?.Categories?.find(
                                                      (cat) =>
                                                          cat._id ===
                                                          (test || categoryID)
                                                  )?.name || '...'}

                                            <BottomAngleSVG
                                                width="14"
                                                height="14"
                                            />
                                        </button>

                                        {categoryDropdownOpen && (
                                            <ul className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg max-h-60 overflow-y-auto shadow-lg">
                                                {myState?.Categories?.map(
                                                    (option) => (
                                                        <li
                                                            key={option._id}
                                                            onClick={() => {
                                                                setCategoryID(
                                                                    option._id
                                                                )
                                                                setTest(
                                                                    option._id
                                                                )
                                                                setCategoryName(
                                                                    option.name
                                                                )
                                                                setCategoryDropdownOpen(
                                                                    false
                                                                )
                                                            }}
                                                            className="px-3 py-2 flex items-center text-[#444] cursor-pointer hover:bg-[#E1E1E1]"
                                                        >
                                                            <span className="text-[15px]">
                                                                {option.name}
                                                            </span>
                                                        </li>
                                                    )
                                                )}
                                            </ul>
                                        )}
                                    </div>
                                    {errors?.category && (
                                        <p className="text-red text-[14px] mt-1">
                                            {errors.category}
                                        </p>
                                    )}
                                </div>
                                <div>
                                    <h3 className="mb-2 text-[16px] text-[#292D32]">
                                        {lng('branch')}
                                    </h3>
                                    <select
                                        className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[40px] px-3 text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px] ' : '  bg-mainWhite  border-[2px]'}`}
                                        name="branch"
                                        id="branch"
                                    >
                                        <option value={finalData[0]?._id}>
                                            {finalData[0]?.name}
                                        </option>
                                        {salonBranchState?.map(
                                            (branch, index) => (
                                                <option
                                                    key={index}
                                                    value={branch._id}
                                                    className="text-[18px]"
                                                >
                                                    {finalData[0]?.name +
                                                        (index + 1)}
                                                </option>
                                            )
                                        )}
                                    </select>
                                </div>
                            </div>
                        </div>
                        <div className="mt-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center mb-2">
                                    <h3 className="text-[16px] text-[#292D32]">
                                        {lng('Description')}
                                    </h3>
                                    <Optional />
                                </div>
                                <div className="text-[#808080]">
                                    {basicServiceData?.description.length}/500
                                </div>
                            </div>
                            <textarea
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto min-h-[130px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg leading-6 ${isMobile ? 'border text-[14px] py-1' : 'border-2 py-2'}`}
                                type="text"
                                name="description"
                                placeholder={lng(
                                    'addShortDescriptionAboutThisService'
                                )}
                                value={
                                    editedServiceCon?.description ||
                                    basicServiceData.description
                                }
                                maxLength={500}
                            />
                        </div>
                    </form>
                </section>
            </div>
        </>
    )
}

export default BasicServiceInformation
