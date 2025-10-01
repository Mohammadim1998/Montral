import FrontLang from "../../../../../Funcs/Langs/FrontLang";
import CloseCircle from "../../../../../images/dashboardImages/CloseCircle";

const DeletePopUpPage = ({ setDeletePopUpToggle, deleteCustomerHandler }) => {

    const lng = FrontLang('dashboard')


    return (
        <div className="flex flex-col">
            <div className="flex justify-between px-5 py-6">
                <p className="text-[16px] font-bold text-darkGray">
                    {lng('DeleteCustomer')}؟
                </p>
                <div onClick={() => setDeletePopUpToggle(false)} className="cursor-pointer">
                    <CloseCircle width="20" height="20" stroke="#222E44" />
                </div>
            </div>
            <div className="w-full px-6 border-y-[1px] h-[170px] text-[#222E44CC] md:text-[18px]">
                <p className="mt-[50px]">
                    {lng("areYouSureYouWantToDeleteThisCustomerThisOperationCannotBeUndone")}
                </p>
            </div>
            <div className="flex items-center gap-[40px] px-8 h-[120px]">
                <button onClick={deleteCustomerHandler} className="bg-[#FF2055] text-[14px] font-bold text-white rounded-[25px] w-[100px] h-[40px]">
                    {lng('delete')}
                </button>
                <button onClick={() => setDeletePopUpToggle(false)} className="bg-[#FFFFFF] text-[14px] border-[1px] border-[#C3CAD9] font-bold rounded-[25px] w-[100px] h-[40px]">
                    {lng('cancellation')}
                </button>
            </div>
        </div>
    );
};

export default DeletePopUpPage;