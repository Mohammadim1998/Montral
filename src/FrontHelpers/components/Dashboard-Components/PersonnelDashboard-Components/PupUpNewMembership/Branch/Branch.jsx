import { useContext } from 'react'
import FrontLang from '../../../../../Funcs/Langs/FrontLang'
import ShopSVG from '../../../../../images/dashboardImages/ShopSVG'
import { BusinessDashboard } from '../../../../../../context/BusinessDashboardProvider'

const Branch = ({ branchFormData, setBranchFormData }) => {
    const { isMobile } = useContext(BusinessDashboard)

    const lng = FrontLang('dashboard')
    return (
        <div className="w-full h-[400px] p-5 text-darkGray bg-mainWhite rounded-[10px] border-[2px] border-darkGrayLess">
            <p className="font-semibold text-[18px] mb-2">{lng('branch')}</p>
            <p>{lng('selectTheBranchesWhereThisTeamMemberWorks')}</p>
            <div className="w-full h-[80px] flex gap-10 items-center bg-lightIndigo p-3 rounded-[10px] my-5">
                <ShopSVG width="40" height="41" />
                <div className="bg-primary rounded-[20px] h-[35px] w-[100px] text-mainWhite font-semibold flex justify-center items-center">
                    {lng('bitifo')}
                </div>
                <p
                    className={`text-grayLightless font-semibold  ${isMobile ? 'text-[10px]' : 'text-[12px]'}`}
                >
                    {lng('noBusinessAddressAdded')}
                </p>
            </div>
        </div>
    )
}

export default Branch
