import { useContext } from 'react'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'
import ProgressBar from '../../ProgressBar/ProgressBar'
import UploadDocumentSVG from '../../../../images/dashboardImages/UploadDocumentSVG'
import FrontLang from '../../../../Funcs/Langs/FrontLang'

function StepTwoChildren({ step, componentName }) {
    const { isMobile } = useContext(BusinessDashboard)
    const lng = FrontLang('dashboard')

    return (
        <div className="w-full flex flex-col items-center gap-[50px]">
            <div className="w-full flex flex-col items-center px-6 py-7 h-[192px] gap-6 first-letter:border-[1px] border-[#222E4466] rounded-[20px] max-sm:mt-8 bg-[#ffffff]">
                <div className="w-full flex items-center px-2 bg-[#B1C9E933] rounded-[10px]">
                    <div className="w-full flex items-center gap-2 text-[#222E44] max-sm:text-[13px]">
                        <UploadDocumentSVG className="scale-75" />
                        {lng('proccessingYoutFile')}
                    </div>
                </div>
                <div className="w-full px-2 flex items-center justify-between gap-2 border-[1px] h-[60px] border-[#222E4466] bg-[#fffff] rounded-[10px]">
                    <UploadDocumentSVG />
                    <div className="bg-[#E9EAEF] flex justify-end rounded-[20px] w-[85%] h-4">
                        <ProgressBar step={4} />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default StepTwoChildren
