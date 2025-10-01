import { BusinessDashboard } from '@src/context/BusinessDashboardProvider'
import FrontLang from '@src/FrontHelpers/Funcs/Langs/FrontLang'
import PlusSVG from '@src/FrontHelpers/images/dashboardImages/PlusSVG'
import { useContext, useRef } from 'react'

const SalonImages = ({ SalonPictures, setSalonPictures }) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const SalonPicsInputRef = useRef()

    const handleFile = (e) => {
        const selectedFile = SalonPicsInputRef.current.files[0]

        const fileUrl = URL?.createObjectURL(selectedFile)

        setSalonPictures([...(SalonPictures || []), fileUrl])
    }

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="salonImages"
            >
                <div>{lng('salonImages')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <p className="text-[#575757] text-[14px] max-md:text-[12px]">
                    {lng(
                        'atLeastUpload3ImagesOfYourSalonWithMaximum100KBWithPngFormat'
                    )}
                </p>
                <div className="flex items-center flex-wrap gap-5 mt-5 max-md:mt-7">
                    <div
                        className="w-20 h-14 md:w-[248px] md:h-[153px] bg-[#F5F5F5] border border-dashed border-[#9F9F9F] rounded-lg cursor-pointer flex items-center justify-center order-[20]"
                        onClick={() => SalonPicsInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={SalonPicsInputRef}
                            onChange={(e) => {
                                handleFile(e)
                            }}
                            id="upload_file"
                            className="hidden"
                        />
                        <PlusSVG className="scale-75 md:scale-100" />
                    </div>
                    {SalonPictures?.map((photo, index) => (
                        <img
                            key={index}
                            src={photo}
                            alt="Preview"
                            className="w-20 h-14 md:w-[248px] md:h-[153px] rounded-lg object-cover border"
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default SalonImages
