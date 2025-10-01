import DropDownSelect from '@src/FrontHelpers/components/Public/dropdown/DropDownSelect'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import DropDown from '../../../WatingList/DropDown'
import { useState } from 'react'

const RepeatSelect = ({ id, label, value, onChange, setRepeat }) => {
    const lng = FrontLang('dashboard')
    const options = [
        { value: 'none', label: lng('none') },
        { value: 'daily', label: lng('daily') },
        { value: 'weekly', label: lng('weekly') },
        { value: 'monthly', label: lng('monthly') },
    ]

    return (
        <div className="w-full mt-4 text-[#8C8C8C]">
            <label
                htmlFor={id}
                className="text-[#8C8C8C] text-[16px] font-medium block mb-2"
            >
                {label}
            </label>
            <DropDownSelect
                options={options}
                selectedOption={value}
                setSelectedOption={setRepeat}
                placeholderTxt={lng('none')}
            />
        </div>
    )
}

export default RepeatSelect

// <select
// id={id}
// name={id}
// value={value}
// onChange={onChange}
// style={{ padding: '0px 8px' }}
// className="w-full border rounded-[6px] bg-transparent h-[40px] !px-2"
// >
{
    /* {options.map(({ value, label }) => ( */
}
// <option key={value} value={value}>
{
    /* {label} */
}
{
    /* </option> */
}
// ))}
{
    /* </select> */
}
