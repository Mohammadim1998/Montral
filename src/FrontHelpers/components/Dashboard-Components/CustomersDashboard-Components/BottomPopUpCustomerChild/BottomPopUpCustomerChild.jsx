import CloseCircle from '../../../../images/dashboardImages/CloseCircle'

const BottomPopUpCustomerChild = ({
    item,
    menuListDataSmallMenu,
    handleSelectAction,
    setBottomPopUpToggle,
    compoName,
}) => {
    return (
        <div className="text-[#222E44]">
            <div
                onClick={() => setBottomPopUpToggle((prev) => !prev)}
                className="flex justify-between flex-row-reverse w-full p-5"
            >
                <div className="cursor-pointer">
                    <CloseCircle width="24" height="20" stroke="#222E44" />
                </div>
                <h1
                    className={`text-[24px] ${compoName === 'customerPanel' ? 'flex' : 'hidden'}`}
                >
                    دسترسی سریع
                </h1>
            </div>
            <ul className="">
                {menuListDataSmallMenu?.map((i) => (
                    <li
                        key={i.ID}
                        id={i.ID}
                        onClick={(e) => handleSelectAction(i.ID)}
                        className="text-[20px] w-[95%] h-[45px] mx-3 mt-1 cursor-pointer hover:bg-primaryLess rounded-[5px] px-1 flex items-center gap-7"
                    >
                        <div className="py-1">{i.imageSrc}</div>
                        <span>{i.title}</span>
                    </li>
                ))}
            </ul>
        </div>
    )
}

export default BottomPopUpCustomerChild
