import React, { useEffect, useState } from 'react'
import DropDown from './DropDown'
import DropDownSelect from '@src/FrontHelpers/components/Public/dropdown/DropDownSelect'
import SimpleDropDown from '@src/FrontHelpers/components/Public/dropdown/SimpleDropDown'
import ArrowBottomSVG from '@src/FrontHelpers/images/dashboardImages/ArrowBottomSVG'
import { toast } from 'react-toastify'
import { useDispatch } from 'react-redux'
import { changeOnSelectingDate } from '@src/FrontHelpers/redux/UserPanel/Salon/SalonUserPanelAction'

const CustomToast = ({ message }) => (
    <div className="flex items-center gap-3 text-white justify-center font-iranSans">
        <span className="font-bold text-lg">{message}</span>
    </div>
)
const PendingApproval = ({
    DataReserves,
    orders,
    defaultUser,
    closeLeftSide,
    setSelectedTimeStamp,
}) => {
    const [selectedActionFilter, setSelectedActionFilter] = useState('')

    const [selectedFilterOption, setSelectedFilterOption] = useState(
        DataReserves[0]
    )

    const mockDataDrop = [
        {
            id: 'newTurn',
            title: 'نوبت جدید',
            value: 'نوبت جدید',
            label: 'نوبت جدید',
        },
        {
            id: 'canceledAppointment',
            value: 'کنسلی',
            title: 'کنسلی',
            label: 'کنسلی',
        },
    ]

    const generateTodatDateFormatted = () => {
        const today = new Date()

        const formatter = new Intl.DateTimeFormat('fa-IR', {
            weekday: 'long',
            day: 'numeric',
            month: 'long',
        })

        const parts = formatter.formatToParts(today)

        const weekday = parts.find((p) => p.type === 'weekday')?.value
        const day = parts.find((p) => p.type === 'day')?.value
        const month = parts.find((p) => p.type === 'month')?.value

        return `${weekday} ${day} ${month} ماه`
    }

    // تبدیل به شروع روز برای مقایسه
    const getStartOfDay = (date) => {
        const d = new Date(date)
        d.setHours(0, 0, 0, 0)
        return d
    }
    const filteredOrders = orders?.filter((o) => {
        if (o.status !== 'pending') return false

        const orderDate = getStartOfDay(new Date(Number(o.createdAt))) // 🔹 تایم‌استمپ به Date
        const today = getStartOfDay(new Date())

        switch (selectedFilterOption?.value) {
            case 'امروز':
                return orderDate.getTime() === today.getTime()

            case 'سه روز آینده':
                return (
                    orderDate >= today &&
                    orderDate <=
                        new Date(today.getTime() + 3 * 24 * 60 * 60 * 1000)
                )

            case '7 روز آینده':
                return (
                    orderDate >= today &&
                    orderDate <=
                        new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000)
                )

            case '30 روز آینده':
                return (
                    orderDate >= today &&
                    orderDate <=
                        new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000)
                )

            case 'همه رزروها':
            default:
                return true
        }
    })
    const handleOptionSelect = (id) => {
        setSelectedTimeStamp(undefined)
        closeLeftSide(false)

        let toastMessage = ''
        if (id === 'newTurn') {
            toastMessage = 'یک تایم رزرو انتخاب کنید'
        } else if (id === 'canceledAppointment') {
            toastMessage = 'یک تایم ;کنسلی انتخاب کنید'
        }

        toast(<CustomToast message={toastMessage} />, {
            position: 'top-center',
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            style: {
                backgroundColor: '#004096',
                borderRadius: '12px',
                fontSize: '60px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2)',
                width: '400px',
            },
            progressStyle: {
                background: '#fff',
            },
        })
    }

    useEffect(() => {
        if (selectedActionFilter?.value) {
            handleOptionSelect(selectedActionFilter?.id)
        }
    }, [selectedActionFilter])
    return (
        <div className="w-full">
            <div className="w-full flex justify-between gap-3 items-center p-3">
                <SimpleDropDown
                    options={DataReserves}
                    onSelect={(val) => console.log('Selected:', val)}
                    inputClassName="!border-[#E7EFFA] !rounded-[20px]"
                    menuClassName="bg-gray-50 shadow-md !max-h-[500px] "
                    itemHoverClassName=" !text-[#222E44] !text-[16px]"
                    ArrowIcon={<ArrowBottomSVG />}
                    placeholder={'همه رزروها'}
                    customeItem={generateTodatDateFormatted()}
                    selected={selectedFilterOption}
                    setSelected={setSelectedFilterOption}
                />
                <DropDownSelect
                    options={mockDataDrop}
                    selectedOption={selectedActionFilter}
                    setSelectedOption={setSelectedActionFilter}
                    placeholderTxt={'افزودن'}
                    // borderVal={''}

                    borderRadius={'20px'}
                    bgColor={'#004096'}
                    widthSize={'111px'}
                    placeholdeColor="#fff"
                    isSearchable={false}
                    isClearable={false}
                />
            </div>

            {filteredOrders?.length > 0 ? (
                <div className="mt-5">
                    {filteredOrders.map((item) => (
                        <div
                            key={item._id}
                            className="bg-mainWhite rounded-[10px] w-full h-[140px] p-4 shadow-lg mt-2"
                        >
                            <div className="flex items-center gap-4">
                                <div className="border-[#FC5555] border-[2px] rounded-full w-[50px] h-[50px] text-black">
                                    {/* آواتار یا آیکن */}
                                </div>
                                <div className="flex flex-col gap-2">
                                    <p className="text-[20px] leading-4">
                                        {defaultUser}
                                    </p>
                                    <p className="text-primary text-[10px]">
                                        {new Intl.DateTimeFormat('fa-IR', {
                                            year: 'numeric',
                                            month: 'short',
                                            day: '2-digit',
                                            hour: '2-digit',
                                            minute: '2-digit',
                                        }).format(
                                            new Date(Number(item.createdAt))
                                        )}
                                    </p>
                                </div>
                            </div>
                            <div className="flex justify-between items-center mt-6 relative">
                                <p className="text-[14px] !font-normal text-[#222E44]">
                                    رزرو شده توسط {defaultUser}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="mt-5 text-center text-gray-500">
                    هیچ سفارشی برای این بازه وجود ندارد
                </p>
            )}
        </div>
    )
}

export default PendingApproval
