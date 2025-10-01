import { useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { QRCodeCanvas } from 'qrcode.react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import Done from '../../../../images/dashboardImages/Done.png'
import CopySVG from '../../../../images/dashboardImages/CopySVG'
import ShareSVG from '../../../../images/dashboardImages/ShareSVG'
import QRCodeSVG from '../../../../images/dashboardImages/QRCodeSVG'
import NavHeader from '../../HeaderDashboard-Components/NavHeader/NavHeader'

const DonePopUp = ({ handleDonePage }) => {
    const lng = FrontLang('dashboard')
    const [showQR, setShowQR] = useState(false)
    const [qrValue, setQrValue] = useState('')
    const linkRef = useRef(null)

    return (
        <>
            <NavHeader />
            <div className="flex flex-col gap-4 items-center pt-10 md:pt-32 w-full md:w-[60%] mx-auto  mb-4">
                <img src={Done.src} alt="" className="w-[28%]" />
                <h1 className="md:text-[22px] xl:text-[30px] font-semibold">
                    {lng('registerYourProfileWasSuccessfully')}
                </h1>
                <h3 className="text-[14px] md:text-[18px] xl:text-[20px] text-primary">
                    {lng('uniqeLinkYourProfile')}
                </h3>

                    {showQR && (
                        <div className="mt-4 border p-4 rounded-lg bg-white">
                            <QRCodeCanvas value={qrValue} size={160} />
                        </div>
                    )}
                <div className="w-[90%] md:max-w-[641px] space-y-4 text-primary [&>div]:h-10 md:[&>div]:h-20 text-[14px] md:text-[16px] xl:text-[18px]">
                    <div className="w-full flex items-center justify-between border border-primary rounded-[10px] p-2">
                        <CopySVG
                            className="cursor-pointer"
                            onClick={(e) => {
                                navigator.clipboard
                                    .writeText(
                                        e.currentTarget.nextElementSibling
                                            .textContent
                                    )
                                    .then(() => {
                                        toast.success('لینک با موفقیت کپی شد')
                                    })
                            }}
                        />
                        <div
                            className="text-[12px] md:text-[14px] xl:text-[18px] w-[90%] text-left truncate"
                            style={{ direction: 'ltr' }}
                            ref={linkRef}
                        >
                            https://biitifo.com/fa/salons
                        </div>
                    </div>
                    <div className="w-full flex flex-col md:flex-row items-center gap-3 [&>div]:h-10 md:[&>div]:h-20">
                        <div
                            className="w-full md:w-1/2 flex items-center justify-center gap-3 cursor-pointer border border-primary rounded-[10px] p-2"
                            onClick={(e) => {
                                navigator.clipboard
                                    .writeText(
                                        e.currentTarget.parentElement
                                            .previousElementSibling.lastChild
                                            .textContent
                                    )
                                    .then(() => {
                                        toast.success('لینک با موفقیت کپی شد')
                                    })
                            }}
                        >
                            <ShareSVG />
                            {lng('shareLink')}
                        </div>
                        <div
                            className="w-full md:w-1/2 flex items-center justify-center gap-3 cursor-pointer border border-primary rounded-[10px] p-2"
                            onClick={() => {
                                const linkText = linkRef.current.textContent
                                setQrValue(linkText)
                                setShowQR(true)
                            }}
                        >
                            <QRCodeSVG />
                            {lng('createQRCode')}
                        </div>
                    </div>
                    <div className="w-full flex items-center gap-3 [&>div]:h-10 md:[&>div]:h-20 !mt-28 md:!mt-16">
                        <div
                            className="w-1/2 flex items-center justify-center cursor-pointer border border-primary rounded-[10px] p-2 bg-primary text-white"
                            onClick={handleDonePage}
                        >
                            {lng('showProfile')}
                        </div>
                        <div
                            className="w-1/2 flex items-center justify-center cursor-pointer border border-primary rounded-[10px] p-2"
                            onClick={handleDonePage}
                        >
                            {lng('back')}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default DonePopUp
