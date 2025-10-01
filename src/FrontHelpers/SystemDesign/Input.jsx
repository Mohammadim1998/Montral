import { useContext } from "react"
import { BusinessDashboard } from "../../context/BusinessDashboardProvider"

const Input = ({
    type,
    name,
    value,
    changeInputHandler,
    placeholder,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <input
            className={` bg-transparent rounded-md h-[35px] border-[1px] border-primary p-2 ${isMobile ? 'w-[90%] placeholder:text-[12px]' : 'w-[50%]'}`}
            type={type}
            placeholder={placeholder}
            name={name}
            value={value}
            onChange={(e) => changeInputHandler(e)}
        />
    )
}

export default Input
