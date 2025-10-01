import SecondMessagesSVG from '../../../../images/dashboardImages/SecondMessagesSVG';
import MassageServicesSVG from '../../../../images/MassageServicesSVG';

const CustomerComment = ({ selectedItemToShow, isMobile }) => {
    return (
        <div className='w-full min-h-full px-3 py-4'>
            <h1 className='text-[20px] mt-2'>{selectedItemToShow}</h1>
            <div className='w-full h-[60svh] flex-col gap-4 flex justify-center items-center'>
                <div>
                    <SecondMessagesSVG />
                </div>
                <h1 className='text-[16px] font-medium text-[#272167]'>نظری ثبت نشده</h1>
            </div>
        </div>
    );
};

export default CustomerComment;