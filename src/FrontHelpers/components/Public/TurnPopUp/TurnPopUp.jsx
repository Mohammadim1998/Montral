import { useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import LeftSidePopUpNewTurn from '../../Dashboard-Components/CalendarDashboard-Components/LeftSidePopUpNewTurn/LeftSidePopUpNewTurn'
import PopUpCancel from '../../Dashboard-Components/CalendarDashboard-Components/PopUpCancel/PopUpCancel'

const TurnPopUp = ({ handleOpenBottomPopUp, handleOpenPopUp, isOpenPopUp , onSelectedItemSideMenu }) => {
    const lng = FrontLang('dashboard')
    const addOption = [
        {
            ID: 'newTurn',
            title: lng('SetUpReservation'),
        },
        {
            ID: 'blockingTimeRegistration',
            title: lng('blockingTime'),
        },
    ]
    const [selected, setSelected] = useState('')
    const handleSelected = (ID) => {
        setSelected(ID)
        handleOpenPopUp()
    }
    return (
        <div>
            <div className="w-[16%] h-[3px] bg-[#C8C8C8] rounded-full mt-3 mx-auto "></div>
            <ul className="p-3 text-graySlate">
                {addOption.map((item, index) => (
                    <li
                        key={index}
                        className="p-4 hover:bg-[#F5F5F5] cursor-pointer rounded-[10px] text-[#292929]"
                        onClick={() => {
                            if(item.ID === 'newTurn') {
                                onSelectedItemSideMenu('calendar')
                                handleOpenBottomPopUp()
                            }
                            else handleSelected(item.ID)
                        }}
                    >
                        <span>{item.title}</span>
                    </li>
                ))}
            </ul>

            {/* {isOpenPopUp && selected === 'newTurn' && (
                <LeftSidePopUpNewTurn
                    handleOpenPopUp={handleOpenPopUp}
                    handleOpenBottomPopUp={handleOpenBottomPopUp}
                />
            )} */}
            {isOpenPopUp && selected === 'blockingTimeRegistration' && (
                <PopUpCancel
                    handleOpenPopUp={handleOpenPopUp}
                    isOpenPopUp={isOpenPopUp}
                />
            )}
        </div>
    )
}

export default TurnPopUp
