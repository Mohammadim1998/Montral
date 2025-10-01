import CloseCircle from '../../../../images/dashboardImages/CloseCircle'

const DeleteBottomPopUp = ({
    handleSelectDeleteAction,
    setDeletePopUpToggle,
}) => {

    return (
        <div className='text-[#222E44]'>
            <div onClick={() => setDeletePopUpToggle(prev => !prev)} className="flex justify-between flex-row-reverse items-center w-full p-5">
                <div className='cursor-pointer'>
                    <CloseCircle width="24" height="20" stroke="#222E44" />
                </div>
                <h1 className={`text-[24px] font-semibold`}>حذف مشتری</h1>
            </div>
            <div className='h-[1px] w-full bg-[#EEEEEE]'></div>
            <div className='w-full h-[50px] flex items-center py-2 px-4'>
                <p className='text-[15px] text-[#222E4499]'>مطمئن هستید برای حذف مشتری؟</p>
            </div>
            <div className='h-[1px] w-full bg-[#EEEEEE]'></div>
            <div className='flex justify-between h-[90px] items-center px-8 w-full'>
                <button onClick={() => handleSelectDeleteAction('delete')} className='w-[120px] h-[48px] text-mainWhite bg-[#FC5555] rounded-[10px]'>حذف</button>
                <button onClick={() => handleSelectDeleteAction('cancel')} className='w-[120px] h-[48px] bg-transparent border-[1px] border-primary rounded-[10px]'>لغو</button>
            </div>
        </div>
    )
}

export default DeleteBottomPopUp

