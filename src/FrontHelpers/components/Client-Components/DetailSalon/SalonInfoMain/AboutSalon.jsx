import React from 'react'
import Parking from '../../../../images/clientImages/SVGImages/Parking'
import Bus from '../../../../images/clientImages/SVGImages/Bus'
import Shelf from '../../../../images/clientImages/SVGImages/Shelf'
import Amenities from '../../../../images/clientImages/SVGImages/Amenities'
import Kids from '../../../../images/clientImages/SVGImages/Kids'

const AboutSalon = () => {
    const benefitsSalon = [
        { name: 'پارکینگ', icon: <Parking width="19" height="18" fill="currentColor" /> },
        { name: 'نزدیک به حمل و نقل عمومی', icon: <Bus width="19" height="18" fill="currentColor" /> },
        { name: 'کمد و قفسه', icon: <Shelf width="15" height="18" fill="currentColor" /> },
        { name: 'امکانات رفاهی', icon: <Amenities width="18" height="19" fill="currentColor" /> },
        { name: 'اتاق کودک', icon: <Kids width="18" height="19" fill="currentColor" /> },
    ]
    return (
        <div className="bg-[#FEFEFE] rounded-[12px] w-full my-8">
            <div className="flex items-center gap-2 my-6">
                <div className="w-[10px] h-[10px] bg-primary rounded-full"></div>

                <p className="text-[#242424] leading-6 font-medium text-[20px]">
                    درباره سالن
                </p>
            </div>
            <div className="border-[1px] border-[#E8E8E8] rounded-[16px] p-6">
                <p className="text-[#4E4E4E] text-[16px] leading-6 text-justify mt-2 ">
                    "سالن زیبایی ما جایی است که زیبایی طبیعی شما با حرفه‌ای‌ترین
                    خدمات و تخصص کامل می‌درخشد. از آرایش و شینیون گرفته تا خدمات
                    مراقبتی پوست و مو، هر آنچه که برای درخشش شما نیاز است را با
                    بهترین مواد و جدیدترین متدها ارائه می‌دهیم. محیطی آرامش‌بخش
                    و شیک در انتظار شماست تا تجربه‌ای خاص و به‌یادماندنی داشته
                    باشید. با تیمی از متخصصین مجرب و با تجربه، به زیبایی خود
                    اعتماد کنید. وقت خود را همین حالا رزرو کنید و بدرخشید!"
                </p>
                <div className="border-b-[1px] border-dashed border-[#2F2F2F] p-4 mb-6"></div>
                <div>
                    <p className='my-4'>مزایای سالن</p>
                    <ul className="flex items-center gap-4 overflow-x-auto py-3">
                        {benefitsSalon.map((item) => (
                            <li key={item.name} className='flex items-center gap-2 bg-[#F3F4F6] rounded-[16px] text-[#242424] hover:text-white p-[16px] min-w-fit hover:bg-primary !hover:text-white cursor-pointer'>
                              <div className='text-inherit'>
                                {item.icon}
                              </div>
                              <span className=''>{item.name}</span>
                              </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default AboutSalon
