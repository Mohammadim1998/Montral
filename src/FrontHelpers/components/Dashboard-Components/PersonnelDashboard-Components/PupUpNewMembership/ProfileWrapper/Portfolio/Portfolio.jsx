import { useContext, useEffect, useState } from 'react'
import FrontLang from '../../../../../../Funcs/Langs/FrontLang'
import { BusinessDashboard } from '../../../../../../../context/BusinessDashboardProvider'
import PlusSVG from '../../../../../../images/dashboardImages/PlusSVG'
import { toast } from 'react-toastify'
const Portfolio = ({
    profileFormData,
    setProfileFormData,
    selectedServices,
    setSelectedServices,
    selectCat,
    setSelectCat,
    workExamplePhoto,
    setWorkExamplePhoto,
    workExampleInputRef,
    selectedPerssonel,
}) => {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    const selectServiceForPortfolio = (e, item) => {
        if (selectCat === item) {
            setSelectCat('')
            e.target.classList.replace('border-[#004097]', 'border-transparent')
            e.target.classList.replace('text-[#004097]', 'text-[#292929]')
        } else {
            setSelectCat(item)
            e.target.classList.replace('border-transparent', 'border-[#004097]')
            e.target.classList.replace('text-[#292929]', 'text-[#004097]')
        }
    }

    const handleFile = (e, selCat) => {
        if (selCat == '') {
            toast.error('شما هیچ خدمتی انتخاب نکردید')
            return
        }
        const selectedFile = workExampleInputRef.current.files[0]

        const fileUrl = URL?.createObjectURL(selectedFile)

        setProfileFormData({
            ...profileFormData,
            WorkExamplePhoto: [
                ...(profileFormData.WorkExamplePhoto || []),
                {
                    workImg: fileUrl,
                    workImgCategory: selectCat,
                },
            ],
        })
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
                <div className="flex items-center gap-4 my-6">
                    <h3 className="hidden md:block pr-4">{lng('service')}:</h3>
                    {selectedServices?.map((item, index) => (
                        <div
                            className={`px-4 h-10 flex items-center justify-center cursor-pointer rounded-[10px] border border-transparent text-[#292929] bg-[#FBFBFB] ${selectCat == item.name ? '!border-[#004097] !text-[#004097]' : '!border-transparent !text-[#292929]'}`}
                            key={index}
                            onClick={(e) =>
                                selectServiceForPortfolio(e, item.name)
                            }
                        >
                            {item.name}
                        </div>
                    ))}
                </div>
                <div className="flex items-center gap-5">
                    <div
                        className="w-16 h-16 md:w-24 md:h-24 bg-[#F5F5F5] border border-dashed border-[#9F9F9F] rounded-lg cursor-pointer flex items-center justify-center order-[20]"
                        onClick={() => workExampleInputRef.current?.click()}
                    >
                        <input
                            type="file"
                            ref={workExampleInputRef}
                            onChange={(e) => {
                                handleFile(e, selectCat)
                            }}
                            id="upload_file"
                            className="hidden"
                        />
                        <PlusSVG className="scale-75 md:scale-100" />
                    </div>
                    {profileFormData.WorkExamplePhoto?.filter(
                        (photo) => photo.workImgCategory === selectCat
                    ).map((photo, index) => (
                        <img
                            key={index}
                            src={photo.workImg}
                            alt="Preview"
                            className="w-16 h-16 md:w-24 md:h-24 rounded-[10px] object-cover"
                        />
                    ))}
                </div>
            </div>
        </>
    )
}

export default Portfolio
