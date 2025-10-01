import React from 'react'

function CustomerErrorFileTable({ ContentErrorFileData }) {
    console.log(ContentErrorFileData)
    return (
        <div>
            {
                ContentErrorFileData?.map((item, index) => (
                    <div key={index} className='w-full flex border-b-[2px] border-[#222E4466] justify-between items-center h-[100px] bg-[#fffff]'>
                        <div className='text-[18px] text-[#ffffff]  text-center   w-full flex justify-center'>
                            <p className='p-2 bg-[#FF2055CC] min-h-[28px] rounded-[10px]'>content error</p>
                        </div>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]' >Invalid Data</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]' >{item?.FirstName}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]' >{item?.LastName}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]' >{item?.PhoneNumber}</p>
                        <p className='text-[18px] flex justify-center w-full text-[#222E44]' >{item?.email}</p>
                    </div>

                ))
            }

        </div>
    )
}

export default CustomerErrorFileTable