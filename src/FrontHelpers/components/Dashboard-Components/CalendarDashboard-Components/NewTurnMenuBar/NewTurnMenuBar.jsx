import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const NewTurnMenuBar = ({
    FeatureMenuData,
    handleSelectItemMenu,
    selectMenuItem,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    return (
        <ul
            className={`sideBar w-full md:px-1 lg:px-2 ${isMobile ? 'flex justify-center gap-5' : 'flex flex-col items-center'}`}
        >
            {FeatureMenuData.map((item) => (
                <li
                    onClick={() => handleSelectItemMenu(item.ID)}
                    key={item.ID}
                    className={`${isMobile ? 'mt-1' : 'mt-5'} flex-col justify-center items-center cursor-pointer`}
                >
                    <div
                        className={`${selectMenuItem === item.ID ? 'bg-primary' : `bg-primaryLess ${item.ID == "customer" ? "[&>svg>*]:stroke-primary" : ""}`} flex justify-center items-center mx-auto w-10 h-10 rounded-[15px]`}
                    >
                        {item.image}
                    </div>
                    <p className="text-darkGray mt-2">{item.title}</p>
                </li>
            ))}
        </ul>
    )
}

export default NewTurnMenuBar
