import DropDownSelect from '@src/FrontHelpers/components/Public/dropdown/DropDownSelect'

const TimeSelect = ({ id, label, value, setStartTime }) => {
    const timeOptions = Array.from({ length: 24 }, (_, i) => {
        const hour = String(i).padStart(2, '0')
        return { value: `${hour}:00`, label: `${hour}:00` }
    })

    return (
        <div className="w-full">
            <label
                htmlFor={id}
                className="text-[#8C8C8C] text-[16px] font-medium block mb-2"
            >
                {label}
            </label>

            <DropDownSelect
                selectedOption={value}
                setSelectedOption={setStartTime}
                options={timeOptions}
                placeholderTxt="00:00"
            />
        </div>
    )
}

export default TimeSelect
