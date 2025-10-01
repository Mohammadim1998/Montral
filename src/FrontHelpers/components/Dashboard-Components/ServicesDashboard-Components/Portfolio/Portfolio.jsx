import { useContext, useEffect, useRef } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import PlusSVG from '../../../../images/dashboardImages/PlusSVG'

const Portfolio = ({ workExamplePhoto, setWorkExamplePhoto }) => {
    const { isMobile, setEditedServiceCon, editedServiceCon , 
        isEditMode, } =
        useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const workExampleInputRef = useRef()

    const handleFile = (e) => {
        const selectedFile = workExampleInputRef.current.files[0]

        const fileUrl = URL?.createObjectURL(selectedFile)

        if (isEditMode) {
            console.log(editedServiceCon, 'b4')

            const newPhotos = [
                ...(editedServiceCon.WorkExamplePhoto || []),
                { workImg: fileUrl },
            ]

            setEditedServiceCon({
                ...editedServiceCon,
                WorkExamplePhoto: newPhotos,
            })
            setWorkExamplePhoto(newPhotos)
        } else {
            setWorkExamplePhoto([
                ...(workExamplePhoto || []),
                {
                    workImg: fileUrl,
                },
            ])
        }
    }

    return (
        <>
            <div
                className="flex items-center gap-2 text-[20px] text-[#292D32] mt-5 whitespace-nowrap"
                id="portfolio"
            >
                <div>{lng('portfolio')}</div>
                <div className="w-full border-dashed border-[#575757] border-4 scale-y-[20%]"></div>
            </div>
            <div
                className={` ${isMobile ? 'w-full mt-[20px] px-2 py-5 rounded-[10px]' : 'w-full mt-8 mb-14 p-8 rounded-[20px] border-[#E2E2E2] border-[2px]'} bg-mainWhite mx-auto`}
            >
                <h3 className="text-[18px] md:text-[20px]">
                    {lng('addPortfolio')}
                </h3>
                <p className="text-[#575757] my-5">
                    {lng('showPortfolioCauseattractCustomer')}
                </p>
                <div className="flex items-center gap-5">
                    <div
                        className="w-16 h-16 md:w-24 md:h-24 bg-[#F5F5F5] border border-dashed border-[#9F9F9F] rounded-lg cursor-pointer flex items-center justify-center order-[20]"
                        onClick={() => workExampleInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={workExampleInputRef}
                            onChange={(e) => {
                                handleFile(e)
                            }}
                            id="upload_file"
                            className="hidden"
                        />
                        <PlusSVG className="scale-75 md:scale-100" />
                    </div>
                    {workExamplePhoto?.map((photo, index) => {
                        return (
                            <img
                                key={index}
                                src={photo.workImg}
                                alt="Preview"
                                className="w-16 h-16 md:w-24 md:h-24 rounded-[10px] object-cover"
                            />
                        )
                    })}
                </div>
            </div>
        </>
    )
}

export default Portfolio
