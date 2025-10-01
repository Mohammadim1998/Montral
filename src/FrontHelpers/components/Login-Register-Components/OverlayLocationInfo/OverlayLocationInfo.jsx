import { useEffect, useState } from 'react'
import FrontLang from '../../../Funcs/Langs/FrontLang'
import OverlayLocationMap from '../OverlayLocationMap/OverlayLocationMap'
import { State, City } from 'country-state-city'
import CloseSVG from '../../../images/CloseSVG'
import AddLocationSVG from '../../../images/AddLocationSVG'
import CloseSVg from '../../../images/CloseSVG'
const OverlayLocationInfo = ({
    onOpenMap,
    setOnOpenMap,
    SelectedState,
    setSelectedState,
    setSelectedCity,
    Alley,
    setAlley,
    pluqe,
    setPluqe,
    Unit,
    setUnit,
    PostalCode,
    setPostalCode,
    LocationMetrix,
    setLocationMetrix,
    States,
    setStates,
    Cities,
    setCities,
    submitHandler,
    setaddBranchSteps,
    setConfirmLocationAddress,
    handleClosePopUp,
}) => {
    useEffect(() => {
        const iranStates = State.getStatesOfCountry('IR')
        setStates(iranStates)
        console.log(iranStates)
        setSelectedState({
            name: iranStates[0]?.name,
            isoCode: iranStates[0]?.isoCode,
        })
    }, [])
    useEffect(() => {
        if (!SelectedState) return
        const Cities = City.getCitiesOfState('IR', SelectedState.isoCode)

        setCities(Cities)

        setSelectedCity({
            name: Cities[0]?.name,
        })
    }, [States, SelectedState])

    const lng = FrontLang('login-register')
    const handleSubmit = (e) => {
        e.preventDefault()
    }

    const handleMap = () => {
        setOnOpenMap((open) => !open)
    }
    console.log({ onOpenMap, LocationMetrix })
    return (
        <div className="!relative rounded-[20px] flex flex-col items-center  justify-center w-full h-full  z-50">
            <div
                className="absolute left-0 top-0 z-50 cursor-pointer"
                onClick={handleClosePopUp}
            >
                <CloseSVg />
            </div>
            <header className=" flex items-center flex-col gap-3">
                <h3 className=" text-center text-[24px] text-tertiary leading-9 font-bold">
                    {lng('addYourLocationDetails')}
                </h3>
                <div onClick={handleMap}>
                    <AddLocationSVG />
                </div>
                <p className="text-sm font-medium md:text-lg text-[#9DA0A4]">
                    مکان کسب و کار خود را روی{' '}
                    <span
                        onClick={handleMap}
                        className="text-[#014097] cursor-pointer"
                    >
                        نقشه
                    </span>{' '}
                    مشخص کنید.
                </p>
            </header>
            <hr />
            <main className="BusinessInfoLocationWrapper min-w-[395px] mt-8 flex flex-col  items-center s:px-4 s:py-1  px-8 py-5 overflow-y-scroll ">
                <form onSubmit={handleSubmit} className="flex flex-col !gap-8 ">
                    <div className="s:flex-col flex justify-between">
                        <label>
                            <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                                {lng('stateNamelable')}
                            </span>
                            <span className="text-red-400">*</span>
                            <div className="text-[#222E44]">
                                <select
                                    onChange={(e) => {
                                        const Find = States.find(
                                            (item) =>
                                                item.isoCode === e.target.value
                                        )
                                        setSelectedState({
                                            name: Find.name,
                                            isoCode: Find.isoCode,
                                        })
                                    }}
                                    className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                                >
                                    {States.map((item) => (
                                        <option
                                            value={item.isoCode}
                                            key={item.name}
                                        >
                                            {' '}
                                            {item.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </label>
                    </div>
                    <label>
                        <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                            {lng('citylable')}
                        </span>
                        <span className="text-red-400">*</span>
                        <div>
                            <select
                                onChange={(e) => {
                                    const Find = Cities.find(
                                        (item) => item.name === e.target.value
                                    )

                                    setSelectedCity({ name: Find.name })
                                }}
                                className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                            >
                                {Cities.map((item) => (
                                    <option
                                        className="text-darkNessSlate text-sm"
                                        value={item.name}
                                        key={item.name}
                                    >
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </label>
                    <label>
                        <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                            {lng('alleylable')}
                        </span>
                        <span className="text-red-400">*</span>
                        <div>
                            <input
                                value={Alley}
                                onChange={(e) => setAlley(e.target.value)}
                                className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                                type="text"
                                name="alleyLable"
                            />
                        </div>
                    </label>

                    <label>
                        <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                            {lng('plaquelable')}
                        </span>
                        <span className="text-red-400">*</span>
                        <div>
                            <input
                                value={pluqe}
                                onChange={(e) => setPluqe(e.target.value)}
                                className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                                type="text"
                                name="plaque"
                            />
                        </div>
                    </label>
                    <label>
                        <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                            {lng('unitlable')}
                        </span>

                        <div>
                            <input
                                value={Unit}
                                onChange={(e) => setUnit(e.target.value)}
                                className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                                type="text"
                                name="unitLable"
                            />
                        </div>
                    </label>
                    <label>
                        <span className="text-[#222E44] s:text-[10px] sm:text-[12px] md:text-[13px] text-[14px] pr-2">
                            {lng('postalCodelable')}
                        </span>
                        <span className="text-red-400">*</span>
                        <div>
                            <input
                                value={PostalCode}
                                onChange={(e) => setPostalCode(e.target.value)}
                                className="mx-auto  w-[290px] md:w-[330px] h-[40px]  rounded-md bg-transparent border-[1px] text-darkNessSlate px-2 border-midGray placeholder:text-sm"
                                type="text"
                                name="postalCodeLable"
                            />
                        </div>
                    </label>
                </form>
            </main>
            <hr />
            <div
                className={`flex justify-center items-center w-[395px] mt-10 `}
            >
                <button
                    onClick={() =>
                        submitHandler({
                            isPage: `${setaddBranchSteps ? 'addBranch' : 'registerPage'}`,
                        })
                    }
                    className={`bg-primary w-[242px] h-[63px] rounded-lg text-2xl  text-white`}
                >
                    {lng('continue')}
                </button>
            </div>
            {onOpenMap ? (
                <div className="absolute w-full h-full z-50  bg-white">
                    <div className="w-full relative h-[84px] flex flex-row-reverse">
                        <div className="flex  justify-center items-center w-full">
                            <p className="text-[20px] font-medium text-[#353535]">
                                افزودن آدرس
                            </p>
                        </div>
                        <div
                            className="p-4 absolute left-0  mt-[3px]  cursor-pointer"
                            onClick={handleMap}
                        >
                            <CloseSVG />
                        </div>
                    </div>
                    <OverlayLocationMap
                        setOnOpenMap={setOnOpenMap}
                        LocationMetrix={LocationMetrix}
                        setLocationMetrix={setLocationMetrix}
                        setConfirmLocationAddress={setConfirmLocationAddress}
                    />
                </div>
            ) : null}
        </div>
    )
}

export default OverlayLocationInfo
