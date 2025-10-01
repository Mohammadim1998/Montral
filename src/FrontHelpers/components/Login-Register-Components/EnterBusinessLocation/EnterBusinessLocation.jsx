'use client'
import React, { useContext, useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import RegisterWrapper from '../RegisterWrapper/RegisterWrapper'
import OverlayLocationInfo from '../OverlayLocationInfo/OverlayLocationInfo'
import ErrorDataRequired from '../ErrorDataRequired/ErrorDataRequired'
import { BusinessDashboard } from '../../../../context/BusinessDashboardProvider'

const EnterBusinessLocation = ({
    setRegisterStep,
    setOverlayLocation,
    onOpenMap,
    setOnOpenMap,
    SelectedCountry,
    setSelectedCountry,
    SelectedState,
    setSelectedState,
    SelectedCity,
    setSelectedCity,
    District,
    setDistrict,
    Street,
    setStreet,
    Alley,
    setAlley,
    Plate,
    setPlate,
    pluqe,
    setPluqe,
    Unit,
    setUnit,
    PostalCode,
    setPostalCode,
    LocationMetrix,
    setLocationMetrix,
    Contries,
    setContries,
    States,
    setStates,
    Cities,
    setCities,
    postLocation,
    setPostLocation,
    setaddBranchSteps,
    handleClosePopUp,
}) => {
    const lng = FrontLang('login-register')
    const [error, setError] = useState(false)
    const { isMobile } = useContext(BusinessDashboard)
    const [confirmLocationAddress, setConfirmLocationAddress] = useState(false)

    const submitHandler = ({ isPage }) => {
        if (
            !SelectedState.name ||
            !SelectedCity.name ||
            !Alley.length ||
            !Unit.length ||
            !PostalCode.length ||
            !pluqe.length ||
            !LocationMetrix ||
            !confirmLocationAddress
        ) {
            setError(true)
            return
        }
        console.log(error)
        if (isPage === 'addBranch') {
            setaddBranchSteps(3)
        } else {
            setRegisterStep(9)
        }
    }
    const handleOverlay = () => {
        setOverlayLocation((overlay) => !overlay)
    }

    return (
        <RegisterWrapper>
            {error && !onOpenMap ? (
                <ErrorDataRequired>
                    {lng('enterBusinessLocation')}
                </ErrorDataRequired>
            ) : null}
            <div
                className={`flex flex-col ${onOpenMap ? '' : 'pt-[60px] pb-6'}  h-[90vh] ${isMobile && onOpenMap ? 'mb-6' : ''} md:h-[600px] `}
            >
                <OverlayLocationInfo
                    onHandleOverlay={handleOverlay}
                    onOpenMap={onOpenMap}
                    setOnOpenMap={setOnOpenMap}
                    SelectedCountry={SelectedCountry}
                    setSelectedCountry={setSelectedCountry}
                    SelectedState={SelectedState}
                    setSelectedState={setSelectedState}
                    SelectedCity={SelectedCity}
                    setSelectedCity={setSelectedCity}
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
                    postLocation={postLocation}
                    setPostLocation={setPostLocation}
                    submitHandler={submitHandler}
                    error={error}
                    setaddBranchSteps={setaddBranchSteps}
                    setConfirmLocationAddress={setConfirmLocationAddress}
                    handleClosePopUp={handleClosePopUp}
                />
            </div>
        </RegisterWrapper>
    )
}

export default EnterBusinessLocation
