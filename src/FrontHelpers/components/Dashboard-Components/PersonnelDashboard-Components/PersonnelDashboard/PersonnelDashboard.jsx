import { useContext, useEffect, useState } from 'react'
// components
import PersonnelMembersWrapper from '../../PersonnelDashboard-Components/PersonnelMembers/PersonnelMembersWrapper/PersonnelMembersWrapper'
import PersonnelSchedule from '../PersonnelSchedule/PersonnelSchedule'
import HairSalonSettings from '../../PersonnelDashboard-Components/PersonnelSchedule/HairSalonSettings/HairSalonSettings'
//CONTEXT
//Funcs
import FrontLang from '../../../../Funcs/Langs/FrontLang'
// Redux
import { useDispatch } from 'react-redux'
import { getSalonSpecialist } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const PersonnelDashboard = ({
    handleOpenBottomPopUp,
    selectedItemSide,
    selectedItemSideMenu,
}) => {
    const {
        salonID,
        finalData,
        isMobile,
        isDropdownOpen,
        setIsDropdownOpen,
        defaultSubItem,
        setDefaultSubItem,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const [selected, setSelected] = useState('')
    const [isOpen, setIsOpen] = useState(false)
    const [isOpenPopUp, setIsOpenPopUp] = useState(false)

    const dispatch = useDispatch()

    useEffect(() => {
        const Data = {
            salonID,
        }
        dispatch(getSalonSpecialist(Data))
    }, [finalData[0]])

    const handleRemoveSelected = () => {
        setSelected('')
    }
    const handleOpenPopUp = () => {
        setIsOpenPopUp((prev) => !prev)
    }
    const handleClosePopUp = () => {
        handleOpenPopUp()
        handleRemoveSelected()
    }

    const [selectedItemPersonnelMenu, setSelectedItemPersonnelMenu] = useState(
        lng('personnelMembers')
    )

    const handlePersonnelItemSelected = (title) => {
        setSelectedItemPersonnelMenu(title)
    }

   

    return (
        <div
            className={`absolute pb-10  ${isMobile ? 'w-full top-[20%] p-3' : 'w-[82%] right-[16%] top-[10%]'} `}
        >
            <div className={` w-full min-h-screen ${isMobile ? '' : ''}`}>
                {selectedItemSide === 'members' ? (
                    <PersonnelMembersWrapper
                        handleSelectedItem={handlePersonnelItemSelected}
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                    />
                ) : null}
                {selectedItemSide === 'schedule' ? (
                    <PersonnelSchedule
                        selected={selected}
                        setSelected={setSelected}
                        isOpen={isOpen}
                        setIsOpen={setIsOpen}
                        isOpenPopUp={isOpenPopUp}
                        handleOpenPopUp={handleOpenPopUp}
                        handleClosePopUp={handleClosePopUp}
                        btnText={lng('add')}
                        handleOpenBottomPopUp={handleOpenBottomPopUp}
                        handleSelectedItem={handlePersonnelItemSelected}
                    />
                ) : null}
            </div>
        </div>
    )
}

export default PersonnelDashboard
