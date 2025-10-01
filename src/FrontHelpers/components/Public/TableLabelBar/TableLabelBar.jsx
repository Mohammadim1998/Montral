import React from 'react';

const TableLabelBar = ({ labelsData, SelectedCategory }) => {
    return (
        <div >
            {
                SelectedCategory === "ورودی ها" &&
                labelsData?.map((item , index) => (
                    <div key={index} className='text-[20px] w-full flex justify-between items-center h-[80px] rounded-[10px] bg-[#B1C9E933] text-[#222E44]'>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.FullName}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.PhoneNumber}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.email}</p>
                        {/* <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.view}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.discount}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.joinDate}</p> */}
                    </div>
                ))
            }
            {
                SelectedCategory === "خطاها" &&
                labelsData?.map((item, index) => (
                    <div key={index} className='text-[20px] w-full flex justify-between items-center h-[80px] rounded-[10px] bg-[#B1C9E933] text-[#222E44]'>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.errorType}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.errorReason}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.name}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.lastName}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.phoneNumber}</p>
                        <p className='text-[20px] flex justify-center w-full text-[#222E44]'>{item?.email}</p>
                    </div>
                ))
            }

        </div>
    );
};

export default TableLabelBar;