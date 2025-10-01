import { useContext, useEffect, useState } from 'react'
import LeftSidePopUp from '../../../../Public/LeftSidePopUp/LeftSidePopUp'
import SearchBarberMembers from '../../../../Public/SearchBar/SearchBarberMembers'
import HairdressingTeamAdd from '../PersonnelMembersWrapper/HairdressingTeamAdd/HairdressingTeamAdd'
import TeamMembers from '../TeamMembers/TeamMembers'
import LeftSidePopUPCheck from '../PersonnelMembersWrapper/LeftSidePopUPCheck/LeftSidePopUPCheck'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import Banner from '../../../ServicesDashboard-Components/ServicesDashboard/Banner'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'
import FullScreenPopUp from '@src/FrontHelpers/components/Public/FullScreenPopUp/FullScreenPopUp'
import PopUpNewMembershipWrapper from '../../PupUpNewMembership/PopUpNewMembershipWrapper/PopUpNewMembershipWrapper'
import { toast } from 'react-toastify'

const PersonnelMembersWrapper = ({
    handleSelectedItem,
    handleOpenBottomPopUp,
    isOpenPopUpMain,
}) => {
    const {
        finalData,
        isMobile,
        setSidebarMobileZIndex,
        setIsOpen,
        isOpen,
        editMyPersonnel,
        setEditMyPersonnel,
        isSpecOpenPopUp,
        setIsSpecOpenPopUp,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    useEffect(() => {
        setIsOpen(false)
    }, [])

    const [selectedPerssonel, setSelectedPerssonel] = useState([])

    const [searchQuery, setSearchQuery] = useState('')
    const [selectedPossibilitiesItem, setSelectedPossibilitiesItem] =
        useState('')
    const [filterStatus, setFilterStatus] = useState('')

    const findPersonnel = Array.isArray(finalData[0]?.Specialists)
        ? finalData[0].Specialists.find(
              (item) => item._id === selectedPerssonel?._id
          )
        : null
    const [smallMenuIdToggle, setSmallMenuIdToggle] = useState('')

    const [isOpenMenuPossibilities, setIsOpenMenuPossibilities] =
        useState(false)
    const handleOpenMenuPossibilities = (personnel) => {
        setIsOpenMenuPossibilities((prev) => !prev)
        setSmallMenuIdToggle(personnel._id)
        if (isOpenMenuPossibilities) {
            setSidebarMobileZIndex('')
        } else {
            setSidebarMobileZIndex('z-10')
        }
    }
    const handleOpenPopUp = () => {
        setIsSpecOpenPopUp((prev) => !prev)
        setIsOpen(!isOpen)
    }
    useEffect(() => {
        if (isOpen || isSpecOpenPopUp) {
            document.body.style.overflow = 'hidden'
        } else {
            document.body.style.overflow = 'auto'
        }
        return () => {
            document.body.style.overflow = 'auto'
        }
    }, [isOpen, isSpecOpenPopUp])
    const handleRemoveSelected = () => {
        handleOpenPopUp()
        setSelectedPerssonel('')
    }
    const handleSelectedPossibilitiesItem = (title) => {
        setSelectedPossibilitiesItem(title)
        handleOpenPopUp()
    }

    const handleSelectedPerssonel = (Item) => {
        setSelectedPerssonel(Item)
        handleOpenPopUp()
    }

    useEffect(() => {
        if (editMyPersonnel) {
            if (finalData[0]?.Specialists[0]) {
                handleSelectedPerssonel(finalData[0]?.Specialists[0])
                setEditMyPersonnel(false)
            } else toast.error(lng('thereIsNoPersonnel'))
        }
    }, [editMyPersonnel])

    return (
        <div
            className={` ${isMobile ? 'w-full p-3 top-0 left-0' : 'px-4 relative mx-auto'} `}
        >
            <Banner list={lng('Personnel')} />
            <HairdressingTeamAdd handleSelectedItem={handleSelectedItem} />
            <SearchBarberMembers
                InputPlaceHolder={lng('search')}
                popUpName={'personnel'}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                setFilterStatus={setFilterStatus}
            />
            {isMobile && (
                <button
                    onClick={handleOpenPopUp}
                    className="border-[1px] border-primary text-primary rounded-[10px] h-[35px] w-full text-center my-1"
                >
                    {lng('add')}
                </button>
            )}
            <TeamMembers
                filterStatus={filterStatus}
                searchQuery={searchQuery}
                setSelectedPerssonel={setSelectedPerssonel}
                selectedPerssonel={selectedPerssonel}
                handleSelectedPossibilitiesItem={
                    handleSelectedPossibilitiesItem
                }
                handleSelectedPerssonel={handleSelectedPerssonel}
                handleOpenPopUp={handleOpenPopUp}
                selectedPossibilitiesItem={selectedPossibilitiesItem}
                handleRemoveSelected={handleRemoveSelected}
                handleOpenBottomPopUp={handleOpenBottomPopUp}
                setSmallMenuIdToggle={setSmallMenuIdToggle}
                setIsOpenMenuPossibilities={setIsOpenMenuPossibilities}
                handleOpenMenuPossibilities={handleOpenMenuPossibilities}
                isOpenMenuPossibilities={isOpenMenuPossibilities}
                smallMenuIdToggle={smallMenuIdToggle}
                isOpenPopUp={isOpenPopUpMain}
                setIsOpenPopUp={setIsSpecOpenPopUp}
            />
            {isSpecOpenPopUp && findPersonnel ? (
                <LeftSidePopUp
                    handleOpenPopUp={handleOpenPopUp}
                    handleRemoveSelected={handleRemoveSelected}
                >
                    <LeftSidePopUPCheck
                        handleOpenPopUp={handleOpenPopUp}
                        selectedPerssonel={selectedPerssonel}
                        setIsOpenPopUp={setIsSpecOpenPopUp}
                        handleSelectedPerssonel={handleSelectedPerssonel}
                    />
                </LeftSidePopUp>
            ) : (
                isSpecOpenPopUp && (
                    <FullScreenPopUp>
                        <PopUpNewMembershipWrapper
                            handleRemoveSelected={handleRemoveSelected}
                            handleOpenPopUp={handleOpenPopUp}
                            handleClosePopUp={handleOpenPopUp}
                            title={lng('addNewMember')}
                        />
                    </FullScreenPopUp>
                )
            )}
        </div>
    )
}

export default PersonnelMembersWrapper
