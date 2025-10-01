'use client'
import { useContext, useState } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ShopSVG from '../../../../images/dashboardImages/ShopSVG'
import EnterBusinessLocation from '../../../Login-Register-Components/EnterBusinessLocation/EnterBusinessLocation'
import AddressBarberShop from './AddressBarberShop'
import { useDispatch } from 'react-redux'
import { AddSalonBranchAction } from '../../../../redux/UserPanel/Salon/SalonUserPanelAction'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import CloseSVg from '@src/FrontHelpers/images/CloseSVG'

const EditAddressBarbershopPopUp = ({ handleClosePopUp }) => {
    const {
        RegisterStatus,
        setRegisterStatus,
        salonID,
        finalData,
        salonBranchState,
        isOpen,
        setIsOpen,
    } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [addBranchSteps, setaddBranchSteps] = useState(1)
    const [onOpenMap, setOnOpenMap] = useState(false)
    const [SelectedCountry, setSelectedCountry] = useState('')
    const [SelectedState, setSelectedState] = useState('')
    const [SelectedCity, setSelectedCity] = useState('')
    const [postLocation, setPostLocation] = useState('')
    const [District, setDistrict] = useState('')
    const [Street, setStreet] = useState('')
    const [Alley, setAlley] = useState('')
    const [Plate, setPlate] = useState('')
    const [pluqe, setPluqe] = useState('')
    const [Unit, setUnit] = useState('')
    const [PostalCode, setPostalCode] = useState('')
    const [LocationMetrix, setLocationMetrix] = useState('')
    const [Contries, setContries] = useState([])
    const [States, setStates] = useState([])
    const [Cities, setCities] = useState([])
    const [overlayLocation, setOverlayLocation] = useState(false)
    const [isCheckedLocation, setIsCheckedLocation] = useState(false)

    const dispatch = useDispatch()
    const addBranchHandler = () => {
        if (!salonID) return
        const DATA = {
            salonParentID: salonID,
            State: SelectedState,
            City: SelectedCity,
            Alley,
            Plate: pluqe,
            Unit,
            PostalCode,
            LocationMetrix,
        }
        console.log(DATA)
        dispatch(AddSalonBranchAction(DATA))
        setaddBranchSteps(3)
        setRegisterStatus(!RegisterStatus)
        handleClosePopUp()
        setIsOpen(isOpen)
    }
    console.log({
        SelectedState,
        SelectedCity,
        Alley,
        Street,
        pluqe,
        addBranchSteps,
    })

    return (
        <div className="h-full w-full flex justify-center items-center">
            <div className="shadow-neumorphism bg-secondary flex justify-center items-center !max-w-[646px] min-h-[600px] relative">
                <div className="absolute left-0 top-0 z-50 cursor-pointer" onClick={handleClosePopUp}>
                    <CloseSVg  />
                </div>
                {addBranchSteps === 1 ? (
                    <div className="w-full md:px-[84px] px-2 flex flex-col justify-around h-[600px] gap-10 py-10">
                        <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
                            {lng('addNewBranch')}
                        </h3>
                        <div className="max-h-[400px] overflow-y-auto flex flex-col gap-10">
                            <AddressBarberShop number={1} data={finalData[0]} />
                            {salonBranchState?.map((item, index) => (
                                <AddressBarberShop
                                    number={index + 2}
                                    data={item}
                                    key={index}
                                />
                            ))}
                        </div>
                        <div className="flex justify-center">
                            <button
                                onClick={() => setaddBranchSteps(2)}
                                className={`bg-[#B1C9E9]  text-tertiary  w-[242px] h-[48px] rounded-lg text-lg`}
                            >
                                {lng('addNewBranch')}
                            </button>
                        </div>
                    </div>
                ) : null}
                {addBranchSteps === 3 ? (
                    <div className="w-full md:px-[84px] px-2 flex flex-col justify-around h-[600px] gap-10 py-10">
                        <h3 className="text-tertiary text-center text-2xl md:text-4xl leading-9 font-bold">
                            {lng('SalonAddressDetails')}
                        </h3>
                        <div className="max-h-[400px] overflow-y-auto flex flex-col gap-10">
                            <div className="flex flex-col gap-8">
                                <AddressBarberShop
                                    number={1}
                                    data={finalData[0]}
                                />
                                {salonBranchState?.map((item, index) => (
                                    <AddressBarberShop
                                        number={index + 2}
                                        data={item}
                                        key={index}
                                    />
                                ))}
                                <div className="flex flex-col md:flex-row md:gap-8">
                                    <div className="flex">
                                        <div className="w-12 h-12 scale-75 md:scale-100 flex-shrink-0 rounded-lg flex justify-center items-center bg-[#B1C9E9]">
                                            <ShopSVG
                                                width="25"
                                                height="25"
                                                stroke="#5D38DE"
                                            />
                                        </div>
                                        <p className="text-tertiary md:text-lg md:hidden self-end mb-1">
                                            شعبه شماره{' '}
                                            {salonBranchState.length + 2}
                                        </p>
                                    </div>
                                    <div className="flex flex-col justify-between">
                                        <p className="text-tertiary md:text-lg hidden md:block">
                                            شعبه شماره{' '}
                                            {salonBranchState.length + 2}
                                        </p>
                                        <p className="text-[#2F2E4180] text-[13px] md:text-[16px]">
                                            {` ${SelectedCity?.name} ,${SelectedState?.name} , ${Alley} ,پلاک ${pluqe}`}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-center">
                            <button
                                onClick={addBranchHandler}
                                className={`bg-midSlate  text-white  w-[242px] h-[63px] rounded-lg text-lg
`}
                            >
                                {lng('record')}
                            </button>
                        </div>
                    </div>
                ) : null}
            </div>
            {addBranchSteps === 2 ? (
                <EnterBusinessLocation
                    setaddBranchSteps={setaddBranchSteps}
                    overlayLocation={overlayLocation}
                    setOverlayLocation={setOverlayLocation}
                    onOpenMap={onOpenMap}
                    setOnOpenMap={setOnOpenMap}
                    // setRegisterStep={setRegisterStep}
                    SelectedCountry={SelectedCountry}
                    setSelectedCountry={setSelectedCountry}
                    SelectedState={SelectedState}
                    setSelectedState={setSelectedState}
                    SelectedCity={SelectedCity}
                    setSelectedCity={setSelectedCity}
                    postLocation={postLocation}
                    setPostLocation={setPostLocation}
                    District={District}
                    setDistrict={setDistrict}
                    Street={Street}
                    setStreet={setStreet}
                    Alley={Alley}
                    setAlley={setAlley}
                    Plate={Plate}
                    setPlate={setPlate}
                    pluqe={pluqe}
                    setPluqe={setPluqe}
                    Unit={Unit}
                    setUnit={setUnit}
                    PostalCode={PostalCode}
                    setPostalCode={setPostalCode}
                    LocationMetrix={LocationMetrix}
                    setLocationMetrix={setLocationMetrix}
                    Contries={Contries}
                    setContries={setContries}
                    States={States}
                    setStates={setStates}
                    Cities={Cities}
                    setCities={setCities}
                    isCheckedLocation={isCheckedLocation}
                    setIsCheckedLocation={setIsCheckedLocation}
                    handleClosePopUp={handleClosePopUp}
                />
            ) : null}
        </div>
    )
}

export default EditAddressBarbershopPopUp
