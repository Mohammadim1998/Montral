import { useContext, useEffect, useState } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import OverlayLocationMap from '../../../Login-Register-Components/OverlayLocationMap/OverlayLocationMap'
import Required from '@src/FrontHelpers/components/Public/common/Required'

const AddressLocation = ({
    profileFormData,
    profileFormChangeHandler,
    errors,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')
    const [confirmLocationAddress, setConfirmLocationAddress] = useState(false)
    const [LocationMetrix, setLocationMetrix] = useState(
        profileFormData?.LocationMetrix || {}
    )

    const [onOpenMap, setOnOpenMap] = useState(false)

    useEffect(() => {
        profileFormChangeHandler({
            target: {
                name: 'LocationMetrix',
                value: LocationMetrix,
            },
        })
    }, [confirmLocationAddress, onOpenMap])

    const handleCityChange = (e) => {
        const { name, value } = e.target
        profileFormChangeHandler({
            target: {
                name: 'City',
                value: { name: value, isPublic: true },
            },
        })
    }

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="addressLocation"
            >
                <div>{lng('addressLocation')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={`${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <div className="flex flex-col md:flex-row gap-4 [&>div]:w-full md:[&>div]:w-1/2">
                    <div className="flex flex-col gap-5">
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('city')}<Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[48px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-2'}`}
                                type="text"
                                placeholder="تهران"
                                name="City"
                                onChange={(e) => handleCityChange(e)}
                                value={profileFormData?.City?.name}
                            />
                            {errors?.city && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.city}
                                </p>
                            )}
                        </div>
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('streetAndAlley')}<Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[48px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-2'}`}
                                type="text"
                                placeholder="جردن،کوچه نور"
                                name="Street"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.Street}
                            />
                            {errors?.street && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.street}
                                </p>
                            )}
                        </div>
                        <div>
                            <h3 className="mb-2 text-[18px] text-[#292D32]">
                                {lng('plate')}<Required />
                            </h3>
                            <input
                                className={`border-[#E2E2E2] bg-mainWhite w-full mx-auto h-[48px] px-3 text-graySlate placeholder:text-[#808080] rounded-lg ${isMobile ? 'border-[1px] text-[12px]' : '  bg-mainWhite border-2'}`}
                                type="text"
                                placeholder="123"
                                name="Plate"
                                onChange={(e) => profileFormChangeHandler(e)}
                                value={profileFormData?.Plate}
                            />
                            {errors?.plate && (
                                <p className="text-red text-[14px] mt-1">
                                    {errors.plate}
                                </p>
                            )}
                        </div>
                    </div>
                    <div className="flex flex-col gap-2 h-[300px] max-md:[&>div:last-child]:rounded-[10px] [&>div:last-child>div:last-child>button]:text-[10px] [&>div:last-child>div:last-child>button]:w-[96px] [&>div:last-child>div:last-child>button]:h-6 [&>div:last-child>div:last-child>button]:!px-1 [&>div:last-child>div:last-child>button]:!top-2 [&>div:last-child>div:last-child>button]:!right-2 [&>div:last-child>div:last-child>div]:!bottom-2 [&>div:last-child>div:last-child>div>button]:!h-[32px] [&>div:last-child>div:last-child>div>button]:!text-[14px] [&>div:last-child>div>div.mapboxgl-ctrl-bottom-left]:!bottom-12 [&>div:last-child>div>div.mapboxgl-ctrl-bottom-left]:!-m-2.5 [&>div:last-child>div>div.mapboxgl-ctrl-bottom-left]:!scale-95 lg:[&>div:last-child>div>div.mapboxgl-ctrl-bottom-left]:!scale-100">
                        <div>{lng('location')}<Required /></div>
                        <OverlayLocationMap
                            setOnOpenMap={setOnOpenMap}
                            LocationMetrix={LocationMetrix}
                            setLocationMetrix={setLocationMetrix}
                            setConfirmLocationAddress={
                                setConfirmLocationAddress
                            }
                            profilePage
                        />
                    </div>
                </div>
            </div>
        </>
    )
}

export default AddressLocation
