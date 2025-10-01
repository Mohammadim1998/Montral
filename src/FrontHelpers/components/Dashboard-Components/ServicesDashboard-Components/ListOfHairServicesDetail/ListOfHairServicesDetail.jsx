import { useContext } from 'react'
import FrontLang from '../../../../Funcs/Langs/FrontLang'
import MenuSVG from '../../../../images/dashboardImages/MenuSVG'
import { BusinessDashboard } from '../../../../../context/BusinessDashboardProvider'

const ListOfHairServicesDetail = ({ categoriesData, servicesData }) => {
    const { finalData } = useContext(BusinessDashboard)
    const filteredServiceData = finalData[0]?.Services?.filter(
        (service) => service?.category?.name === categoriesData?.name
    )

    const lng = FrontLang('dashboard')
    return (
        <div className=" border-b-0 border-primary rounded-[10px] w-full mx-auto border-r-[8px]">
            {filteredServiceData?.map((item) => (
                <li
                    key={item._id}
                    className="cursor-pointer odd:bg-white even:bg-slate-200 h-[50px] px-3 border-primary rounded-[10px] flex justify-between mx-auto items-center"
                >
                    <div className="flex gap-6 items-center w-full">
                        <MenuSVG width="32" height="32" />
                        <p className="text-primary font-bold ">{item?.name}</p>
                    </div>
                    <div className="text-primary w-full flex items-center justify-center">
                        <p>{item?.Price[0].time?.value}</p>
                    </div>
                    <div className="text-primary w-full flex items-center justify-end">
                        <p>{item?.Price[0].value} هزار تومان</p>
                    </div>
                </li>
            ))}
        </div>
    )
}

export default ListOfHairServicesDetail
