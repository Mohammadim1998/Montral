import FrontLang from '../../../../Funcs/Langs/FrontLang'
import ArrowLeftSVG from '@src/FrontHelpers/images/clientImages/SVGImages/ArrowLeftSVG'

const CategoryServicesEdit = ({ service }) => {
    const lng = FrontLang('dashboard')
    const noPersonnelCond = service?.ServiceEmployers?.length === 0
    return (
        <div
            className={`border-primary border-[1px] border-r-[10px] rounded-[10px] mt-4`}
        >
            <div
                className={`p-2 flex flex-col justify-between rounded-[10px] cursor-pointer items-center even:bg-mainWhite odd:bg-secondary`}
            >
                <div
                    className={`w-full flex justify-between items-center xl:p-2 m-1 rounded-[10px] !bg-lightIndigo}`}
                >
                    <div className="flex w-full flex-col gap-y-2">
                        <div className="flex w-full justify-between">
                            <div className="flex flex-col">
                                <p className="text-[14px] xl:text-[18px] text-darkGray">
                                    {service?.name}
                                </p>
                                <p className="text-[12px] text-[#8C8C8C]">
                                    {service?.Price[0]?.time?.value}{' '}
                                    {lng('minute')}
                                </p>
                            </div>
                            <ArrowLeftSVG width={24} fill={'#004096'} />
                        </div>
                        {!noPersonnelCond && (
                            <div className="flex items-center gap-x-2">
                                <div className="w-6 h-6">
                                    <img
                                        src="/icon/people.svg"
                                        alt="people"
                                        className="w-full h-full"
                                    />
                                </div>
                                <p className="text-[14px] xl:text-[14px] text-[#004096]">
                                    {/* {item?.name} */}
                                    کوتاهی مو
                                </p>
                            </div>
                        )}
                    </div>
                    {/* <p className="text-[11px] xl:text-[13px] text-[#8C8C8C]">
                        {new Intl.NumberFormat('fa-IR').format(
                            item.Price[0].value
                        )}{' '}
                        {lng('Toman')}
                    </p> */}
                </div>
            </div>
        </div>
    )
}

export default CategoryServicesEdit
