import React from 'react'

function CustomersInputTable({ ContentInputData }) {
    return (
        <div className='w-full'>
            {
                ContentInputData?.map((item, index) => (
                    <div key={index} className='w-full flex border-b-[2px] border-[#222E4466] justify-between items-center gap-6 pr-8 h-[100px]'>
                        <p className='text-[18px] flex justify-center w-full  text-[#222E44]'>{item?.FullName}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]'>{item?.PhoneNumber}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]'>{item?.email}</p>
                        {/* <p className='text-[18px] flex justify-center w-full text-[#222E44]'>{item?.view}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]'>{item?.discount}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]'>{item?.joinDate}</p> */}
                    </div>

                ))
            }

        </div>
    )
}

export default CustomersInputTable