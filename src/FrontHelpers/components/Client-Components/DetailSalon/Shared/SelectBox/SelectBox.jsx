import { useEffect, useState } from 'react'
import persian from 'react-date-object/calendars/persian'
import persian_fa from 'react-date-object/locales/persian_fa'
import DatePicker from 'react-multi-date-picker'
import AngleSVG from '../../../../../images/clientImages/SVGImages/AngleSVG'

const SelectBox = ({ icon: Icon, placeholder, onClick, isOpen, isDate }) => {
    const [CalenderType, setCalenderType] = useState('fa')
    const [CalenderLocal, setCalenderLocal] = useState()

    useEffect(() => {
        setCalenderType(persian)
        setCalenderLocal(persian_fa)
    }, [])

    return (
        <div className="bg-[#F3F4F6] w-full flex justify-between items-center rounded-[10px] pl-2">
            <div className="relative w-full flex" onClick={onClick}>
                <div className="absolute right-2 top-3 z-50 ">
                    <Icon width="20" height="20" />
                </div>
                <div
                    className={`text-[#575757] bg-[#F3F4F6] w-full cursor-pointer px-3 pr-9 flex rounded-[10px] items-center justify-between overflow-hidden ${isDate ? 'h-[43px] [&>div]:!h-full [&>div>div:last-child>div>div]:!shadow-lg' : 'py-[9.5px]'}`}
                >
                    {isDate ? (
                        <DatePicker
                            format="YYYY/MM/DD"
                            calendar={CalenderType}
                            locale={CalenderLocal}
                            placeholder={placeholder}
                            inputClass="w-full h-full relative left-8 pr-9 bg-[#F3F4F6] cursor-pointer text-[#575757] placeholder:text-[#808080]"
                            arrowClassName="hidden"
                            calendarPosition="bottom-start"
                        />
                    ) : (
                        <p className="w-full">{placeholder}</p>
                    )}
                </div>
            </div>
            <AngleSVG className={isOpen ? '' : 'rotate-180'} />
        </div>
    )
}

export default SelectBox
