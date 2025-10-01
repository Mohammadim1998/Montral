import { useContext, useState } from 'react'
// context
import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
// svg & images
import TrashSVG from '@src/FrontHelpers/images/dashboardImages/TrashSVG'
// components
import DropDownSelect from '@src/FrontHelpers/components/Public/dropdown/DropDownSelect'
import { EditSalonServiceAction } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'
import { useDispatch } from 'react-redux'
import { toast } from 'react-toastify'

const EditService = ({ service, setIsEditActive }) => {
    if (!service?._id) return null
    const { finalData, salonID } = useContext(BusinessDashboard)
    const [selectedDiscount, setSelectedDiscount] = useState(null)
    const [selectedTime, setSelectedTime] = useState(null)
    const [selectedEmployee, setSelectedEmployee] = useState(null)
    const [price, setPrice] = useState('')
    const dispatch = useDispatch()
    const discountOptions = [
        { value: 'nodiscount', label: 'تخفیف ندارد' },
        { value: 'hasdiscount', label: 'تخفیف دارد' },
    ]

    const timeOptions = [
        { value: '10', label: '10 دقیقه' },
        { value: '20', label: '20 دقیقه' },
        { value: '30', label: '30 دقیقه' },
        { value: '40', label: '40 دقیقه' },
        { value: '50', label: '50 دقیقه' },
        { value: '60', label: '60 دقیقه' },
    ]

    const employersOptions = finalData[0]?.Specialists?.map((spc) => {
        return {
            specialistID: spc.specialistID || spc._id,
            specialistName: spc.FullName,
            time: { value: '20', unit: 'min' },
            type: 'constantPrice',
            value: 3500000,
            value: spc.FullName,
            label: spc.FullName,
        }
    })
    console.log({
        selectedDiscount,
        selectedTime,
        selectedEmployee,
    })
    const serviceEmployers = service.ServiceEmployers || []
    const finalObj = { ...selectedEmployee }
    delete finalObj.value
    delete finalObj.label
    const finalServiceEmployers = [...serviceEmployers]
    if (finalObj?.specialistID) {
        finalServiceEmployers.push(finalObj)
    }
    // edit logic
    const editSelectedServiceHandler = async (e) => {
        e.preventDefault()
        const DATA = {
            SalonID: salonID,
            body: {
                ServiceID: service._id,
                priceData: service?.Price?.map((item) => ({
                    _id: item._id,
                    time: selectedTime?.value ?? item.time.value,
                    price: price || item?.value,
                    priceType: item?.type,
                })),
                ServiceEmployers: finalServiceEmployers,
            },
        }
        console.log('DATA', DATA)
        try {
            dispatch(EditSalonServiceAction(DATA))
            setIsEditActive(false)
            toast.success(`ویرایش خدمت با موفقیت انجام شد.`)
        } catch (error) {
            console.log('update err >>>', error)
        }
    }

    return (
        <div className="w-full">
            <form onSubmit={editSelectedServiceHandler}>
                <div className="grid grid-cols-2 gap-4 gap-y-8">
                    {/* قیمت */}
                    <div className="flex flex-col gap-2 text-[#8C8C8C]">
                        <label className="font-bold text-base" htmlFor="price">
                            قیمت
                        </label>
                        <div className="bg-white border-[1px] border-[#9A9A9A] rounded-md text-sm font-normal h-10 flex items-center gap-x-1 px-2">
                            <input
                                type="number"
                                id="price"
                                name="price"
                                value={price}
                                onChange={(e) => setPrice(e.target.value)}
                                placeholder="200"
                                className="h-full w-full px-1"
                            />
                            <div className="text-sm font-normal">تومان</div>
                        </div>
                    </div>

                    {/* تخفیف */}
                    <div className="flex flex-col gap-2 text-[#8C8C8C]">
                        <label
                            className="font-bold text-base"
                            htmlFor="discount"
                        >
                            تخفیف
                        </label>
                        <DropDownSelect
                            options={discountOptions}
                            selectedOption={selectedDiscount}
                            setSelectedOption={setSelectedDiscount}
                            placeholderTxt="انتخاب کنید"
                            // isClearable={false}
                            // isSearchable={false}
                            selectedValueColor={'#242424'}
                        />
                    </div>

                    {/* مدت زمان */}
                    <div className="flex flex-col gap-2 text-[#8C8C8C]">
                        <label className="font-bold text-base" htmlFor="time">
                            مدت زمان
                        </label>
                        <DropDownSelect
                            options={timeOptions}
                            selectedOption={selectedTime}
                            setSelectedOption={setSelectedTime}
                            placeholderTxt="انتخاب کنید"
                            selectedValueColor={'#242424'}
                            menuMaxHeight={300}
                        />
                    </div>

                    {/* کارمندان */}
                    <div className="flex flex-col gap-2 text-[#8C8C8C]">
                        <label
                            className="font-bold text-base"
                            htmlFor="employee"
                        >
                            کارمندان
                        </label>
                        <DropDownSelect
                            options={employersOptions}
                            selectedOption={selectedEmployee}
                            setSelectedOption={setSelectedEmployee}
                            placeholderTxt="انتخاب کنید"
                            selectedValueColor={'#242424'}
                        />
                    </div>
                </div>

                <div className="w-full h-[2px] bg-[#222E441A] mt-[61px] mb-[70px]"></div>

                <div className="w-full flex items-center gap-4">
                    <button
                        type="submit"
                        className="w-full h-12 text-[15px] rounded-3xl bg-[#B1C9E9] text-[#222E44] text-base font-bold cursor-pointer"
                    >
                        ذخیره
                    </button>
                    <div className="w-12 h-12 border-[1px] border-[#B1C9E9] flex justify-center items-center shrink-0 rounded-lg cursor-pointer">
                        <TrashSVG width={32} stroke="#FC5555" />
                    </div>
                </div>
            </form>
        </div>
    )
}

export default EditService
